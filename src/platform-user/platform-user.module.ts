import { Module } from '@nestjs/common';
import { PlatformUserService } from './platform-user.service';
import { PlatformUserResolver } from './platform-user.resolver';

@Module({
  providers: [PlatformUserResolver, PlatformUserService],
})
export class PlatformUserModule {}
