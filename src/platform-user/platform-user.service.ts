import { Injectable } from '@nestjs/common';
import { CreatePlatformUserByIdInput } from './dto/create-platform-user.input';
import { UpdatePlatformUserInput } from './dto/update-platform-user.input';
import { PrismaService } from 'src/prisma/prisma.service';
import { PlatformUserResponse } from './entities/platform-user.entity';

@Injectable()
export class PlatformUserService {

  constructor(
    private prisma: PrismaService,
  ) { }

  async create(createPlatformUserByIdInput: CreatePlatformUserByIdInput): Promise<PlatformUserResponse> {
    try {
      let platformUser = await this.prisma.platformUser.findUnique({
        where: {
          id: createPlatformUserByIdInput.id
        }
      });
      if (platformUser) return { data: platformUser, response: { isOk: true, message: 'User already exists!' } };
      platformUser = await this.prisma.platformUser.create({
        data: createPlatformUserByIdInput
      });
      if (platformUser) return { data: platformUser, response: { isOk: true, message: 'Created successfully!' } };
      return { response: { isOk: false, message: 'Failed to create!' } };
    } catch (error) {
      return { response: { isOk: false, message: 'Something went wrong' } };
    }
  }

  findAll() {
    return `This action returns all platformUser`;
  }

  async findOne(id: string): Promise<PlatformUserResponse> {
    try {
      const platformUser = await this.prisma.platformUser.findUnique({
        where: {
          id
        }
      });
      if (platformUser) return { data: platformUser, response: { isOk: true, message: 'fetched successfully' } };
      return { response: { isOk: true, message: 'No platform user found!' } };
    } catch (error) {
      return { response: { isOk: false, message: 'Something went wrong' } };
    }
  }

  update(id: number, updatePlatformUserInput: UpdatePlatformUserInput) {
    return `This action updates a #${id} platformUser`;
  }

  remove(id: number) {
    return `This action removes a #${id} platformUser`;
  }
}
