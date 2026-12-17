import { useLayoutEffect, useState } from 'react';

/**
 * Width in px of the element in `ref`, kept current as it resizes. Null until measured, and in
 * environments without ResizeObserver (jsdom), so callers need a fallback.
 * @param {import('react').RefObject<HTMLElement>} ref
 * @returns {number|null}
 */
export function useElementWidth(ref) {
  const [width, setWidth] = useState(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element || typeof ResizeObserver === 'undefined') return undefined;
    setWidth(element.getBoundingClientRect().width);
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);

  return width;
}
