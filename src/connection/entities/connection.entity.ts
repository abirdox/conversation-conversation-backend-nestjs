import { ObjectType, Field, Int, ID, GraphQLISODateTime, registerEnumType } from '@nestjs/graphql';
import { ResponseEntity } from 'src/common/entities/common.entity';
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
  requester: PlatformUser;

  @Field(() => PlatformUser)
  addressee: PlatformUser;

  @Field(() => ConnectionType)
  type: ConnectionType;

  @Field(() => ConnectionStatus)
  status: ConnectionStatus;

  @Field()
  isDeleted: boolean;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: Date;

  @Field(() => GraphQLISODateTime)
  createdAt: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt: Date;
}

@ObjectType()
export class ConnectionResponse {

  @Field(() => Connection, { nullable: true })
  data?: Connection

  @Field(() => ResponseEntity, { nullable: false })
  response: ResponseEntity
}
