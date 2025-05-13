import { CreateUserInput } from './create-user.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateUserInput extends PartialType(CreateUserInput) {
  @Field(() => Int)
  id: number;
}


@InputType()
export class UpdateUserPasswordInput {

    @Field(() => String)
    password: string;

    @Field(() => String, { nullable: true })
    confirmPassword: string;

    @Field(() => String, { nullable: true })
    oldPassword: string;
}