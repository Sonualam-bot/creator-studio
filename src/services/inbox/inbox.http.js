import { API_ENDPOINTS } from '@/config';
import { apiClient } from '@/services/http/apiClient';

/** HTTP implementation of the inbox service contract. */
export const inboxHttpAdapter = Object.freeze({
  getCounts: () => apiClient.get(API_ENDPOINTS.INBOX.COUNTS),
});
