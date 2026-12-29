import { Module } from '@nestjs/common';
import { MediaStorageService } from './media-storage.service';
import { UploadsController } from './uploads.controller';

@Module({
  controllers: [UploadsController],
  providers: [MediaStorageService],
  exports: [MediaStorageService],
})
export class UploadsModule {}
