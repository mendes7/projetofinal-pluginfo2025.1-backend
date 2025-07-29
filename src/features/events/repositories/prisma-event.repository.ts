import { PrismaService } from 'src/database/prisma.service';
import { IEventRepository } from '../interface/event-repository.interface';
import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { ResponseEventDto, SAFE_EVENT_SELECT } from '../dto/response-event.dto';
import { UpdateEventDto } from '../dto/update-event.dto';
import { SearchEventDto } from '../dto/search-event.dto';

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
    whereClause: Partial<SearchEventDto>,
  ): Promise<ResponseEventDto[]> {
    const { name, userId, date, category, ...simpleFilters } = whereClause;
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
    }
    if (category && category.length > 0) {
      where.category = {
        in: category,
      };
    }
    return await this.prisma.event.findMany({
      where,
      select: SAFE_EVENT_SELECT,
    });
  }

  async findAll(): Promise<ResponseEventDto[]> {
    return await this.prisma.event.findMany({
      select: SAFE_EVENT_SELECT,
    });
  }

  async findById(id: string): Promise<ResponseEventDto | null> {
    return await this.prisma.event.findUnique({
      where: { id },
      select: SAFE_EVENT_SELECT,
    });
  }

  async findByName(name: string): Promise<ResponseEventDto[]> {
    return await this.prisma.event.findMany({
      where: { name: { contains: name } },
      select: SAFE_EVENT_SELECT,
    });
  }

  async findByDate(date: Date): Promise<ResponseEventDto[]> {
    return await this.prisma.event.findMany({
      where: { date },
      select: SAFE_EVENT_SELECT,
    });
  }

  async findByCategory(category: string): Promise<ResponseEventDto[]> {
    return await this.prisma.event.findMany({
      where: { category },
      select: SAFE_EVENT_SELECT,
    });
  }

  async findByUserId(userId: string): Promise<ResponseEventDto[]> {
    return await this.prisma.event.findMany({
      where: { User: { id: userId } },
      select: SAFE_EVENT_SELECT,
    });
  }

  async findByActive(active: boolean): Promise<ResponseEventDto[]> {
    return await this.prisma.event.findMany({
      where: { active },
      select: SAFE_EVENT_SELECT,
    });
  }

  async update(id: string, data: UpdateEventDto): Promise<ResponseEventDto> {
    const { attractions, ...eventData } = data;
    return await this.prisma.event.update({
      where: { id },
      data: {
        ...eventData,
        attractions: {
          deleteMany: {},
          create: attractions,
        },
      },
      select: SAFE_EVENT_SELECT,
    });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.$transaction(async (tx) => {
      await tx.attraction.deleteMany({
        where: { eventId: id },
      });
      await tx.event.delete({ where: { id } });
    });
  }
}
