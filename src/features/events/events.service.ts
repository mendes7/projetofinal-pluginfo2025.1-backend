import {
  BadRequestException,
  ForbiddenException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { IEventService } from './interface/event-service.interface';
import { ResponseEventDto } from './dto/response-event.dto';
import { IEventRepository } from './interface/event-repository.interface';
import { SearchEventDto } from './dto/search-event.dto';
import { PaginatedEventsResponseDto } from './dto/paginated-response.dto';
import {
  CreatorStatsResponseDto,
  StatsResponseDto,
} from './dto/stats-response.dto';
import { Cache } from 'cache-manager';

@Injectable()
export class EventsService implements IEventService {
  constructor(
    private eventRepository: IEventRepository,
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
  ) {}

  async create(
    createEventDto: CreateEventDto,
    loggedUser: { id: string; role: string },
  ): Promise<ResponseEventDto> {
    if (loggedUser.role !== 'EVENT_OWNER') {
      throw new ForbiddenException('You are not allowed to create an event');
    }

    const { attractions, ticketTypes, ...eventData } = createEventDto;

    const event = await this.eventRepository.create({
      ...eventData,
      User: {
        connect: {
          id: loggedUser.id,
        },
      },
      attractions: {
        create: attractions,
      },
      ticketTypes: {
        create: ticketTypes.map((ticketType) => ({
          ...ticketType,
          sold: 0,
        })),
      },
    });

    return event;
  }

  async search(search: SearchEventDto): Promise<PaginatedEventsResponseDto> {
    if (search.id) {
      const event = await this.eventRepository.findById(search.id);
      if (!event) {
        throw new NotFoundException('Event not found');
      }
      return {
        data: [event],
        meta: {
          totalEvents: 1,
          eventsPerPage: 1,
          totalPages: 1,
          currentPage: 1,
        },
      };
    }

    const queryParams: { [key: string]: any } = { ...search };
    if (search.active !== undefined) {
      queryParams.active = search.active === 'true';
    }

    const page = search.page || 1;
    const limit = search.limit || 10;
    const { data, total } = await this.eventRepository.find(queryParams);

    if (data.length === 0 && total === 0) {
      throw new NotFoundException('Events not found');
    }
    const totalPages = Math.ceil(total / limit);
    return {
      data,
      meta: {
        totalEvents: total,
        eventsPerPage: limit,
        totalPages: totalPages,
        currentPage: page,
      },
    };
  }

  async update(
    id: string,
    updateEventDto: UpdateEventDto,
    loggedUser: { id: string; role: string },
  ): Promise<ResponseEventDto> {
    const event = await this.eventRepository.findById(id);
    if (!event) {
      throw new NotFoundException('Event not found');
    }
    if (loggedUser.role !== 'EVENT_OWNER' || event.userId !== loggedUser.id) {
      throw new ForbiddenException('You are not allowed to update this event');
    }
    if (updateEventDto.ticketTypes) {
      const existingTypes =
        await this.eventRepository.findTicketTypesByEvent(id);
      updateEventDto.ticketTypes.forEach((t) => {
        if (t.id && !existingTypes.some((et) => et.id === t.id)) {
          throw new BadRequestException(
            `TicketType ${t.id} don't exist for this event`,
          );
        }
      });
    }

    return await this.eventRepository.update(id, updateEventDto);
  }

  async delete(
    id: string,
    loggedUser: { id: string; role: string },
  ): Promise<void> {
    const event = await this.eventRepository.findById(id);
    if (!event) {
      throw new NotFoundException('Event not found');
    }
    if (event.userId !== loggedUser.id) {
      throw new ForbiddenException('You are not allowed to delete this event');
    }
    await this.eventRepository.delete(id);
  }

  async getStats(loggedUser: {
    id: string;
    role: string;
  }): Promise<StatsResponseDto> {
    if (loggedUser.role !== 'ADMIN') {
      throw new ForbiddenException('You are not allowed to access stats');
    }

    // const CACHE_KEY = 'events_stats';

    // const cachedStats =
    //   await this.cacheManager.get<StatsResponseDto>(CACHE_KEY);
    // if (cachedStats) {
    //   return cachedStats;
    // }

    const stats = await this.eventRepository.getStats();

    // await this.cacheManager.set(CACHE_KEY, stats, 3600000);

    return stats;
  }

  async getCreatorStats(userId: string): Promise<CreatorStatsResponseDto> {
    // const CACHE_KEY = 'creator_events_stats';

    // const cachedStats =
    //   await this.cacheManager.get<CreatorStatsResponseDto>(CACHE_KEY);
    // if (cachedStats) {
    //   return cachedStats;
    // }

    const stats = await this.eventRepository.getCreatorStats(userId);

    // await this.cacheManager.set(CACHE_KEY, stats, 3600000);

    return stats;
  }
}
