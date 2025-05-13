import { Injectable } from '@nestjs/common';
import { CreateMediaFileInput } from './dto/create-media-file.input';
import { UpdateMediaFileInput } from './dto/update-media-file.input';

@Injectable()
export class MediaFileService {
  create(createMediaFileInput: CreateMediaFileInput) {
    return 'This action adds a new mediaFile';
  }

  findAll() {
    return `This action returns all mediaFile`;
  }

  findOne(id: number) {
    return `This action returns a #${id} mediaFile`;
  }

  update(id: number, updateMediaFileInput: UpdateMediaFileInput) {
    return `This action updates a #${id} mediaFile`;
  }

  remove(id: number) {
    return `This action removes a #${id} mediaFile`;
  }
}
