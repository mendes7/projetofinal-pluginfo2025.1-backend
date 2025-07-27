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
    const { id, name, date, category, userId, active } = search;
    if (id) {
      const event = await this.eventRepository.findById(id);
      if (event) {
        return [event];
      }
      throw new NotFoundException('Event not found');
    }
    if (active) {
      const events = await this.eventRepository.findByActive(active);
      if (events.length === 0) {
        throw new NotFoundException('Events not found');
      }
      return events;
    }
    if (name) {
      const event = await this.eventRepository.findByName(name);
      if (!event) {
        throw new NotFoundException('Event not found');
      }
      return event;
    }
    if (date) {
      const event = await this.eventRepository.findByDate(date);
      if (event) {
        return event;
      }
      throw new NotFoundException('Event not found');
    }
    if (category) {
      const event = await this.eventRepository.findByCategory(category);
      if (event) {
        return event;
      }
      throw new NotFoundException('Event not found');
    }
    if (userId) {
      const event = await this.eventRepository.findByUserId(userId);
      if (event) {
        return event;
      }
      throw new NotFoundException('Event not found');
    }
    const events = await this.eventRepository.findAll();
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
    if (loggedUser.role !== 'EVENT_OWNER') {
      throw new ForbiddenException('You are not allowed to update this event');
    }
    const event = await this.eventRepository.findById(id);
    if (!event) {
      throw new NotFoundException('Event not found');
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
