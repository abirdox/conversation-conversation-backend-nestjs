import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class Call {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number;
}
