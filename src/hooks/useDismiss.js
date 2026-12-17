import { useEffect } from 'react';
import { KEYS } from '@/utils/constants';

/**
 * Close a popover when the user presses Escape, clicks outside it, or tabs out of it.
 * Escape also moves focus back to `returnFocusRef` (usually the trigger), so keyboard users
 * don't lose their place when the focused element inside the popover unmounts.
 * @param {import('react').RefObject<HTMLElement>} ref  the popover and its trigger
 * @param {boolean} isOpen
 * @param {() => void} onDismiss
 * @param {import('react').RefObject<HTMLElement>} [returnFocusRef]
 */
export function useDismiss(ref, isOpen, onDismiss, returnFocusRef) {
  useEffect(() => {
    const root = ref.current;
    if (!isOpen || !root) return undefined;
    const isOutside = (node) => !node || !root.contains(node);

    const handlePointerDown = (event) => {
      if (isOutside(event.target)) onDismiss();
    };
    const handleKeyDown = (event) => {
      if (event.key !== KEYS.ESCAPE) return;
      event.stopPropagation();
      onDismiss();
      returnFocusRef?.current?.focus();
    };
    const handleFocusOut = (event) => {
      if (event.relatedTarget && isOutside(event.relatedTarget)) onDismiss();
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    root.addEventListener('focusout', handleFocusOut);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
      root.removeEventListener('focusout', handleFocusOut);
    };
  }, [ref, isOpen, onDismiss, returnFocusRef]);
}
