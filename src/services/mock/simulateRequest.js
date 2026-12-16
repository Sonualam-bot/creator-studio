import { APP_CONFIG } from '@/config';
import { delay } from '@/utils/time';

/**
 * Run a mock resolver after the configured latency, so loading states are visible.
 * The resolver may throw an ApiError to simulate a failure.
 * @template T
 * @param {() => T | Promise<T>} resolver
 * @returns {Promise<T>}
 */
export async function simulateRequest(resolver, latencyMs = APP_CONFIG.MOCK_LATENCY_MS) {
  await delay(latencyMs);
  return resolver();
}
