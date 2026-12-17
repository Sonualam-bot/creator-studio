import { API_ENDPOINTS } from '@/config';
import { apiClient } from '@/services/http/apiClient';

/** HTTP implementation of the website service contract. Same methods and shapes as the mock. */
export const websiteHttpAdapter = Object.freeze({
  saveTheme: (body) => apiClient.put(API_ENDPOINTS.WEBSITE.SAVE_THEME, body),
});
