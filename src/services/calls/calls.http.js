import { API_ENDPOINTS } from '@/config';
import { apiClient } from '@/services/http/apiClient';

const { CALLS } = API_ENDPOINTS;

/** HTTP implementation of the calls service contract. The server knows the user from the session. */
export const callsHttpAdapter = Object.freeze({
  getOverview: () => apiClient.get(CALLS.OVERVIEW),
  accept: ({ callId }) => apiClient.post(CALLS.ACCEPT, { callId }),
  decline: ({ callId, reason, message, sendBookingLink }) =>
    apiClient.post(CALLS.DECLINE, { callId, reason, message, sendBookingLink }),
  undoDecline: ({ callId }) => apiClient.post(CALLS.UNDO_DECLINE, { callId }),
  cancel: ({ callIds }) => apiClient.post(CALLS.CANCEL, { callIds }),
});
