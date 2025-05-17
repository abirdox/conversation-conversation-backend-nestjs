import { Resolver, Query, Mutation, Args, Int, GraphQLExecutionContext, Context } from '@nestjs/graphql';
import { MessageService } from './message.service';
import { ChatListResponse, Message, MessageResponse, MessagesResponse } from './entities/message.entity';
import { CreateMessageInput } from './dto/create-message.input';
import { UpdateMessageInput } from './dto/update-message.input';
import { UseGuards } from '@nestjs/common';
import { AuthGuard } from 'src/auth/auth.guard';

@UseGuards(AuthGuard)
@Resolver(() => Message)
export class MessageResolver {
  constructor(private readonly messageService: MessageService) { }

  @Mutation(() => MessageResponse)
  async createMessage(@Context() context: GraphQLExecutionContext, @Args('createMessageInput') createMessageInput: CreateMessageInput): Promise<MessageResponse> {
    const userInfo = (context as any).req.headers.userInfo
    return await this.messageService.createMessage(createMessageInput, userInfo?.id);
  }

  @Query(() => MessagesResponse)
  async findAllMessagesByConnectionId(@Args('connectionId') connectionId: string): Promise<MessagesResponse> {
    return await this.messageService.findAllByConnectionId(connectionId);
  }

  @Query(() => ChatListResponse)
  async getChatListMessages(@Context() context: GraphQLExecutionContext): Promise<ChatListResponse> {
    const userInfo = (context as any).req.headers.userInfo;
    return await this.messageService.getChatListMessages(userInfo?.id);
  }


  @Query(() => [Message], { name: 'message' })
  findAll() {
    return this.messageService.findAll();
  }

  @Query(() => Message, { name: 'message' })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.messageService.findOne(id);
  }

  @Mutation(() => Message)
  updateMessage(@Args('updateMessageInput') updateMessageInput: UpdateMessageInput) {
    return this.messageService.update(updateMessageInput.id, updateMessageInput);
  }

  @Mutation(() => Message)
  removeMessage(@Args('id', { type: () => Int }) id: number) {
    return this.messageService.remove(id);
  }
}
