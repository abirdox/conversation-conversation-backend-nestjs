import { CreatePlatformUserInput } from './create-platform-user.input';
import { InputType, Field, PartialType, ID } from '@nestjs/graphql';

@InputType()
export class UpdatePlatformUserInput extends PartialType(CreatePlatformUserInput) {
  @Field(() => ID, { description: 'Platform User ID' })
  id: string;
}

@InputType()
export class UpdatePlatformUserByIdInput {
  @Field(() => ID, { description: 'Platform User ID' })
  id: string;

  @Field({ nullable: true })
  displayName?: string;

  @Field({ nullable: true })
  profilePicture?: string;

  @Field({ nullable: true })
  bio?: string;
}