import { Controller, Get, Query } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { MetroService, RouteResult } from '../services/metro.service';
import { SearchRouteDto } from '../dto/search-route.dto';

@ApiTags('metro')
@Controller('api/v1/metro')
export class MetroController {
  constructor(private readonly metroService: MetroService) {}

  @Get('routes/search')
  @ApiOperation({ summary: 'Search for a metro route between two stations' })
  @ApiQuery({ name: 'from', required: true, type: String })
  @ApiQuery({ name: 'to', required: true, type: String })
  @ApiQuery({ name: 'mode', required: false, enum: ['shortest', 'fastest'] })
  @ApiResponse({ status: 200, description: 'Route found successfully.' })
  @ApiResponse({ status: 400, description: 'Invalid input.' })
  @ApiResponse({ status: 404, description: 'Station or route not found.' })
  async searchRoute(@Query() query: SearchRouteDto): Promise<RouteResult> {
    return this.metroService.searchRoute(query.from, query.to, query.mode);
  }
}
