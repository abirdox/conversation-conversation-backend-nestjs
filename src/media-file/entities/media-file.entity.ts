import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class MediaFile {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number;
}
