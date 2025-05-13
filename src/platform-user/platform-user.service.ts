import { Injectable } from '@nestjs/common';
import { CreatePlatformUserInput } from './dto/create-platform-user.input';
import { UpdatePlatformUserInput } from './dto/update-platform-user.input';

@Injectable()
export class PlatformUserService {
  create(createPlatformUserInput: CreatePlatformUserInput) {
    return 'This action adds a new platformUser';
  }

  findAll() {
    return `This action returns all platformUser`;
  }

  findOne(id: number) {
    return `This action returns a #${id} platformUser`;
  }

  update(id: number, updatePlatformUserInput: UpdatePlatformUserInput) {
    return `This action updates a #${id} platformUser`;
  }

  remove(id: number) {
    return `This action removes a #${id} platformUser`;
  }
}
