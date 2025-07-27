import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { IEventService } from './interface/event-service.interface';
import { ResponseEventDto } from './dto/response-event.dto';
import { IEventRepository } from './interface/event-repository.interface';
import { SearchEventDto } from './dto/search-event.dto';

@Injectable()
export class EventsService implements IEventService {
  constructor(private eventRepository: IEventRepository) {}

  async create(
    createEventDto: CreateEventDto,
    loggedUser: { id: string; role: string },
  ): Promise<ResponseEventDto> {
    if (loggedUser.role !== 'EVENT_OWNER') {
      throw new ForbiddenException('You are not allowed to create an event');
    }
    const { attractions, ...eventData } = createEventDto;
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
    });
    return event;
  }

  async search(search: SearchEventDto): Promise<ResponseEventDto[]> {
    if (search.id) {
      const event = await this.eventRepository.findById(search.id);
      if (!event) {
        throw new NotFoundException('Event not found');
      }
      return [event];
    }
    const whereClause: { [key: string]: any } = {};
    for (const key in search) {
      if (Object.prototype.hasOwnProperty.call(search, key)) {
        const typedKey = key as keyof SearchEventDto;
        const value = search[typedKey];
        if (typedKey !== 'id' && value !== undefined && value !== null) {
          whereClause[typedKey] = value;
        }
      }
    }
    const events = await this.eventRepository.find(whereClause);
    if (events.length === 0) {
      throw new NotFoundException('Events not found');
    }
    return events;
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
    if (loggedUser.role !== 'EVENT_OWNER') {
      throw new ForbiddenException('You are not allowed to update this event');
    }
    if (event.userId !== loggedUser.id) {
      throw new ForbiddenException('You are not allowed to update this event');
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
}
