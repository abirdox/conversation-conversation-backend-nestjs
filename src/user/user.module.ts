import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserResolver } from './user.resolver';
import { PrismaModule } from 'src/prisma/prisma.module';
import { CommonModule } from 'src/common/common.module';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [PrismaModule, CommonModule, AuthModule],
  providers: [UserResolver, UserService],
  exports: [UserService, UserResolver]
})
export class UserModule {}
