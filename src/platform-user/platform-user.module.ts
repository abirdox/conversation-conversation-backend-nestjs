import { Module } from '@nestjs/common';
import { PlatformUserService } from './platform-user.service';
import { PlatformUserResolver } from './platform-user.resolver';
import { PrismaModule } from 'src/prisma/prisma.module';
import { CommonModule } from 'src/common/common.module';

@Module({
  imports: [PrismaModule, CommonModule],
  providers: [PlatformUserResolver, PlatformUserService],
  exports: [PlatformUserService]
})
export class PlatformUserModule { }
