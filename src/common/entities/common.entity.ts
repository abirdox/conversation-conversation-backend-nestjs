import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class Common {
  @Field(() => Int, { description: 'Example field (placeholder)' })
  exampleField: number;
}

@ObjectType()
export class ResponseEntity {

    @Field(() => String)
    message: string

    @Field(() => String, { nullable: true })
    messageBn?: string

    @Field(() => Boolean)
    isOk: boolean
}