import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { WaitlistEntry } from './entities/waitlist-entry.entity';
import { WaitlistStatus } from './entities/waitlist-status.entity';

@Injectable()
export class WaitlistService {
  // In-memory storage for waitlist entries
  private waitlist: Map<string, WaitlistEntry> = new Map();
  private idCounter = 1;

  /**
   * Add an email to the waitlist
   * @throws ConflictException if email already exists
   */
  async addToWaitlist(email: string): Promise<WaitlistEntry> {
    // Normalize email to lowercase for case-insensitive comparison
    const normalizedEmail = email.toLowerCase().trim();

    // Check if email already exists
    if (this.waitlist.has(normalizedEmail)) {
      throw new ConflictException(
        `Email '${email}' is already registered in the waitlist`,
      );
    }

    // Create new waitlist entry
    const entry: WaitlistEntry = {
      id: String(this.idCounter++),
      email: normalizedEmail,
      registeredAt: new Date(),
    };

    // Store in the map
    this.waitlist.set(normalizedEmail, entry);

    return entry;
  }

  /**
   * Get waitlist status for an email
   * @returns WaitlistStatus object with registration details
   */
  async getWaitlistStatus(email: string): Promise<WaitlistStatus> {
    const normalizedEmail = email.toLowerCase().trim();
    const entry = this.waitlist.get(normalizedEmail);

    if (!entry) {
      return {
        email: normalizedEmail,
        isRegistered: false,
        registeredAt: null,
        position: null,
      };
    }

    // Calculate position in waitlist (based on registration order)
    const position = this.calculatePosition(normalizedEmail);

    return {
      email: entry.email,
      isRegistered: true,
      registeredAt: entry.registeredAt,
      position,
    };
  }

  /**
   * Calculate the position of an email in the waitlist
   * Position is based on registration time (earlier = lower position number)
   */
  private calculatePosition(email: string): number {
    const entries = Array.from(this.waitlist.values());
    entries.sort((a, b) => a.registeredAt.getTime() - b.registeredAt.getTime());

    return entries.findIndex((entry) => entry.email === email) + 1;
  }

  /**
   * Get all waitlist entries (utility method for testing/debugging)
   */
  async getAllEntries(): Promise<WaitlistEntry[]> {
    return Array.from(this.waitlist.values()).sort(
      (a, b) => a.registeredAt.getTime() - b.registeredAt.getTime(),
    );
  }

  /**
   * Get total count of waitlist entries
   */
  async getCount(): Promise<number> {
    return this.waitlist.size;
  }
}
