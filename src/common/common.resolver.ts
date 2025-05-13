import { Resolver } from '@nestjs/graphql';
import { CommonService } from './common.service';
import { Common } from './entities/common.entity';

@Resolver(() => Common)
export class CommonResolver {
  constructor(private readonly commonService: CommonService) {}

}
