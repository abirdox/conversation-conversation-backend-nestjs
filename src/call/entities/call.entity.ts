import { ObjectType, Field, ID, GraphQLISODateTime } from '@nestjs/graphql';
import { ResponseEntity } from 'src/common/entities/common.entity';
import { PlatformUser } from 'src/platform-user/entities/platform-user.entity';

@ObjectType()
export class Call {
  @Field(() => ID)
  id: string;

  @Field(() => PlatformUser)
  caller: PlatformUser;

  @Field(() => PlatformUser)
  receiver: PlatformUser;

  @Field()
  callType: string;

  @Field()
  status: string;

  @Field(() => GraphQLISODateTime, { nullable: true })
  startedAt?: Date;

  @Field(() => GraphQLISODateTime, { nullable: true })
  endedAt?: Date;

  @Field()
  isDeleted: boolean;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: Date;
}

@ObjectType()
export class CallResponse {

  @Field(() => Call, { nullable: true })
  data?: Call

  @Field(() => ResponseEntity, { nullable: false })
  response: ResponseEntity
}
