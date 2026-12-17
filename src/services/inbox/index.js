import { createService } from '@/services/createService';
import { inboxHttpAdapter } from './inbox.http';
import { inboxMockAdapter } from './inbox.mock';

/**
 * Inbox service contract:
 *   getCounts() → { brandRequests: number }  counts shown as sidebar badges
 */
export const inboxService = createService({ mock: inboxMockAdapter, http: inboxHttpAdapter });
