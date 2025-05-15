import { Injectable } from '@nestjs/common';
import { CreatePlatformUserByIdInput } from './dto/create-platform-user.input';
import { UpdatePlatformUserInput } from './dto/update-platform-user.input';
import { PrismaService } from 'src/prisma/prisma.service';
import { PlatformUserResponse, PlatformUsersResponse } from './entities/platform-user.entity';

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

  async findNewPlatformUserByDisplayName(displayName: string, user_id: string): Promise<PlatformUsersResponse> {
    try {
      const platformUsers = await this.prisma.platformUser.findMany({
        where: {
          displayName: {
            contains: displayName,
            mode: 'insensitive',
          },
          id: {
            not: user_id,
          },
          AND: [
            {
              receivedConnections: {
                none: {
                  requesterId: user_id,
                  isDeleted: false,
                },
              },
            },
            {
              sentConnections: {
                none: {
                  addresseeId: user_id,
                  isDeleted: false,
                },
              },
            },
          ],
        },
        take: 30,
        orderBy: {
          createdAt: 'desc',
        },
      });


      if (platformUsers) return { data: platformUsers, response: { isOk: true, message: 'Fetched successfully' } };
      return { response: { isOk: true, message: 'No platform user found!' } };
    } catch (error) {
      return { response: { isOk: false, message: 'Something went wrong' } };
    }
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

  async update(id: string, updatePlatformUserByIdInput: UpdatePlatformUserInput): Promise<PlatformUserResponse> {
    try {
      let platformUser = await this.prisma.platformUser.findUnique({
        where: {
          id
        }
      });

      if (!platformUser) return { response: { isOk: true, message: 'User not found!' } };
      platformUser = await this.prisma.platformUser.update({
        data: updatePlatformUserByIdInput,
        where: {
          id
        }
      });
      if (platformUser) return { data: platformUser, response: { isOk: true, message: 'Updated successfully!' } };
      return { response: { isOk: false, message: 'Failed to update!' } };
    } catch (error) {
      return { response: { isOk: false, message: 'Something went wrong' } };
    }
  }

  remove(id: number) {
    return `This action removes a #${id} platformUser`;
  }
}
