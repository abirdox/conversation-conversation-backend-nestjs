import { Module } from '@nestjs/common';
import { MediaFileService } from './media-file.service';
import { MediaFileResolver } from './media-file.resolver';

@Module({
  providers: [MediaFileResolver, MediaFileService],
})
export class MediaFileModule {}
