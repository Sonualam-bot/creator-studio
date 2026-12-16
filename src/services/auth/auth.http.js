import { API_ENDPOINTS } from '@/config';
import { apiClient } from '@/services/http/apiClient';

const { AUTH } = API_ENDPOINTS;

/** HTTP implementation of the auth service contract. Same methods and shapes as the mock. */
export const authHttpAdapter = Object.freeze({
  checkAccount: (body) => apiClient.post(AUTH.CHECK_ACCOUNT, body),
  signInWithPassword: (body) => apiClient.post(AUTH.SIGN_IN, body),
  signUp: (body) => apiClient.post(AUTH.SIGN_UP, body),
  sendOtp: (body) => apiClient.post(AUTH.SEND_OTP, body),
  verifyOtp: (body) => apiClient.post(AUTH.VERIFY_OTP, body),
  requestPasswordReset: (body) => apiClient.post(AUTH.PASSWORD_RESET, body),
  signInWithProvider: (body) => apiClient.post(AUTH.PROVIDER_SIGN_IN, body),
  signOut: () => apiClient.post(AUTH.SIGN_OUT),
});
