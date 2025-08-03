import { UpdateEventDto } from '../dto/update-event.dto';
import { ResponseEventDto } from '../dto/response-event.dto';
import { Prisma } from '@prisma/client';
import { PaginatedRepositoryResponse } from 'src/common/types/pagination.types';
import {
  CreatorStatsResponseDto,
  StatsResponseDto,
} from '../dto/stats-response.dto';

export interface ProcessedQuery {
  id?: string;
  name?: string;
  userId?: string;
  date?: string;
  category?: string[];
  active?: boolean;
  page?: number;
  limit?: number;
  ticketTypeName?: string;
  timeframe?: string;
}

export abstract class IEventRepository {
  abstract create(event: Prisma.EventCreateInput): Promise<ResponseEventDto>;
  abstract find(
    whereClause: ProcessedQuery,
  ): Promise<PaginatedRepositoryResponse<ResponseEventDto>>;
  abstract findById(id: string): Promise<ResponseEventDto | null>;
  abstract findTicketTypesByEvent(eventId: string): Promise<{ id: string }[]>;
  abstract update(id: string, event: UpdateEventDto): Promise<ResponseEventDto>;
  abstract delete(id: string): Promise<void>;
  abstract getStats(): Promise<StatsResponseDto>;
  abstract getCreatorStats(userId: string): Promise<CreatorStatsResponseDto>;
}
