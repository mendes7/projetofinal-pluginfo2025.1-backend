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
  @ApiResponse({ status: 400, description: 'Bad Request' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiResponse({ status: 404, description: 'Not Found' })
  create(
    @Body() createEventDto: CreateEventDto,
    @Request() req: { user: { id: string } },
  ) {
    return this.eventsService.create(createEventDto, req.user.id);
  }

  @Get()
  @ApiOperation({ summary: 'Search for events' })
  @ApiQuery({ name: 'searchEventDto', type: SearchEventDto, required: false })
  @ApiResponse({
    status: 200,
    description: 'Events found successfully',
    type: [ResponseEventDto],
  })
  @ApiResponse({ status: 400, description: 'Bad Request' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 404, description: 'Not Found' })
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
  @ApiResponse({ status: 400, description: 'Bad Request' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiResponse({ status: 404, description: 'Not Found' })
  update(
    @Query('id') id: string,
    @Body() updateEventDto: UpdateEventDto,
    @Request() req: { user: { id: string } },
  ) {
    return this.eventsService.update(id, updateEventDto, req.user.id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete()
  @ApiOperation({ summary: 'Delete an event' })
  @ApiQuery({ name: 'id', type: String })
  @ApiResponse({ status: 200, description: 'Event deleted successfully' })
  @ApiResponse({ status: 400, description: 'Bad Request' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @ApiResponse({ status: 404, description: 'Not Found' })
  delete(@Query('id') id: string, @Request() req: { user: { id: string } }) {
    return this.eventsService.delete(id, req.user.id);
  }
}
