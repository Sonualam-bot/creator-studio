import { useEffect, useRef } from 'react';

/**
 * Call `callback` once, `delayMs` after `isActive` turns true. Restarts when `isActive` or
 * `restartKey` changes; cleared on unmount.
 * @param {() => void} callback
 * @param {number} delayMs
 * @param {boolean} isActive
 * @param {unknown} [restartKey]
 */
export function useTimeout(callback, delayMs, isActive, restartKey) {
  const callbackRef = useRef(callback);
  useEffect(() => {
    callbackRef.current = callback;
  });

  useEffect(() => {
    if (!isActive) return undefined;
    const timer = setTimeout(() => callbackRef.current(), delayMs);
    return () => clearTimeout(timer);
  }, [delayMs, isActive, restartKey]);
}
