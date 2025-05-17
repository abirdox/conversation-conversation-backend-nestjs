import { InputType, Field } from '@nestjs/graphql';
import { MessageType } from '../entities/message.entity';
import { IsOptional, IsString, IsBoolean } from 'class-validator';

@InputType()
export class CreateMessageInput {
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  receiverId?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  groupId?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  connectionId?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  content?: string;

  @Field(() => MessageType, { defaultValue: MessageType.text })
  messageType?: MessageType;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  mediaUrl?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsBoolean()
  isGroup?: boolean;
}
