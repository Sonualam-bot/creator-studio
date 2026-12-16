import { SECONDS_PER_MINUTE } from '@/utils/constants';

const TIME_PART_WIDTH = 2;
const pad = (value) => String(value).padStart(TIME_PART_WIDTH, '0');

/**
 * Format seconds as mm:ss, e.g. 30 → "00:30".
 * @param {number} totalSeconds
 */
export const formatCountdown = (totalSeconds) => {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  return `${pad(Math.floor(safeSeconds / SECONDS_PER_MINUTE))}:${pad(safeSeconds % SECONDS_PER_MINUTE)}`;
};
