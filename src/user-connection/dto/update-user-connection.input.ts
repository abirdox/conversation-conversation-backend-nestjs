import { CreateUserConnectionInput } from './create-user-connection.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateUserConnectionInput extends PartialType(CreateUserConnectionInput) {
  @Field(() => Int)
  id: number;
}
