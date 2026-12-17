import { API_ENDPOINTS } from '@/config';
import { apiClient } from '@/services/http/apiClient';

const { PROFILE } = API_ENDPOINTS;

/** HTTP implementation of the profile service contract. Same methods and shapes as the mock. */
export const profileHttpAdapter = Object.freeze({
  checkUsername: (body) => apiClient.post(PROFILE.CHECK_USERNAME, body),
  uploadAvatar: (body) => apiClient.post(PROFILE.UPLOAD_AVATAR, body),
  saveProfile: (body) => apiClient.put(PROFILE.SAVE, body),
});
