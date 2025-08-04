import {
  Body,
  Controller,
  Post,
  Get,
  Query,
  Delete,
  Patch,
  Request,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { IEventService } from './interface/event-service.interface';
import { AuthGuard } from '@nestjs/passport';
import { ResponseEventDto } from './dto/response-event.dto';
import { SearchEventDto } from './dto/search-event.dto';
import { ApiResponses } from 'src/common/swagger/api-responses';
import { AuthUserDto } from '../auth/dtos/auth-response.dto';
import {
  CreatorStatsResponseDto,
  StatsResponseDto,
} from './dto/stats-response.dto';

@ApiBearerAuth()
@ApiTags('Events')
@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: IEventService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post()
  @ApiOperation({ summary: 'Create a new event' })
  @ApiBody({ type: CreateEventDto })
  @ApiResponse({
    status: 201,
    description: 'Event created successfully',
    type: ResponseEventDto,
  })
  @ApiResponses.BadRequest()
  @ApiResponses.Unauthorized()
  @ApiResponses.Forbidden()
  @ApiResponses.NotFound()
  create(
    @Body() createEventDto: CreateEventDto,
    @Request() req: { user: AuthUserDto },
  ) {
    const loggedUser = req.user;
    return this.eventsService.create(createEventDto, loggedUser);
  }

  @Get()
  @ApiOperation({ summary: 'Search for events' })
  @ApiQuery({ name: 'searchEventDto', type: SearchEventDto, required: false })
  @ApiResponse({
    status: 200,
    description: 'Events found successfully',
    type: [ResponseEventDto],
  })
  @ApiResponses.BadRequest()
  @ApiResponses.Unauthorized()
  @ApiResponses.NotFound()
  search(@Query() searchEventDto: SearchEventDto) {
    return this.eventsService.search(searchEventDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch()
  @ApiOperation({ summary: 'Update an event' })
  @ApiBody({ type: UpdateEventDto })
  @ApiQuery({ name: 'id', type: String })
  @ApiResponse({
    status: 200,
    description: 'Event updated successfully',
    type: ResponseEventDto,
  })
  @ApiResponses.BadRequest()
  @ApiResponses.Unauthorized()
  @ApiResponses.Forbidden()
  @ApiResponses.NotFound()
  update(
    @Query('id') id: string,
    @Body() updateEventDto: UpdateEventDto,
    @Request() req: { user: AuthUserDto },
  ) {
    const loggedUser = req.user;
    return this.eventsService.update(id, updateEventDto, loggedUser);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete()
  @ApiOperation({ summary: 'Delete an event' })
  @ApiQuery({ name: 'id', type: String })
  @ApiResponse({ status: 200, description: 'Event deleted successfully' })
  @ApiResponses.BadRequest()
  @ApiResponses.Unauthorized()
  @ApiResponses.Forbidden()
  @ApiResponses.NotFound()
  delete(
    @Query('id') id: string,
    @Request() req: { user: { id: string; role: string } },
  ) {
    const loggedUser = req.user;
    return this.eventsService.delete(id, loggedUser);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('stats')
  @ApiOperation({
    summary: 'Get platform statistics',
    description:
      'Returns aggregated metrics about tickets, advertisers, events and earnings',
  })
  @ApiResponse({
    status: 200,
    description: 'Statistics retrieved successfully',
    type: StatsResponseDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal server error',
  })
  async getStats(
    @Request() req: { user: AuthUserDto },
  ): Promise<StatsResponseDto> {
    const loggedUser = req.user;
    return this.eventsService.getStats(loggedUser);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('/creator-stats')
  @ApiOperation({
    summary: 'Get creator statistics',
    description:
      'Returns metrics about a specific event creator including events created, next event, tickets sold and revenue generated',
  })
  @ApiResponse({
    status: 200,
    description: 'Creator statistics retrieved successfully',
    type: CreatorStatsResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Creator not found',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal server error',
  })
  async getCreatorStats(
    @Request() req: { user: AuthUserDto },
  ): Promise<CreatorStatsResponseDto> {
    const loggedUser = req.user;
    return this.eventsService.getCreatorStats(loggedUser.id);
  }
}
