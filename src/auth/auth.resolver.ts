import { Resolver, Mutation, Args, Context, GraphQLExecutionContext } from '@nestjs/graphql';
import { AuthService } from './auth.service';
import { Auth, ContactOTPSign, SignInToken } from './entities/auth.entity';
import { ContactOTPSignInInput, ContactOTPSignInput, ContactSignInInput } from './dto/auth.input';
import { UseGuards } from '@nestjs/common';
import { ReAuthGuard } from './auth.guard';

@Resolver(() => Auth)
export class AuthResolver {
  constructor(private readonly authService: AuthService) { }

  // @Mutation(() => ContactOTPSign)
  // async contactOTPSign(@Args('contactOTPSignInput') contactOTPSignInput: ContactOTPSignInput) {
  //   return await this.authService.contactOTPSign(contactOTPSignInput);
  // }

  // @Mutation(() => SignInToken)
  // async contactOTPSignIn(@Args('contactOTPSignInInput') contactOTPSignInInput: ContactOTPSignInInput) {
  //   return await this.authService.contactOTPSignIn(contactOTPSignInInput);
  // }

  // @Mutation(() => SignInToken)
  // async contactSignIn(@Args('contactSignInInput') contactSignInInput: ContactSignInInput) {
  //   return await this.authService.contactSignIn(contactSignInInput);
  // }

  // @UseGuards(ReAuthGuard)
  // @Mutation(() => Auth)
  // async reAuth(@Context() context: GraphQLExecutionContext) {
  //   const userInfo = (context as any).req.headers.userInfo
  //   return await this.authService.reAuth(userInfo);
  // }

}
