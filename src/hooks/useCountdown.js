import { useCallback, useEffect, useState } from 'react';
import { MS_PER_SECOND } from '@/utils/constants';

/**
 * Seconds-based countdown that starts immediately (resend timers, join windows).
 * @param {number} durationSeconds
 * @returns {{ secondsLeft: number, isRunning: boolean, restart: () => void }}
 */
export function useCountdown(durationSeconds) {
  const [secondsLeft, setSecondsLeft] = useState(durationSeconds);
  const isRunning = secondsLeft > 0;

  useEffect(() => {
    if (!isRunning) return undefined;
    const intervalId = setInterval(
      () => setSecondsLeft((seconds) => Math.max(0, seconds - 1)),
      MS_PER_SECOND,
    );
    return () => clearInterval(intervalId);
  }, [isRunning]);

  const restart = useCallback(() => setSecondsLeft(durationSeconds), [durationSeconds]);

  return { secondsLeft, isRunning, restart };
}
