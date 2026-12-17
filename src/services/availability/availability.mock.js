import { mockDb } from '@/services/mock/mockDb';
import { simulateRequest } from '@/services/mock/simulateRequest';
import {
  createSeedAvailability,
  createSeedBookedCalls,
} from '@/services/mock/fixtures/availability.fixture';

/** Mock implementation of the availability service contract. */
export const availabilityMockAdapter = Object.freeze({
  load: ({ userId }) =>
    simulateRequest(() => {
      const user = mockDb.findUserBy('id', userId);
      return {
        availability: user?.availability ?? createSeedAvailability(),
        isConfigured: Boolean(user?.availability),
        bookedCalls: createSeedBookedCalls(),
      };
    }),

  save: ({ userId, availability }) =>
    simulateRequest(() => {
      mockDb.updateUser(userId, { availability });
      return { availability };
    }),
});
