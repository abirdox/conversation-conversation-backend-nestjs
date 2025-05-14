import { ObjectType, Field, ID, GraphQLISODateTime, registerEnumType } from '@nestjs/graphql';
import { ResponseEntity } from 'src/common/entities/common.entity';
import { Group } from 'src/group/entities/group.entity';
import { PlatformUser } from 'src/platform-user/entities/platform-user.entity';

export enum GroupMemberRoleType {
  member = 'member',
  admin = 'admin',
}

registerEnumType(GroupMemberRoleType, { name: 'GroupMemberRoleType' });

@ObjectType()
export class GroupMember {
  @Field(() => ID)
  id: string;

  @Field(() => Group)
  group: Group;

  @Field(() => PlatformUser)
  user: PlatformUser;

  @Field(() => GroupMemberRoleType)
  role: GroupMemberRoleType;

  @Field()
  isDeleted: boolean;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: Date;

  @Field(() => GraphQLISODateTime)
  joinedAt: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt: Date;
}

@ObjectType()
export class GroupMemberResponse {

  @Field(() => GroupMember, { nullable: true })
  data?: GroupMember

  @Field(() => ResponseEntity, { nullable: false })
  response: ResponseEntity
}
