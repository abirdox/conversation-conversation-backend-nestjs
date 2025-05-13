import { InputType, Int, Field } from '@nestjs/graphql';

@InputType()
export class CreateUserConnectionInput {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number;
}
