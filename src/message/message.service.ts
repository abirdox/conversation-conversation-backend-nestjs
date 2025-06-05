import { Injectable } from '@nestjs/common';
import { CreateMessageInput } from './dto/create-message.input';
import { UpdateMessageInput } from './dto/update-message.input';
import { PrismaService } from 'src/prisma/prisma.service';
import { ChatListMessage, ChatListResponse, Message, MessageResponse, MessagesResponse } from './entities/message.entity';
import { Connection } from 'src/connection/entities/connection.entity';
import { RealTimeService } from 'src/real-time/real-time.service';
import { RealTimeGateway } from 'src/real-time/real-time.gateway';

@Injectable()
export class MessageService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly realTimeGateway: RealTimeGateway,
  ) { }

  async createMessage(input: CreateMessageInput, user_id: string): Promise<MessageResponse> {
    try {
      let receiverId = input.receiverId;
      let connectionId = input.connectionId;

      if (connectionId) {
        const connection = await this.prisma.connection.findUnique({
          where: { id: connectionId },
          select: {
            requesterId: true,
            addresseeId: true,
          },
        });
        receiverId =
          connection?.requesterId === user_id
            ? connection.addresseeId
            : connection?.addresseeId === user_id
              ? connection.requesterId
              : undefined;
      }

      const message = await this.prisma.message.create({
        data: {
          senderId: user_id,
          receiverId,
          groupId: input?.groupId,
          connectionId,
          isGroup: input.isGroup ?? false,
          content: input.content,
          mediaUrl: input.mediaUrl,
          messageType: input.messageType ?? 'text',
        }
      });

      const socket = this.realTimeGateway.getSocketByUserId(user_id);
      socket && this.realTimeGateway.emitNewMessage({ room: connectionId, message: message as Message, socket });

      return { data: message as Message, response: { message: 'Message sent successfully.', messageBn: 'বার্তা সফলভাবে পাঠানো হয়েছে।', isOk: true } };
    } catch (error) {
      console.error(error);
      return { response: { message: 'Failed to send message.', messageBn: 'বার্তা পাঠাতে ব্যর্থ হয়েছে।', isOk: false } };
    }
  }

  async findAllByConnectionId(connectionId: string): Promise<MessagesResponse> {
    try {
      const messages = await this.prisma.message.findMany({
        where: {
          connectionId,
          isDeleted: false,
        },
        orderBy: {
          createdAt: 'asc',
        }
      });

      return {
        data: messages as Message[],
        response: {
          message: 'Messages fetched successfully.',
          messageBn: 'বার্তাগুলি সফলভাবে নেওয়া হয়েছে।',
          isOk: true,
        },
      };
    } catch (error) {
      console.error(error);
      return {
        response: {
          message: 'Failed to fetch messages.',
          messageBn: 'বার্তা নিতে ব্যর্থ হয়েছে।',
          isOk: false,
        },
      };
    }
  }

  async getChatListMessages(userId: string): Promise<ChatListResponse> {
    try {
      const messages = await this.prisma.message.findMany({
        where: {
          OR: [
            { senderId: userId },
            { receiverId: userId },
          ],
          connectionId: { not: null },
        },
        orderBy: [
          // { connectionId: 'asc' },
          { createdAt: 'desc' },
        ],
        distinct: ['connectionId'],
        include: {
          sender: {
            select: {
              id: true,
              displayName: true,
              profilePicture: true,
              bio: true
            },
          },
          receiver: {
            select: {
              id: true,
              displayName: true,
              profilePicture: true,
              bio: true
            },
          }
        },
      });

      const mapped = messages.map(msg => {
        const profile = msg.senderId === userId ? msg.receiver : msg.sender;
        const { sender, receiver, ...rest } = msg;
        return {
          ...rest,
          profile,
        };
      });

      // console.log(mapped)

      return {
        data: mapped as ChatListMessage[],
        response: {
          isOk: true,
          message: 'Connections with messages fetched successfully.',
          messageBn: 'বার্তাসহ সংযোগ সফলভাবে আনা হয়েছে।',
        },
      };
    } catch (error) {
      console.error(error);
      return {
        response: {
          isOk: false,
          message: 'Failed to fetch connections.',
          messageBn: 'সংযোগ আনতে ব্যর্থ হয়েছে।',
        },
      };
    }
  }

  findAll() {
    return `This action returns all message`;
  }

  findOne(id: number) {
    return `This action returns a #${id} message`;
  }

  update(id: number, updateMessageInput: UpdateMessageInput) {
    return `This action updates a #${id} message`;
  }

  remove(id: number) {
    return `This action removes a #${id} message`;
  }
}
