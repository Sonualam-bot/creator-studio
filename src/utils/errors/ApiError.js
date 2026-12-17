import { COMMON_ERRORS } from '@/utils/constants';

/** Normalised error thrown by every service adapter (mock or http). */
export class ApiError extends Error {
  /**
   * @param {object} params
   * @param {string} params.code    machine-readable code, e.g. AUTH_ERRORS.INCORRECT_PASSWORD
   * @param {string} [params.message]
   * @param {number} [params.status] HTTP status when available
   * @param {object} [params.details] extra data for the UI, e.g. username suggestions
   */
  constructor({ code, message = code, status, details = null }) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.status = status;
    this.details = details;
  }
}

/**
 * Convert anything thrown into a serialisable { code, message, details } for state.
 * @param {unknown} error
 * @returns {{ code: string, message: string, details: object | null }}
 */
export function toErrorPayload(error) {
  if (error instanceof ApiError)
    return { code: error.code, message: error.message, details: error.details };
  return {
    code: COMMON_ERRORS.UNKNOWN,
    message: error?.message ?? COMMON_ERRORS.UNKNOWN,
    details: null,
  };
}
