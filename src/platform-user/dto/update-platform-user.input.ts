import { CreatePlatformUserInput } from './create-platform-user.input';
import { InputType, Field, PartialType, ID } from '@nestjs/graphql';

@InputType()
export class UpdatePlatformUserInput extends PartialType(CreatePlatformUserInput) {
  @Field(() => ID, { description: 'Platform User ID' })
  id: string;
}
