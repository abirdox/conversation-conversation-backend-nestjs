import { ConnectionStatus, ConnectionType } from '../entities/connection.entity';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';


@InputType()
export class UpdateConnectionInput {
  @Field(() => String)
  requesterId: string;

  @Field(() => ConnectionType)
  type: ConnectionType;

  @Field(() => ConnectionStatus)
  status: ConnectionStatus;
}

@InputType()
export class CancelConnectionRequestInput {
  @Field(() => String)
  addresseeId: string;
}

@InputType()
export class UpdateConnectionRequestInput {
  @Field(() => String)
  requesterId: string;

  @Field(() => ConnectionStatus)
  status: ConnectionStatus;
}