import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { CallService } from './call.service';
import { Call } from './entities/call.entity';
import { CreateCallInput } from './dto/create-call.input';
import { UpdateCallInput } from './dto/update-call.input';

@Resolver(() => Call)
export class CallResolver {
  constructor(private readonly callService: CallService) {}

  @Mutation(() => Call)
  createCall(@Args('createCallInput') createCallInput: CreateCallInput) {
    return this.callService.create(createCallInput);
  }

  @Query(() => [Call], { name: 'call' })
  findAll() {
    return this.callService.findAll();
  }

  @Query(() => Call, { name: 'call' })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.callService.findOne(id);
  }

  @Mutation(() => Call)
  updateCall(@Args('updateCallInput') updateCallInput: UpdateCallInput) {
    return this.callService.update(updateCallInput.id, updateCallInput);
  }

  @Mutation(() => Call)
  removeCall(@Args('id', { type: () => Int }) id: number) {
    return this.callService.remove(id);
  }
}
