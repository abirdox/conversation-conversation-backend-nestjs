import { Module } from '@nestjs/common';
import { GroupMemberService } from './group-member.service';
import { GroupMemberResolver } from './group-member.resolver';

@Module({
  providers: [GroupMemberResolver, GroupMemberService],
})
export class GroupMemberModule {}
