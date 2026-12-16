import { API_MODES, APP_CONFIG } from '@/config';

/**
 * Dependency inversion point: features depend on a service interface, and this picks the
 * implementation (mock or http) in one place.
 *
 * @template T
 * @param {{ mock: T, http: T }} adapters  both must implement the same methods
 * @param {string} [mode]
 * @returns {T}
 */
export function createService(adapters, mode = APP_CONFIG.API_MODE) {
  const adapter = mode === API_MODES.HTTP ? adapters.http : adapters.mock;
  if (!adapter) throw new Error(`No service adapter registered for mode "${mode}".`);
  return adapter;
}
