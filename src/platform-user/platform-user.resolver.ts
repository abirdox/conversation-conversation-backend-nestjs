import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { PlatformUserService } from './platform-user.service';
import { PlatformUser } from './entities/platform-user.entity';
import { CreatePlatformUserInput } from './dto/create-platform-user.input';
import { UpdatePlatformUserInput } from './dto/update-platform-user.input';

@Resolver(() => PlatformUser)
export class PlatformUserResolver {
  constructor(private readonly platformUserService: PlatformUserService) {}

  @Mutation(() => PlatformUser)
  createPlatformUser(@Args('createPlatformUserInput') createPlatformUserInput: CreatePlatformUserInput) {
    return this.platformUserService.create(createPlatformUserInput);
  }

  @Query(() => [PlatformUser], { name: 'platformUser' })
  findAll() {
    return this.platformUserService.findAll();
  }

  @Query(() => PlatformUser, { name: 'platformUser' })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.platformUserService.findOne(id);
  }

  @Mutation(() => PlatformUser)
  updatePlatformUser(@Args('updatePlatformUserInput') updatePlatformUserInput: UpdatePlatformUserInput) {
    return this.platformUserService.update(updatePlatformUserInput.id, updatePlatformUserInput);
  }

  @Mutation(() => PlatformUser)
  removePlatformUser(@Args('id', { type: () => Int }) id: number) {
    return this.platformUserService.remove(id);
  }
}
