import { Module } from '@nestjs/common';
import { CoursesController, LessonsController } from './lessons.controller';
import { LessonsService } from './lessons.service';

@Module({
  controllers: [CoursesController, LessonsController],
  providers: [LessonsService],
  exports: [LessonsService],
})
export class LessonsModule {}
