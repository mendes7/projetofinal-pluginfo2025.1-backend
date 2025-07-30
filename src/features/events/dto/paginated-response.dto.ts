import { ResponseEventDto } from './response-event.dto';

export class PaginatedEventsResponseDto {
  data: ResponseEventDto[];
  meta: {
    totalEvents: number;
    eventsPerPage: number;
    totalPages: number;
    currentPage: number;
  };
}
