import { ObjectType, Field, GraphQLISODateTime, ID } from '@nestjs/graphql';
import { ResponseEntity } from 'src/common/entities/common.entity';
import { GroupMember } from 'src/group-member/entities/group-member.entity';
import { Message } from 'src/message/entities/message.entity';
import { PlatformUser } from 'src/platform-user/entities/platform-user.entity';


@ObjectType()
export class Group {
  @Field(() => ID)
  id: string;

  @Field()
  name: string;

  @Field({ nullable: true })
  description?: string;

  @Field(() => PlatformUser)
  createdBy: PlatformUser;

  @Field()
  isDeleted: boolean;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: Date;

  @Field(() => GraphQLISODateTime)
  createdAt: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt: Date;

  @Field(() => [GroupMember])
  members: GroupMember[];

  @Field(() => [Message])
  messages: Message[];
}

@ObjectType()
export class GroupResponse {

  @Field(() => Group, { nullable: true })
  data?: Group

  @Field(() => ResponseEntity, { nullable: false })
  response: ResponseEntity
}
