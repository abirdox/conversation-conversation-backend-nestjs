import { ObjectType, Field } from '@nestjs/graphql';
import { ResponseEntity } from 'src/common/entities/common.entity';

@ObjectType()
export class Auth {

    @Field(() => String)
    refreshToken: string

    @Field(() => String)
    accessToken: string
}

@ObjectType()
export class ContactOTPSign {

    @Field(() => String)
    contact: string

    @Field()
    response: ResponseEntity
}

@ObjectType()
export class SignInToken {
    @Field(() => String, { nullable: true })
    userId?: string

    @Field()
    token: Auth

    @Field()
    response: ResponseEntity
}