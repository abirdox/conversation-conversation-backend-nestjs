import { Injectable } from '@nestjs/common';
import { CreateMessageInput } from './dto/create-message.input';
import { UpdateMessageInput } from './dto/update-message.input';
import { PrismaService } from 'src/prisma/prisma.service';
import { Message, MessageResponse } from './entities/message.entity';

@Injectable()
export class MessageService {
  constructor(
    private readonly prisma: PrismaService
  ) { }

  async createMessage(input: CreateMessageInput, user_id: string): Promise<MessageResponse> {
    try {
      const message = await this.prisma.message.create({
        data: {
          senderId: user_id,
          receiverId: input.receiverId,
          groupId: input?.groupId,
          connectionId: input?.connectionId,
          isGroup: input.isGroup ?? false,
          content: input.content,
          mediaUrl: input.mediaUrl,
          messageType: input.messageType ?? 'text',
        }
      });

      return { data: message as Message, response: { message: 'Message sent successfully.', messageBn: 'বার্তা সফলভাবে পাঠানো হয়েছে।', isOk: true } };
    } catch (error) {
      console.error(error);
      return { response: { message: 'Failed to send message.', messageBn: 'বার্তা পাঠাতে ব্যর্থ হয়েছে।', isOk: false } };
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
