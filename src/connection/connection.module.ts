import { Module } from '@nestjs/common';
import { ConnectionService } from './connection.service';
import { ConnectionResolver } from './connection.resolver';
import { PrismaModule } from 'src/prisma/prisma.module';
import { PrismaService } from 'src/prisma/prisma.service';
import { AuthModule } from 'src/auth/auth.module';
import { CommonModule } from 'src/common/common.module';

@Module({
  imports: [PrismaModule, AuthModule, CommonModule],
  providers: [ConnectionResolver, ConnectionService],
  exports: [ConnectionService]
})
export class ConnectionModule { }
