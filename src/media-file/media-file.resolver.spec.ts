import { Test, TestingModule } from '@nestjs/testing';
import { MediaFileResolver } from './media-file.resolver';
import { MediaFileService } from './media-file.service';

describe('MediaFileResolver', () => {
  let resolver: MediaFileResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MediaFileResolver, MediaFileService],
    }).compile();

    resolver = module.get<MediaFileResolver>(MediaFileResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
