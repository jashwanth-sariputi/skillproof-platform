import { Module } from '@nestjs/common';
import { VivaService } from './viva.service';
import { VivaController } from './viva.controller';

@Module({
  controllers: [VivaController],
  providers: [VivaService],
  exports: [VivaService],
})
export class VivaModule {}
