import { CreateMediaFileInput } from './create-media-file.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateMediaFileInput extends PartialType(CreateMediaFileInput) {
  @Field(() => Int)
  id: number;
}
