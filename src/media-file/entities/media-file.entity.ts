import { ObjectType, Field, ID, GraphQLISODateTime, registerEnumType } from '@nestjs/graphql';
import { ResponseEntity } from 'src/common/entities/common.entity';
import { PlatformUser } from 'src/platform-user/entities/platform-user.entity';

export enum MediaFileType {
  image = 'image',
  video = 'video',
  audio = 'audio',
}

registerEnumType(MediaFileType, { name: 'MediaFileType' });


@ObjectType()
export class MediaFile {
  @Field(() => ID)
  id: string;

  @Field(() => PlatformUser)
  uploadedBy: PlatformUser;

  @Field()
  fileUrl: string;

  @Field(() => MediaFileType)
  mediaType: MediaFileType;

  @Field()
  isDeleted: boolean;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: Date;

  @Field(() => GraphQLISODateTime)
  uploadedAt: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt: Date;
}

@ObjectType()
export class MediaFileResponse {

  @Field(() => MediaFile, { nullable: true })
  data?: MediaFile

  @Field(() => ResponseEntity, { nullable: false })
  response: ResponseEntity
}
