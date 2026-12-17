import { API_ENDPOINTS } from '@/config';
import { apiClient } from '@/services/http/apiClient';

/** HTTP implementation of the availability service contract. Same methods and shapes as the mock. */
export const availabilityHttpAdapter = Object.freeze({
  load: () => apiClient.get(API_ENDPOINTS.AVAILABILITY.LOAD),
  save: ({ availability }) => apiClient.put(API_ENDPOINTS.AVAILABILITY.SAVE, availability),
});
