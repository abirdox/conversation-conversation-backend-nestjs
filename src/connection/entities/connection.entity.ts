import { ObjectType, Field, Int, ID, GraphQLISODateTime, registerEnumType } from '@nestjs/graphql';
import { $Enums } from '@prisma/client';
import { ResponseEntity } from 'src/common/entities/common.entity';
import { Message } from 'src/message/entities/message.entity';
import { PlatformUser } from 'src/platform-user/entities/platform-user.entity';

export enum ConnectionStatus {
  pending = 'pending',
  accepted = 'accepted',
  rejected = 'rejected',
  blocked = 'blocked',
}

export enum ConnectionType {
  friend = 'friend',
  block = 'block',
  mute = 'mute',
  follow = 'follow',
}

registerEnumType(ConnectionStatus, { name: 'ConnectionStatus' });
registerEnumType(ConnectionType, { name: 'ConnectionType' });

@ObjectType()
export class Connection {
  @Field(() => ID)
  id: string;

  @Field(() => PlatformUser)
  requester?: PlatformUser;

  @Field(() => PlatformUser)
  addressee?: PlatformUser;

  @Field(() => [Message])
  messages?: Message[];

  @Field(() => ConnectionType, { defaultValue: ConnectionType.friend })
  type: ConnectionType;

  @Field(() => ConnectionStatus, { defaultValue: ConnectionStatus.pending })
  status: ConnectionStatus;

  @Field()
  isDeleted: boolean;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: Date | null;

  @Field(() => GraphQLISODateTime)
  createdAt: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt: Date;
}

@ObjectType()
export class ConnectedUser {
  @Field(() => ID)
  id: string;

  @Field({ nullable: true })
  displayName?: string;

  @Field({ nullable: true })
  profilePicture?: string;

  @Field({ nullable: true })
  bio?: string;
}

@ObjectType()
export class ConnectionInfo {
  @Field(() => ID)
  connectionId: string;

  @Field(() => ConnectedUser)
  connectedUser: ConnectedUser;

  @Field()
  connectionType: string; // Optionally use enum here

  @Field()
  connectionStatus: string; // Optionally use enum here
}

@ObjectType()
export class ConnectionResponse {

  @Field(() => Connection, { nullable: true })
  data?: Connection

  @Field(() => ResponseEntity, { nullable: false })
  response: ResponseEntity
}

@ObjectType()
export class ConnectionsResponse {

  @Field(() => [Connection], { nullable: true })
  data?: Connection[]

  @Field(() => ResponseEntity, { nullable: false })
  response: ResponseEntity
}


@ObjectType()
export class ConnectionsInfoResponse {

  @Field(() => [ConnectionInfo], { nullable: true })
  data?: ConnectionInfo[]

  @Field(() => ResponseEntity, { nullable: false })
  response: ResponseEntity
}
