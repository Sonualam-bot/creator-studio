export const API_MODES = Object.freeze({ MOCK: 'mock', HTTP: 'http' });

export const APP_CONFIG = Object.freeze({
  APP_NAME: 'Creator Studio',
  API_MODE: import.meta.env.VITE_API_MODE ?? API_MODES.MOCK,
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL ?? '',
  API_TIMEOUT_MS: 15000,
  MOCK_LATENCY_MS: 600,
  /** Locale for dates and times. */
  LOCALE: 'en-US',
});
