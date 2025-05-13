import { ObjectType, Field } from '@nestjs/graphql';

@ObjectType()
export class User {

  @Field(() => String, { description: 'First Name', nullable: true })
  firstName?: string;

  @Field(() => String, { description: 'Last Name', nullable: true })
  lastName?: string;

  @Field(() => String, { description: 'User Name', nullable: true })
  userName?: string;
  
  @Field(() => String, { description: 'Email', nullable: true })
  email?: string;
  
  @Field(() => String, { description: 'Password', nullable: true })
  password?: string;
  
  @Field(() => Boolean, { description: 'Has Password', defaultValue: false })
  hasPassword?: boolean;
}
