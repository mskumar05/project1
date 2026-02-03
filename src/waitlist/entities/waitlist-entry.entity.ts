import { ObjectType, Field, ID } from '@nestjs/graphql';

@ObjectType()
export class WaitlistEntry {
  @Field(() => ID)
  id: string;

  @Field()
  email: string;

  @Field()
  registeredAt: Date;
}
