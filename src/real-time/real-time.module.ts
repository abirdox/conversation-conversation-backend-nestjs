import { Module } from '@nestjs/common';
import { RealTimeService } from './real-time.service';
import { RealTimeGateway } from './real-time.gateway';
import { ConnectionModule } from 'src/connection/connection.module';
import { AuthModule } from 'src/auth/auth.module';
import { CommonModule } from 'src/common/common.module';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports: [PrismaModule, AuthModule, CommonModule, ConnectionModule],
  providers: [RealTimeGateway, RealTimeService],
  exports: [RealTimeGateway, RealTimeService]
})
export class RealTimeModule { }
