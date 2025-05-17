import { Module } from '@nestjs/common';
import { MessageService } from './message.service';
import { MessageResolver } from './message.resolver';
import { PrismaModule } from 'src/prisma/prisma.module';
import { CommonModule } from 'src/common/common.module';
import { ConnectionModule } from 'src/connection/connection.module';
import { PlatformUserModule } from 'src/platform-user/platform-user.module';
import { RealTimeModule } from 'src/real-time/real-time.module';

@Module({
  imports: [PrismaModule, CommonModule, ConnectionModule, PlatformUserModule, RealTimeModule],
  providers: [MessageResolver, MessageService],
  exports: [MessageService]
})
export class MessageModule {}
