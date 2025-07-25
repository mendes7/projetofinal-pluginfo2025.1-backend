import { Controller, Get } from '@nestjs/common';
import { ApiExcludeController } from '@nestjs/swagger';

@Controller()
@ApiExcludeController()
export class HealthController {
  @Get(['/', '/healthz'])
  healthCheck() {
    return {
      status: 'Ok',
      timestamp: new Date().toISOString(),
    };
  }
}
