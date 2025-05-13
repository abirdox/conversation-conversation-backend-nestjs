import { CreatePlatformUserInput } from './create-platform-user.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdatePlatformUserInput extends PartialType(CreatePlatformUserInput) {
  @Field(() => Int)
  id: number;
}
