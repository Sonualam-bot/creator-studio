import { createService } from '@/services/createService';
import { availabilityHttpAdapter } from './availability.http';
import { availabilityMockAdapter } from './availability.mock';

/**
 * Availability service contract. Times are minutes after midnight, dates "YYYY-MM-DD".
 *   load({ userId }) → {
 *     availability: { timezone, schedule: { [dayId]: { enabled, slots: [{ start, end }] } },
 *                     unavailableDays: [{ id, start, end, note }],
 *                     rules: { breakMinutes, noticeHours, bookAheadDays } },
 *     isConfigured, bookedCalls: [{ id, name, date, start, type }] }
 *   save({ userId, availability }) → { availability }
 */
export const availabilityService = createService({
  mock: availabilityMockAdapter,
  http: availabilityHttpAdapter,
});
