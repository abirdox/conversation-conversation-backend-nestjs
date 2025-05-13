import { Field, InputType } from "@nestjs/graphql";
import { IsEmail, IsPhoneNumber } from "class-validator";

@InputType()
export class SignInInput {

    @Field(() => String, { nullable: true })
    userName?: string

    @IsEmail()
    @Field(() => String, { nullable: true })
    email?: string

    @IsPhoneNumber()
    @Field(() => String, { nullable: true })
    phone?: string

    @Field(() => String)
    password: string
}

@InputType()
export class ContactOTPSignInput {

    @Field(() => String)
    contact: string
}

@InputType()
export class ContactOTPSignInInput {

    @Field(() => String)
    contact: string

    @Field(() => String)
    OTP: string
}

@InputType()
export class ContactSignInInput {

    @Field(() => String)
    contact: string

    @Field(() => String)
    password: string
}
