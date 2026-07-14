import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AppService } from './app.service';

@ApiTags('health')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiOperation({ summary: 'Get a simple backend greeting' })
  @ApiResponse({ status: 200, description: 'Greeting returned successfully.' })
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('health')
  @ApiOperation({ summary: 'Get backend health status' })
  @ApiResponse({ status: 200, description: 'Backend is healthy.' })
  getHealth(): { status: string; service: string } {
    return this.appService.getHealth();
  }
}
