import { useEffect } from 'react';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

/**
 * Keep keyboard focus inside a container while it is active (modals). Focuses the first
 * focusable element on activation, wraps Tab and Shift+Tab, and restores focus to the element
 * that opened it on deactivation, or to `returnFocusRef` when given (useful when the opener is
 * replaced while the trap is active).
 * @param {import('react').RefObject<HTMLElement>} containerRef
 * @param {boolean} isActive
 * @param {object} [options]
 * @param {unknown} [options.refocusKey]  change it when the content is swapped (e.g. a dialog step),
 *        so focus moves back inside instead of falling to the page
 * @param {import('react').RefObject<HTMLElement>} [options.returnFocusRef]
 */
export function useFocusTrap(containerRef, isActive, { refocusKey, returnFocusRef } = {}) {
  useEffect(() => {
    const container = containerRef.current;
    if (!isActive || !container) return undefined;

    const previouslyFocused = document.activeElement;
    const getFocusable = () => [...container.querySelectorAll(FOCUSABLE_SELECTOR)];
    (getFocusable()[0] ?? container).focus();

    const handleKeyDown = (event) => {
      if (event.key !== 'Tab') return;
      const items = getFocusable();
      if (items.length === 0) {
        event.preventDefault();
        return;
      }
      const first = items[0];
      const last = items.at(-1);
      const isOutside = !container.contains(document.activeElement);
      if (event.shiftKey && (document.activeElement === first || isOutside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || isOutside)) {
        event.preventDefault();
        first.focus();
      }
    };

    container.addEventListener('keydown', handleKeyDown);
    return () => {
      container.removeEventListener('keydown', handleKeyDown);
      // Read the ref at close time on purpose: it should point at whatever replaced the opener.
      // eslint-disable-next-line react-hooks/exhaustive-deps
      const returnTarget = returnFocusRef?.current;
      const target = returnTarget ?? (previouslyFocused?.isConnected ? previouslyFocused : null);
      target?.focus?.();
    };
  }, [containerRef, isActive, returnFocusRef]);

  useEffect(() => {
    const container = containerRef.current;
    if (!isActive || !container || container.contains(document.activeElement)) return;
    (container.querySelector(FOCUSABLE_SELECTOR) ?? container).focus();
  }, [containerRef, isActive, refocusKey]);
}
