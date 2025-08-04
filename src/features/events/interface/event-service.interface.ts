import { CreateEventDto } from '../dto/create-event.dto';
import { UpdateEventDto } from '../dto/update-event.dto';
import { ResponseEventDto } from '../dto/response-event.dto';
import { SearchEventDto } from '../dto/search-event.dto';
import { PaginatedEventsResponseDto } from '../dto/paginated-response.dto';
import {
  CreatorStatsResponseDto,
  StatsResponseDto,
} from '../dto/stats-response.dto';

export abstract class IEventService {
  abstract create(
    event: CreateEventDto,
    loggedUser: { id: string; role: string },
  ): Promise<ResponseEventDto>;
  abstract search(search: SearchEventDto): Promise<PaginatedEventsResponseDto>;
  abstract update(
    id: string,
    event: UpdateEventDto,
    loggedUser: { id: string; role: string },
  ): Promise<ResponseEventDto>;
  abstract delete(
    id: string,
    loggedUser: { id: string; role: string },
  ): Promise<void>;
  abstract getStats(loggedUser: {
    id: string;
    role: string;
  }): Promise<StatsResponseDto>;
  abstract getCreatorStats(userId: string): Promise<CreatorStatsResponseDto>;
}
