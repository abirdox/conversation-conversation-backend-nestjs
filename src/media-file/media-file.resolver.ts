import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { MediaFileService } from './media-file.service';
import { MediaFile } from './entities/media-file.entity';
import { CreateMediaFileInput } from './dto/create-media-file.input';
import { UpdateMediaFileInput } from './dto/update-media-file.input';

@Resolver(() => MediaFile)
export class MediaFileResolver {
  constructor(private readonly mediaFileService: MediaFileService) {}

  @Mutation(() => MediaFile)
  createMediaFile(@Args('createMediaFileInput') createMediaFileInput: CreateMediaFileInput) {
    return this.mediaFileService.create(createMediaFileInput);
  }

  @Query(() => [MediaFile], { name: 'mediaFile' })
  findAll() {
    return this.mediaFileService.findAll();
  }

  @Query(() => MediaFile, { name: 'mediaFile' })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.mediaFileService.findOne(id);
  }

  @Mutation(() => MediaFile)
  updateMediaFile(@Args('updateMediaFileInput') updateMediaFileInput: UpdateMediaFileInput) {
    return this.mediaFileService.update(updateMediaFileInput.id, updateMediaFileInput);
  }

  @Mutation(() => MediaFile)
  removeMediaFile(@Args('id', { type: () => Int }) id: number) {
    return this.mediaFileService.remove(id);
  }
}
