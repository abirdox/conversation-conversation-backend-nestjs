import { ObjectType, Field, Int, ID, GraphQLISODateTime } from '@nestjs/graphql';
import { Call } from 'src/call/entities/call.entity';
import { ResponseEntity } from 'src/common/entities/common.entity';
import { Connection } from 'src/connection/entities/connection.entity';
import { GroupMember } from 'src/group-member/entities/group-member.entity';
import { Group } from 'src/group/entities/group.entity';
import { MediaFile } from 'src/media-file/entities/media-file.entity';
import { Message } from 'src/message/entities/message.entity';


@ObjectType()
export class PlatformUser {
  @Field(() => ID)
  id: string;

  @Field(() => String, { nullable: true })
  displayName?: string | null;

  @Field(() => String, { nullable: true })
  profilePicture?: string | null;

  @Field(() => String, { nullable: true })
  bio?: string | null;

  @Field(() => Boolean, { defaultValue: false })
  isDeleted?: boolean;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: Date | null;

  @Field(() => GraphQLISODateTime)
  createdAt: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt: Date;

  @Field(() => [Message], { nullable: true })
  sentMessages?: Message[];

  @Field(() => [Message], { nullable: true })
  receivedMessages?: Message[];

  @Field(() => [Group], { nullable: true })
  createdGroups?: Group[];

  @Field(() => [Call], { nullable: true })
  callsInitiated?: Call[];

  @Field(() => [Call], { nullable: true })
  callsReceived?: Call[];

  @Field(() => [GroupMember], { nullable: true })
  groupMembers?: GroupMember[];

  @Field(() => [MediaFile], { nullable: true })
  uploadedMedia?: MediaFile[];

  @Field(() => [Connection], { nullable: true })
  sentConnections?: Connection[];

  @Field(() => [Connection], { nullable: true })
  receivedConnections?: Connection[];

}

@ObjectType()
export class PlatformUserResponse {

  @Field(() => PlatformUser, { nullable: true })
  data?: PlatformUser

  @Field(() => ResponseEntity, { nullable: false })
  response: ResponseEntity
}

@ObjectType()
export class PlatformUsersResponse {

  @Field(() => [PlatformUser], { nullable: true })
  data?: PlatformUser[]

  @Field(() => ResponseEntity, { nullable: false })
  response: ResponseEntity
}
