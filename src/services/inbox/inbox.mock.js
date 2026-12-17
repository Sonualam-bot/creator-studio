import { SEED_NAV_COUNTS } from '@/services/mock/fixtures/inbox.fixture';
import { simulateRequest } from '@/services/mock/simulateRequest';

/** Mock implementation of the inbox service contract. */
export const inboxMockAdapter = Object.freeze({
  getCounts: () => simulateRequest(() => ({ ...SEED_NAV_COUNTS })),
});
