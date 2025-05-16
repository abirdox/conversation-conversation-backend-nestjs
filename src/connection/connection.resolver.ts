import { Resolver, Query, Mutation, Args, Int, Context, GraphQLExecutionContext } from '@nestjs/graphql';
import { ConnectionService } from './connection.service';
import { Connection, ConnectionResponse, ConnectionsInfoResponse } from './entities/connection.entity';
import { CreateConnectionInput } from './dto/create-connection.input';
import { UpdateConnectionRequestInput, CancelConnectionRequestInput, UpdateConnectionInput } from './dto/update-connection.input';
import { SearchConnectionInput } from './dto/connection.input';
import { PlatformUsersResponse } from 'src/platform-user/entities/platform-user.entity';
import { UseGuards } from '@nestjs/common';
import { AuthGuard } from 'src/auth/auth.guard';
import { ResponseEntity } from 'src/common/entities/common.entity';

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

  @Mutation(() => ConnectionResponse)
  async updateConnection(@Context() context: GraphQLExecutionContext, @Args('updateConnectionInput') updateConnectionInput: UpdateConnectionInput): Promise<ConnectionResponse> {
    const userInfo = (context as any).req.headers.userInfo
    return await this.connectionService.updateConnection(updateConnectionInput, userInfo?.id);
  }

  @Query(() => ConnectionsInfoResponse, { name: 'findAllConnections' })
  async findAllConnections(@Context() context: GraphQLExecutionContext): Promise<ConnectionsInfoResponse> {
    const userInfo = (context as any).req.headers.userInfo
    return await this.connectionService.findAllConnections(userInfo?.id);
  }

  @Query(() => Connection, { name: 'connection' })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.connectionService.findOne(id);
  }

  @Mutation(() => Connection)
  removeConnection(@Args('id', { type: () => Int }) id: number) {
    return this.connectionService.remove(id);
  }

  @Mutation(() => ResponseEntity)
  async cancelConnectionRequest(@Context() context: GraphQLExecutionContext, @Args('cancelConnectionRequestInput') cancelConnectionRequestInput: CancelConnectionRequestInput): Promise<ResponseEntity> {
    const userInfo = (context as any).req.headers.userInfo
    return await this.connectionService.cancelConnectionRequest(cancelConnectionRequestInput, userInfo?.id);
  }

  @Mutation(() => ResponseEntity)
  async updateConnectionRequest(@Context() context: GraphQLExecutionContext, @Args('updateConnectionRequestInput') updateConnectionRequestInput: UpdateConnectionRequestInput): Promise<ResponseEntity> {
    const userInfo = (context as any).req.headers.userInfo
    return await this.connectionService.updateConnectionRequest(updateConnectionRequestInput, userInfo?.id);
  }
}
