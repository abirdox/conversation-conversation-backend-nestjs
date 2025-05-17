import { ObjectType, Field, ID, registerEnumType } from '@nestjs/graphql';
import { PlatformUser } from 'src/platform-user/entities/platform-user.entity';
import { Group } from 'src/group/entities/group.entity';
import { Connection } from 'src/connection/entities/connection.entity';
import { ResponseEntity } from 'src/common/entities/common.entity';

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

  @Field(() => String, { nullable: true })
  senderId: string;

  @Field(() => PlatformUser, { nullable: true })
  receiver?: PlatformUser;

  @Field(() => String, { nullable: true })
  receiverId?: string;

  @Field(() => Group, { nullable: true })
  group?: Group;

  @Field(() => String, { nullable: true })
  groupId?: string;

  @Field(() => Connection, { nullable: true })
  connection?: Connection;

  @Field(() => String, { nullable: true })
  connectionId?: string;

  @Field(() => Boolean, { defaultValue: false })
  isGroup: boolean;

  @Field({ nullable: true })
  content?: string;

  @Field(() => MessageType)
  messageType: MessageType;

  @Field({ nullable: true })
  mediaUrl?: string;

  @Field(() => Boolean)
  isDeleted: boolean;

  @Field({ nullable: true })
  deletedAt?: Date;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}


@ObjectType()
export class MessageResponse {

  @Field(() => Message, { nullable: true })
  data?: Message

  @Field(() => ResponseEntity, { nullable: false })
  response: ResponseEntity
}

@ObjectType()
export class MessagesResponse {

  @Field(() => [Message], { nullable: true })
  data?: Message[]

  @Field(() => ResponseEntity, { nullable: false })
  response: ResponseEntity
}


@ObjectType()
export class Profile {
  @Field(() => ID)
  id: string;

  @Field()
  displayName: string;

  @Field()
  profilePicture?: string;

  @Field()
  bio?: string;
}

@ObjectType()
export class ChatListMessage {
  @Field(() => ID)
  id: string;

  @Field(() => ID)
  senderId: string;

  @Field(() => ID)
  receiverId?: string;

  @Field(() => ID)
  connectionId?: string;

  @Field(() => ID, { nullable: true })
  groupId?: string;

  @Field()
  isGroup?: boolean;

  @Field()
  content: string;

  @Field()
  messageType?: string;

  @Field({ nullable: true })
  mediaUrl?: string;

  @Field()
  isDeleted: boolean;

  @Field({ nullable: true })
  deletedAt?: Date;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;

  @Field(() => Profile)
  profile: Profile;
}

@ObjectType()
export class ChatListResponse {
  @Field(() => [ChatListMessage], { nullable: true })
  data?: ChatListMessage[];

  @Field(() => ResponseEntity)
  response: ResponseEntity;
}
