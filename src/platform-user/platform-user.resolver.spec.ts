import { Test, TestingModule } from '@nestjs/testing';
import { PlatformUserResolver } from './platform-user.resolver';
import { PlatformUserService } from './platform-user.service';

describe('PlatformUserResolver', () => {
  let resolver: PlatformUserResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PlatformUserResolver, PlatformUserService],
    }).compile();

    resolver = module.get<PlatformUserResolver>(PlatformUserResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
