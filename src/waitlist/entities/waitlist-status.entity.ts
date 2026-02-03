import { ObjectType, Field } from '@nestjs/graphql';

@ObjectType()
export class WaitlistStatus {
  @Field()
  email: string;

  @Field()
  isRegistered: boolean;

  @Field({ nullable: true })
  registeredAt?: Date;

  @Field({ nullable: true })
  position?: number;
}
