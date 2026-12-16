import { COMMON_ERRORS } from '@/utils/constants';

/** Normalised error thrown by every service adapter (mock or http). */
export class ApiError extends Error {
  /**
   * @param {object} params
   * @param {string} params.code    machine-readable code, e.g. AUTH_ERRORS.INCORRECT_PASSWORD
   * @param {string} [params.message]
   * @param {number} [params.status] HTTP status when available
   */
  constructor({ code, message = code, status }) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.status = status;
  }
}

/**
 * Convert anything thrown into a serialisable { code, message } for state.
 * @param {unknown} error
 * @returns {{ code: string, message: string }}
 */
export function toErrorPayload(error) {
  if (error instanceof ApiError) return { code: error.code, message: error.message };
  return { code: COMMON_ERRORS.UNKNOWN, message: error?.message ?? COMMON_ERRORS.UNKNOWN };
}
