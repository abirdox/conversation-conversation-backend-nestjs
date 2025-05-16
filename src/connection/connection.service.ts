import { Injectable } from '@nestjs/common';
import { CreateConnectionInput } from './dto/create-connection.input';
import { UpdateConnectionInput } from './dto/update-connection.input';
import { Connection, ConnectionResponse } from './entities/connection.entity';
import { PrismaService } from 'src/prisma/prisma.service';
import { SearchConnectionInput } from './dto/connection.input';
import { PlatformUsersResponse } from 'src/platform-user/entities/platform-user.entity';

@Injectable()
export class ConnectionService {

  constructor(
    private prisma: PrismaService,
  ) { }

  async create(createConnectionInput: CreateConnectionInput): Promise<ConnectionResponse> {
    try {
      const { requesterId, addresseeId, type } = createConnectionInput;
      let platformUserConnection = await this.prisma.connection.findFirst({
        where: {
          OR: [
            {
              requesterId: requesterId,
              addresseeId: addresseeId,
            },
            {
              requesterId: addresseeId,
              addresseeId: requesterId,
            }
          ]
        }
      });
      if (platformUserConnection) return { data: platformUserConnection as Connection, response: { isOk: true, message: 'Connection already exists!' } };

      platformUserConnection = await this.prisma.connection.create({
        data: {
          requesterId,
          addresseeId,
          type,
          status: 'pending'
        },
        include: {
          requester: true,
          addressee: true
        }
      });
      return { data: platformUserConnection as Connection, response: { isOk: true, message: 'Connection requested successfully!' } };
    } catch (error) {
      return { response: { isOk: false, message: 'Something went wrong' } };
    }
  }

  async findConnectionsByStatusAndConnectionType(searchConnectionInput: SearchConnectionInput, user_id: string): Promise<PlatformUsersResponse> {
    try {
      const { direction = 'from', type = 'friend', status = 'pending' } = searchConnectionInput;
      
      if (direction == 'from') {
        let platformUserMyRequest = await this.prisma.platformUser.findMany({
          where: {
            sentConnections: {
              some: {
                requesterId: user_id,
                status,
                isDeleted: false,
                type
              }
            }
          }
        });
        return { data: platformUserMyRequest, response: { isOk: true, message: 'Requested connections fetched successfully!' } };
      }
      else if (direction == 'to') {
        let platformUserMyRequest = await this.prisma.platformUser.findMany({
          where: {
            receivedConnections: {
              some: {
                addresseeId: user_id,
                status,
                isDeleted: false,
                type
              }
            }
          }
        });
        return { data: platformUserMyRequest, response: { isOk: true, message: 'Received connection requests fetched  successfully!' } };
      }
      return { response: { isOk: true, message: 'No specific relation found!' } };
    } catch (error) {
      return { response: { isOk: false, message: 'Something went wrong' } };
    }
  }

  findAll() {
    return `This action returns all connection`;
  }

  findOne(id: number) {
    return `This action returns a #${id} connection`;
  }

  update(id: number, updateConnectionInput: UpdateConnectionInput) {
    return `This action updates a #${id} connection`;
  }

  remove(id: number) {
    return `This action removes a #${id} connection`;
  }
}
