import { Injectable } from '@nestjs/common';
import { CreateConnectionInput } from './dto/create-connection.input';
import { UpdateConnectionRequestInput, CancelConnectionRequestInput, UpdateConnectionInput } from './dto/update-connection.input';
import { Connection, ConnectionInfo, ConnectionResponse, ConnectionsInfoResponse } from './entities/connection.entity';
import { PrismaService } from 'src/prisma/prisma.service';
import { SearchConnectionInput } from './dto/connection.input';
import { PlatformUsersResponse } from 'src/platform-user/entities/platform-user.entity';
import { ResponseEntity } from 'src/common/entities/common.entity';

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
              type,
            },
            {
              requesterId: addresseeId,
              addresseeId: requesterId,
              type
            }
          ]
        }
      });
      if (platformUserConnection) {
        if (platformUserConnection.type !== type) {
          platformUserConnection = await this.prisma.connection.update({
            where: {
              id: platformUserConnection.id
            },
            data: {
              type,
              status: 'pending'
            },
            include: {
              requester: true,
              addressee: true
            }
          });
          return { data: platformUserConnection as Connection, response: { isOk: true, message: 'Connection type updated!' } };
        } else return { data: platformUserConnection as Connection, response: { isOk: true, message: 'Connection already exists!' } };
      }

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
            receivedConnections: {
              some: {
                requesterId: user_id,
                status,
                isDeleted: false,
                type
              }
            }
          }
        });
        // console.log(platformUserMyRequest)
        return { data: platformUserMyRequest, response: { isOk: true, message: 'Requested connections fetched successfully!' } };
      }
      else if (direction == 'to') {
        let platformUserMyRequest = await this.prisma.platformUser.findMany({
          where: {
            sentConnections: {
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

  async updateConnection(updateConnectionInput: UpdateConnectionInput, user_id: string): Promise<ConnectionResponse> {
    try {
      const { requesterId, type, status } = updateConnectionInput;
      let connectionRequest = await this.prisma.connection.findFirst({
        where: {
          requesterId,
          addresseeId: user_id,
          status,
          isDeleted: false,
          type
        }
      });

      if (connectionRequest) {
        const updatedCOnnection = await this.prisma.connection.update({
          where: {
            id: connectionRequest.id
          },
          data: {
            type,
            status
          }
        })
        return { data: updatedCOnnection as Connection, response: { isOk: true, message: 'Connection updated!' } };
      }
      return { response: { isOk: true, message: 'No connection found!' } };
    } catch (error) {
      return { response: { isOk: false, message: 'Something went wrong' } };
    }
  }

  async cancelConnectionRequest(cancelConnectionRequestInput: CancelConnectionRequestInput, user_id: string): Promise<ResponseEntity> {
    try {
      const { addresseeId } = cancelConnectionRequestInput;
      let connectionRequest = await this.prisma.connection.findFirst({
        where: {
          requesterId: user_id,
          addresseeId
        }
      });

      if (connectionRequest) {
        const updatedCOnnection = await this.prisma.connection.update({
          where: {
            id: connectionRequest.id
          },
          data: {
            isDeleted: true
          }
        })
        return { isOk: true, message: 'Connection removed!' };
      }
      return { isOk: true, message: 'No connection found!' };
    } catch (error) {
      return { isOk: false, message: 'Something went wrong' };
    }
  }

  async updateConnectionRequest(updateConnectionRequestInput: UpdateConnectionRequestInput, user_id: string): Promise<ResponseEntity> {
    try {
      const { requesterId, status } = updateConnectionRequestInput;
      let connectionRequest = await this.prisma.connection.findFirst({
        where: {
          requesterId,
          addresseeId: user_id
        }
      });

      if (connectionRequest) {
        const updatedConnection = await this.prisma.connection.update({
          where: {
            id: connectionRequest.id
          },
          data: {
            status
          }
        })
        return { isOk: true, message: 'Connection updated!' };
      }
      return { isOk: true, message: 'No connection found!' };
    } catch (error) {
      return { isOk: false, message: 'Something went wrong' };
    }
  }

  async findAllConnections(user_id: string): Promise<ConnectionsInfoResponse> {
    try {
      const connectedUsers = await this.prisma.connection.findMany({
        where: {
          isDeleted: false,
          status: 'accepted',
          OR: [
            { requesterId: user_id },
            { addresseeId: user_id },
          ],
        },
        select: {
          id: true,
          type: true,
          status: true,
          requester: {
            select: {
              id: true,
              displayName: true,
              profilePicture: true,
              bio: true
            },
          },
          addressee: {
            select: {
              id: true,
              displayName: true,
              profilePicture: true,
              bio: true
            },
          },
        },
      });

      const contacts = connectedUsers.map(conn => {
        const isRequester = conn.requester.id === user_id;
        const connectedUser = isRequester ? conn.addressee : conn.requester;

        return {
          connectionId: conn.id,
          connectedUser: {
            id: connectedUser.id,
            displayName: connectedUser.displayName,
            profilePicture: connectedUser.profilePicture,
            bio: connectedUser.bio
          },
          connectionType: conn.type,
          connectionStatus: conn.status,
        };
      });
      return { data: contacts as ConnectionInfo[], response: { isOk: true, message: 'Requested connections fetched successfully!' } };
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
