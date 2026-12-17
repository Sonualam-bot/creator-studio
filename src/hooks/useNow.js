import { useEffect, useState } from 'react';

/**
 * The current time (epoch ms), refreshed every `intervalMs`, for countdowns and anything that
 * changes as time passes.
 * @param {number} intervalMs
 */
export function useNow(intervalMs) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(timer);
  }, [intervalMs]);
  return now;
}
