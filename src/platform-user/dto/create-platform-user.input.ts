import { InputType, Field, ID } from '@nestjs/graphql';

@InputType()
export class CreatePlatformUserInput {
  @Field(() => ID, { description: 'Platform User ID' })
  id: string;
}

@InputType()
export class CreatePlatformUserByIdInput {
  @Field(() => ID, { description: 'Platform User ID' })
  id: string;

  @Field()
  displayName: string;

  @Field({ nullable: true })
  profilePicture?: string;

  @Field({ nullable: true })
  bio?: string;
}
