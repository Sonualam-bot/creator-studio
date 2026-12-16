import { APP_CONFIG } from '@/config';
import { COMMON_ERRORS } from '@/utils/constants';
import { ApiError } from '@/utils/errors';

/**
 * Thin fetch wrapper used by every http adapter. Handles base URL, JSON, timeout and error shape.
 * @param {string} path
 * @param {RequestInit & { body?: unknown }} [options]
 */
export async function apiRequest(path, { body, headers, ...options } = {}) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), APP_CONFIG.API_TIMEOUT_MS);

  try {
    const response = await fetch(`${APP_CONFIG.API_BASE_URL}${path}`, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...headers },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: controller.signal,
    });
    const data = await response.json().catch(() => null);
    if (!response.ok) {
      throw new ApiError({
        code: data?.code ?? COMMON_ERRORS.UNKNOWN,
        message: data?.message,
        status: response.status,
      });
    }
    return data;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    const code = error.name === 'AbortError' ? COMMON_ERRORS.TIMEOUT : COMMON_ERRORS.NETWORK;
    throw new ApiError({ code });
  } finally {
    clearTimeout(timeoutId);
  }
}

export const apiClient = Object.freeze({
  get: (path, options) => apiRequest(path, { ...options, method: 'GET' }),
  post: (path, body, options) => apiRequest(path, { ...options, method: 'POST', body }),
  put: (path, body, options) => apiRequest(path, { ...options, method: 'PUT', body }),
  delete: (path, options) => apiRequest(path, { ...options, method: 'DELETE' }),
});
