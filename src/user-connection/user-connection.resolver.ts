import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { UserConnectionService } from './user-connection.service';
import { UserConnection } from './entities/user-connection.entity';
import { CreateUserConnectionInput } from './dto/create-user-connection.input';
import { UpdateUserConnectionInput } from './dto/update-user-connection.input';

@Resolver(() => UserConnection)
export class UserConnectionResolver {
  constructor(private readonly userConnectionService: UserConnectionService) {}

  @Mutation(() => UserConnection)
  createUserConnection(@Args('createUserConnectionInput') createUserConnectionInput: CreateUserConnectionInput) {
    return this.userConnectionService.create(createUserConnectionInput);
  }

  @Query(() => [UserConnection], { name: 'userConnection' })
  findAll() {
    return this.userConnectionService.findAll();
  }

  @Query(() => UserConnection, { name: 'userConnection' })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.userConnectionService.findOne(id);
  }

  @Mutation(() => UserConnection)
  updateUserConnection(@Args('updateUserConnectionInput') updateUserConnectionInput: UpdateUserConnectionInput) {
    return this.userConnectionService.update(updateUserConnectionInput.id, updateUserConnectionInput);
  }

  @Mutation(() => UserConnection)
  removeUserConnection(@Args('id', { type: () => Int }) id: number) {
    return this.userConnectionService.remove(id);
  }
}
