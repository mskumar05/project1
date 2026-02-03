import { Resolver, Mutation, Query, Args } from '@nestjs/graphql';
import { WaitlistService } from './waitlist.service';
import { WaitlistEntry } from './entities/waitlist-entry.entity';
import { WaitlistStatus } from './entities/waitlist-status.entity';
import { AddToWaitlistInput } from './dto/add-to-waitlist.input';
import { GetWaitlistStatusInput } from './dto/get-waitlist-status.input';

@Resolver()
export class WaitlistResolver {
  constructor(private readonly waitlistService: WaitlistService) {}

  @Mutation(() => WaitlistEntry, {
    description: 'Add an email to the waitlist',
  })
  async addToWaitlist(
    @Args('input') input: AddToWaitlistInput,
  ): Promise<WaitlistEntry> {
    return this.waitlistService.addToWaitlist(input.email);
  }

  @Query(() => WaitlistStatus, {
    description: 'Get waitlist status for an email',
  })
  async getWaitlistStatus(
    @Args('input') input: GetWaitlistStatusInput,
  ): Promise<WaitlistStatus> {
    return this.waitlistService.getWaitlistStatus(input.email);
  }

  @Query(() => [WaitlistEntry], {
    description: 'Get all waitlist entries (for testing)',
  })
  async getAllWaitlistEntries(): Promise<WaitlistEntry[]> {
    return this.waitlistService.getAllEntries();
  }

  @Query(() => Number, {
    description: 'Get total waitlist count',
  })
  async getWaitlistCount(): Promise<number> {
    return this.waitlistService.getCount();
  }
}
