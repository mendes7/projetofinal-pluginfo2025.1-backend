import { CreateEventDto } from '../dto/create-event.dto';
import { UpdateEventDto } from '../dto/update-event.dto';
import { ResponseEventDto } from '../dto/response-event.dto';
import { SearchEventDto } from '../dto/search-event.dto';

export abstract class IEventService {
  abstract create(
    event: CreateEventDto,
    userId: string,
  ): Promise<ResponseEventDto>;
  abstract search(search: SearchEventDto): Promise<ResponseEventDto[]>;
  abstract update(
    id: string,
    event: UpdateEventDto,
    userId: string,
  ): Promise<ResponseEventDto>;
  abstract delete(id: string, userId: string): Promise<void>;
}
