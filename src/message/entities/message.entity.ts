import { ObjectType, Field, ID, GraphQLISODateTime, registerEnumType } from '@nestjs/graphql';
import { ResponseEntity } from 'src/common/entities/common.entity';
import { Group } from 'src/group/entities/group.entity';
import { PlatformUser } from 'src/platform-user/entities/platform-user.entity';

export enum MessageType {
  text = 'text',
  image = 'image',
  video = 'video',
  audio = 'audio',
  call = 'call',
}

registerEnumType(MessageType, { name: 'MessageType' });

@ObjectType()
export class Message {
  @Field(() => ID)
  id: string;

  @Field(() => PlatformUser)
  sender: PlatformUser;

  @Field(() => PlatformUser, { nullable: true })
  receiver?: PlatformUser;

  @Field()
  isGroup: boolean;

  @Field({ nullable: true })
  content?: string;

  @Field(() => MessageType)
  messageType: MessageType;

  @Field({ nullable: true })
  mediaUrl?: string;

  @Field()
  isDeleted: boolean;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: Date;

  @Field(() => GraphQLISODateTime)
  createdAt: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt: Date;

  @Field(() => Group, { nullable: true })
  group?: Group;
}

@ObjectType()
export class MessageResponse {

  @Field(() => Message, { nullable: true })
  data?: Message

  @Field(() => ResponseEntity, { nullable: false })
  response: ResponseEntity
}
