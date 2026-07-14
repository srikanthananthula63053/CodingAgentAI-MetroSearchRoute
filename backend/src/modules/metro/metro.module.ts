import { Module } from '@nestjs/common';
import { MetroController } from './controllers/metro.controller';
import { MetroService } from './services/metro.service';
import { PrismaService } from '../../common/prisma.service';

@Module({
  controllers: [MetroController],
  providers: [MetroService, PrismaService],
  exports: [MetroService],
})
export class MetroModule {}
