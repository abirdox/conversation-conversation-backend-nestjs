import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { GroupMemberService } from './group-member.service';
import { GroupMember } from './entities/group-member.entity';
import { CreateGroupMemberInput } from './dto/create-group-member.input';
import { UpdateGroupMemberInput } from './dto/update-group-member.input';

@Resolver(() => GroupMember)
export class GroupMemberResolver {
  constructor(private readonly groupMemberService: GroupMemberService) {}

  @Mutation(() => GroupMember)
  createGroupMember(@Args('createGroupMemberInput') createGroupMemberInput: CreateGroupMemberInput) {
    return this.groupMemberService.create(createGroupMemberInput);
  }

  @Query(() => [GroupMember], { name: 'groupMember' })
  findAll() {
    return this.groupMemberService.findAll();
  }

  @Query(() => GroupMember, { name: 'groupMember' })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.groupMemberService.findOne(id);
  }

  @Mutation(() => GroupMember)
  updateGroupMember(@Args('updateGroupMemberInput') updateGroupMemberInput: UpdateGroupMemberInput) {
    return this.groupMemberService.update(updateGroupMemberInput.id, updateGroupMemberInput);
  }

  @Mutation(() => GroupMember)
  removeGroupMember(@Args('id', { type: () => Int }) id: number) {
    return this.groupMemberService.remove(id);
  }
}
