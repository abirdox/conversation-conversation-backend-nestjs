import { InputType, Int, Field } from '@nestjs/graphql';
import { ConnectionStatus, ConnectionType } from '../entities/connection.entity';

@InputType()
export class CreateConnectionInput {
  @Field()
  requesterId: string;

  @Field()
  addresseeId: string;

  @Field(() => ConnectionType, { nullable: true })
  type?: ConnectionType;

  // @Field(() => ConnectionStatus, { nullable: true })
  // status?: ConnectionStatus;
}