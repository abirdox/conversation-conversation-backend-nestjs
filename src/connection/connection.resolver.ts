import { Resolver, Query, Mutation, Args, Int, Context, GraphQLExecutionContext } from '@nestjs/graphql';
import { ConnectionService } from './connection.service';
import { Connection, ConnectionResponse } from './entities/connection.entity';
import { CreateConnectionInput } from './dto/create-connection.input';
import { UpdateConnectionInput } from './dto/update-connection.input';
import { SearchConnectionInput } from './dto/connection.input';
import { PlatformUsersResponse } from 'src/platform-user/entities/platform-user.entity';
import { UseGuards } from '@nestjs/common';
import { AuthGuard } from 'src/auth/auth.guard';

@UseGuards(AuthGuard)
@Resolver(() => Connection)
export class ConnectionResolver {
  constructor(private readonly connectionService: ConnectionService) { }

  @Mutation(() => ConnectionResponse)
  async createConnection(@Args('createConnectionInput') createConnectionInput: CreateConnectionInput): Promise<ConnectionResponse> {
    return await this.connectionService.create(createConnectionInput);
  }

  @Query(() => PlatformUsersResponse, { name: 'findConnectionsByStatusAndConnectionType' })
  async findConnectionsByStatusAndConnectionType(@Context() context: GraphQLExecutionContext, @Args('searchConnectionInput') searchConnectionInput: SearchConnectionInput): Promise<PlatformUsersResponse> {
    const userInfo = (context as any).req.headers.userInfo
    return await this.connectionService.findConnectionsByStatusAndConnectionType(searchConnectionInput, userInfo.id);
  }

  @Query(() => Connection, { name: 'connection' })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.connectionService.findOne(id);
  }

  @Mutation(() => Connection)
  updateConnection(@Args('updateConnectionInput') updateConnectionInput: UpdateConnectionInput) {
    return this.connectionService.update(updateConnectionInput.id, updateConnectionInput);
  }

  @Mutation(() => Connection)
  removeConnection(@Args('id', { type: () => Int }) id: number) {
    return this.connectionService.remove(id);
  }
}
