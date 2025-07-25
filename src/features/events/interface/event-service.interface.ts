import { CreateEventDto } from '../dto/create-event.dto';
import { UpdateEventDto } from '../dto/update-event.dto';
import { ResponseEventDto } from '../dto/response-event.dto';
import { SearchEventDto } from '../dto/search-event.dto';

export abstract class IEventService {
  abstract create(
    event: CreateEventDto,
    loggedUser: { id: string; role: string },
  ): Promise<ResponseEventDto>;
  abstract search(search: SearchEventDto): Promise<ResponseEventDto[]>;
  abstract update(
    id: string,
    event: UpdateEventDto,
    loggedUser: { id: string; role: string },
  ): Promise<ResponseEventDto>;
  abstract delete(
    id: string,
    loggedUser: { id: string; role: string },
  ): Promise<void>;
}
