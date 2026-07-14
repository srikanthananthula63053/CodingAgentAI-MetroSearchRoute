import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class SearchRouteDto {
  @IsString()
  @IsNotEmpty()
  from: string;

  @IsString()
  @IsNotEmpty()
  to: string;

  @ApiPropertyOptional({ enum: ['shortest', 'fastest'], default: 'fastest' })
  @IsEnum(['shortest', 'fastest'])
  mode: 'shortest' | 'fastest' = 'fastest';
}
