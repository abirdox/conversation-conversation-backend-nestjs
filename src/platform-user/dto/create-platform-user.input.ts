import { InputType, Int, Field } from '@nestjs/graphql';

@InputType()
export class CreatePlatformUserInput {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number;
}
