import { Resolver, Query, Mutation, Args, Int, ID } from '@nestjs/graphql';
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

  // @Query(() => [PlatformUser], { name: 'platformUser' })
  // findAll() {
  //   return this.platformUserService.findAll();
  // }

  @Query(() => PlatformUserResponse, { name: 'findPlatformUserById' })
  async findById(@Args('id', { type: () => ID }) id: string): Promise<PlatformUserResponse> {
    return await this.platformUserService.findOne(id);
  }

  @Query(() => PlatformUsersResponse, { name: 'findPlatformUserByDisplayName' })
  async findByDisplayName(@Args('displayName', { type: () => String }) displayName: string): Promise<PlatformUsersResponse> {
    return await this.platformUserService.findByDisplayName(displayName);
  }

  // @Mutation(() => PlatformUser)
  // updatePlatformUser(@Args('updatePlatformUserInput') updatePlatformUserInput: UpdatePlatformUserInput) {
  //   return this.platformUserService.update(updatePlatformUserInput.id, updatePlatformUserInput);
  // }

  @Mutation(() => PlatformUserResponse, { name: 'updatePlatformUserInput' })
  async updatePlatformUserById(@Args('updatePlatformUserInput') updatePlatformUserInput: UpdatePlatformUserInput): Promise<PlatformUserResponse> {
    return await this.platformUserService.update(updatePlatformUserInput);
  }

  // @Mutation(() => PlatformUser)
  // removePlatformUser(@Args('id', { type: () => Int }) id: number) {
  //   return this.platformUserService.remove(id);
  // }
}
