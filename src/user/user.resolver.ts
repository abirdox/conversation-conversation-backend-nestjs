import { Resolver, Query, Mutation, Args, Context, GraphQLExecutionContext } from '@nestjs/graphql';
import { UserService } from './user.service';
import { User } from './entities/user.entity';
import { UpdateUserPasswordInput } from './dto/update-user.input';
import { UseGuards } from '@nestjs/common';
import { AuthGuard } from 'src/auth/auth.guard';
import { ResponseEntity } from 'src/common/entities/common.entity';

@Resolver(() => User)
export class UserResolver {
  constructor(private readonly userService: UserService) { }

  @Query(() => [User], { name: 'user' })
  findAll() {
    return {};
  }

  @UseGuards(AuthGuard)
  @Mutation(() => ResponseEntity)
  async updateUserPassword(@Context() context: GraphQLExecutionContext, @Args('updateUserPasswordInput') updateUserPasswordInput: UpdateUserPasswordInput) {
    const userInfo = (context as any).req.headers.userInfo
    return await this.userService.updatePassword(userInfo.id, updateUserPasswordInput);
  }
}
