import { UpdateEventDto } from '../dto/update-event.dto';
import { ResponseEventDto } from '../dto/response-event.dto';
import { Prisma } from '@prisma/client';
import { SearchEventDto } from '../dto/search-event.dto';
import { PaginatedRepositoryResponse } from 'src/common/types/pagination.types';

export abstract class IEventRepository {
  abstract create(event: Prisma.EventCreateInput): Promise<ResponseEventDto>;
  abstract find(
    whereClause: Partial<SearchEventDto>,
  ): Promise<PaginatedRepositoryResponse<ResponseEventDto>>;
  abstract findAll(): Promise<ResponseEventDto[]>;
  abstract findById(id: string): Promise<ResponseEventDto | null>;
  abstract findByName(name: string): Promise<ResponseEventDto[]>;
  abstract findByDate(date: Date): Promise<ResponseEventDto[]>;
  abstract findByCategory(category: string): Promise<ResponseEventDto[]>;
  abstract findByUserId(userId: string): Promise<ResponseEventDto[]>;
  abstract findByActive(active: boolean): Promise<ResponseEventDto[]>;
  abstract update(id: string, event: UpdateEventDto): Promise<ResponseEventDto>;
  abstract delete(id: string): Promise<void>;
}
