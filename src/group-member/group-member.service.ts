import { Injectable } from '@nestjs/common';
import { CreateGroupMemberInput } from './dto/create-group-member.input';
import { UpdateGroupMemberInput } from './dto/update-group-member.input';

@Injectable()
export class GroupMemberService {
  create(createGroupMemberInput: CreateGroupMemberInput) {
    return 'This action adds a new groupMember';
  }

  findAll() {
    return `This action returns all groupMember`;
  }

  findOne(id: number) {
    return `This action returns a #${id} groupMember`;
  }

  update(id: number, updateGroupMemberInput: UpdateGroupMemberInput) {
    return `This action updates a #${id} groupMember`;
  }

  remove(id: number) {
    return `This action removes a #${id} groupMember`;
  }
}
