import { Resolver, Query, Mutation, Args, Int, ID, Context, GraphQLExecutionContext } from '@nestjs/graphql';
import { PlatformUserService } from './platform-user.service';
import { PlatformUser, PlatformUserResponse, PlatformUsersResponse } from './entities/platform-user.entity';
import { CreatePlatformUserByIdInput } from './dto/create-platform-user.input';
import { UpdatePlatformUserInput } from './dto/update-platform-user.input';
import { UseGuards } from '@nestjs/common';
import { AuthGuard } from 'src/auth/auth.guard';

@UseGuards(AuthGuard)
@Resolver(() => PlatformUser)
export class PlatformUserResolver {

  constructor(private readonly platformUserService: PlatformUserService) { }

  @Mutation(() => PlatformUserResponse, { name: 'createPlatformUserById' })
  async createPlatformUserById(@Args('createPlatformUserByIdInput') createPlatformUserByIdInput: CreatePlatformUserByIdInput): Promise<PlatformUserResponse> {
    return await this.platformUserService.create(createPlatformUserByIdInput);
  }

  @Query(() => PlatformUserResponse, { name: 'findPlatformUserById' })
  async findById(@Args('id', { type: () => ID }) id: string): Promise<PlatformUserResponse> {
    return await this.platformUserService.findOne(id);
  }

  @Query(() => PlatformUsersResponse, { name: 'findNewPlatformUserByDisplayName' })
  async findNewPlatformUserByDisplayName(@Context() context: GraphQLExecutionContext, @Args('displayName', { type: () => String }) displayName: string): Promise<PlatformUsersResponse> {
    const userInfo = (context as any).req.headers.userInfo
    return await this.platformUserService.findNewPlatformUserByDisplayName(displayName, userInfo.id);
  }

  @Mutation(() => PlatformUserResponse, { name: 'updatePlatformUser' })
  async updatePlatformUser(@Context() context: GraphQLExecutionContext, @Args('updatePlatformUserInput') updatePlatformUserInput: UpdatePlatformUserInput): Promise<PlatformUserResponse> {
    const userInfo = (context as any).req.headers.userInfo
    return await this.platformUserService.update(userInfo.id, updatePlatformUserInput);
  }

}
