import { InputType, Int, Field } from '@nestjs/graphql';

@InputType()
export class CreateMediaFileInput {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number;
}
