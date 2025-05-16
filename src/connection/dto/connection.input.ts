import { InputType, Int, Field } from '@nestjs/graphql';
import { ConnectionStatus, ConnectionType } from '../entities/connection.entity';

@InputType()
export class SearchConnectionInput {
  @Field(()=> String)
  direction: string;

  @Field(() => ConnectionType, { nullable: true })
  type?: ConnectionType;

  @Field(() => ConnectionStatus, { nullable: true })
  status?: ConnectionStatus;
}