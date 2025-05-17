import { Injectable } from '@nestjs/common';
import { CreateRealTimeDto } from './dto/create-real-time.dto';
import { UpdateRealTimeDto } from './dto/update-real-time.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class RealTimeService {

  constructor(
    private readonly prisma: PrismaService,
  ) { }

  async getRooms(userId: string) {
    try {
      const connection = await this.prisma.connection.findMany({
        where: {
          OR: [
            {
              requesterId: userId
            },
            {
              addresseeId: userId
            }
          ],
          status: 'accepted'
        }
      })
      const connectionIds = connection.map(c => c.id)
      return connectionIds
    } catch (e) {
      return []
    }
  }

  create(createRealTimeDto: CreateRealTimeDto) {
    return 'This action adds a new realTime';
  }
}
