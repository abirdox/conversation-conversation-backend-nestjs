import { InputType, Field, PartialType, ID } from '@nestjs/graphql';

@InputType()
export class UpdatePlatformUserInput {

  @Field({ nullable: true })
  displayName?: string;

  @Field({ nullable: true })
  profilePicture?: string;

  @Field({ nullable: true })
  bio?: string;
}