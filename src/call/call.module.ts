import { Module } from '@nestjs/common';
import { CallService } from './call.service';
import { CallResolver } from './call.resolver';

@Module({
  providers: [CallResolver, CallService],
})
export class CallModule {}
