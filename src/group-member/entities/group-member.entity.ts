import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class GroupMember {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number;
}
