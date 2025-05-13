import { InputType, Int, Field } from '@nestjs/graphql';

@InputType()
export class CreateGroupMemberInput {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number;
}
