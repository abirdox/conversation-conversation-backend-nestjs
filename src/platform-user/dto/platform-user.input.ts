import { InputType, Field, ID } from '@nestjs/graphql';


@InputType()
export class CheckPlatformUserById {
  @Field(() => ID, { description: 'Platform User ID' })
  id: string;
}