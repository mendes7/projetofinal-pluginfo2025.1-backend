import { PrismaService } from 'src/database/prisma.service';
import {
  IEventRepository,
  ProcessedQuery,
} from '../interface/event-repository.interface';
import { ConflictException, Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { ResponseEventDto, SAFE_EVENT_SELECT } from '../dto/response-event.dto';
import { UpdateEventDto } from '../dto/update-event.dto';
import { PaginatedRepositoryResponse } from '../../../common/types/pagination.types';
import {
  CreatorStatsResponseDto,
  StatsResponseDto,
} from '../dto/stats-response.dto';

@Injectable()
export class PrismaEventRepository implements IEventRepository {
  constructor(private prisma: PrismaService) {}

  async create(data: Prisma.EventCreateInput): Promise<ResponseEventDto> {
    return await this.prisma.event.create({
      data,
      select: SAFE_EVENT_SELECT,
    });
  }

  async find(
    whereClause: ProcessedQuery,
  ): Promise<PaginatedRepositoryResponse<ResponseEventDto>> {
    const {
      name,
      userId,
      date,
      category,
      ticketTypeName,
      active,
      timeframe,
      page = 1,
      limit = 10,
      ...simpleFilters
    } = whereClause;

    const skip = (page - 1) * limit;
    const where: Prisma.EventWhereInput = {
      ...simpleFilters,
    };
    if (name) {
      where.name = { contains: name, mode: 'insensitive' };
    }
    if (userId) {
      where.User = { id: userId };
    }
    if (date) {
      const startDate = new Date(date);
      startDate.setUTCHours(0, 0, 0, 0);
      const endDate = new Date(startDate);
      endDate.setDate(startDate.getDate() + 1);
      where.date = {
        gte: startDate,
        lt: endDate,
      };
    } else if (timeframe === 'upcoming') {
      where.date = { gte: new Date() };
    } else if (timeframe === 'past') {
      where.date = { lt: new Date() };
    }
    if (category && category.length > 0) {
      where.category = {
        in: category,
      };
    }
    if (ticketTypeName) {
      where.ticketTypes = {
        some: {
          name: {
            contains: ticketTypeName,
            mode: 'insensitive',
          },
        },
      };
    }
    if (active !== undefined) {
      where.active = active;
    }

    let dateValue: Prisma.SortOrder;
    if (timeframe === 'past') {
      dateValue = 'desc';
    } else {
      dateValue = 'asc';
    }
    const orderBy = {
      date: dateValue,
    };
    const [events, total] = await this.prisma.$transaction([
      this.prisma.event.findMany({
        where,
        select: SAFE_EVENT_SELECT,
        skip: skip,
        take: limit,
        orderBy,
      }),
      this.prisma.event.count({ where }),
    ]);
    return {
      data: events,
      total: total,
    };
  }

  async findById(id: string): Promise<ResponseEventDto | null> {
    return await this.prisma.event.findUnique({
      where: { id },
      select: SAFE_EVENT_SELECT,
    });
  }

  async findTicketTypesByEvent(eventId: string): Promise<{ id: string }[]> {
    return this.prisma.ticketType.findMany({
      where: { eventId },
      select: { id: true },
    });
  }

  async update(id: string, data: UpdateEventDto): Promise<ResponseEventDto> {
    const { attractions, ticketTypes, ...eventData } = data;

    const updateData: Prisma.EventUpdateInput = {
      ...eventData,
      ...(attractions && {
        attractions: {
          deleteMany: {},
          create: attractions,
        },
      }),
    };

    if (ticketTypes) {
      updateData.ticketTypes = {
        upsert: ticketTypes.map((ticketType) => ({
          where: { id: ticketType.id ?? '' },
          create: {
            name: ticketType.name || '',
            price: ticketType.price || 0,
            quantity: ticketType.quantity || 0,
            sold: 0,
          },
          update: {
            name: ticketType.name,
            price: ticketType.price,
            quantity: ticketType.quantity,
          },
        })),
      };
    }

    return await this.prisma.event.update({
      where: { id },
      data: updateData,
      include: {
        attractions: true,
        User: {
          select: {
            name: true,
            image: true,
            email: true,
          },
        },
        ticketTypes: {
          select: {
            id: true,
            name: true,
            price: true,
            quantity: true,
            sold: true,
            createdAt: true,
          },
        },
      },
    });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.$transaction(async (tx) => {
      const hasTicketsSold = await tx.ticketType.findFirst({
        where: {
          eventId: id,
          sold: { gt: 0 },
        },
      });

      if (hasTicketsSold) {
        throw new ConflictException({
          message: 'This event has sold tickets',
          solution: 'Cancel all tickets before deletion',
          ticketsSold: hasTicketsSold.sold,
        });
      }

      await tx.attraction.deleteMany({
        where: { eventId: id },
      });
      await tx.ticketType.deleteMany({
        where: { eventId: id },
      });

      await tx.event.delete({ where: { id } });
    });
  }

  async getStats(): Promise<StatsResponseDto> {
    const [
      ticketsSold,
      advertisersRegistered,
      eventsCreated,
      earningsReceived,
    ] = await Promise.all([
      this.prisma.ticket.count(),
      this.prisma.user.count({ where: { role: 'EVENT_OWNER' } }),
      this.prisma.event.count(),
      this.prisma.$queryRaw<{ total: number }[]>`
      SELECT SUM(t."price" * t."sold") as total
      FROM "TicketType" t
      JOIN "Event" e ON t."eventId" = e."id"
    `,
    ]);

    return {
      ticketsSold,
      advertisersRegistered,
      eventsCreated,
      earningsReceived: Number(earningsReceived[0]?.total) || 0,
    };
  }

  async getCreatorStats(userId: string): Promise<CreatorStatsResponseDto> {
    const [eventsCreated, nextEvent, ticketsSold, earningsReceived] =
      await Promise.all([
        this.prisma.event.count({
          where: { userId, active: true },
        }),

        this.prisma.event.findFirst({
          where: {
            userId,
            date: { gte: new Date() },
            active: true,
          },
          orderBy: { date: 'asc' },
          select: SAFE_EVENT_SELECT,
        }),

        this.prisma.ticket.count({
          where: {
            ticketType: {
              event: { userId },
            },
          },
        }),

        this.prisma.$queryRaw<{ total: number }[]>`
      SELECT SUM(o.total) as total
      FROM "Order" o
      JOIN "Ticket" t ON o.id = t."orderId"
      JOIN "TicketType" tt ON t."ticketTypeId" = tt.id
      JOIN "Event" e ON tt."eventId" = e.id
      WHERE e."userId" = ${userId}
    `,
      ]);

    return {
      eventsCreated,
      nextEvent,
      ticketsSold,
      earningsReceived: Number(earningsReceived[0]?.total) || 0,
    };
  }
}
