import { useState } from 'react';
import { BOOKINGS_CONFIG, CALLS_CONFIG } from '@/config';
import { useTimeout } from '@/hooks';

const HIDDEN = Object.freeze({ message: '', action: null, isError: false, id: 0 });

/**
 * One toast at a time for call changes. A toast with an action (Undo) stays longer.
 * @returns {{ toast: { message: string, action: object|null, isError: boolean },
 *            show: Function, showError: Function, hide: Function }}
 */
export function useCallsToast() {
  const [toast, setToast] = useState(HIDDEN);
  const hide = () => setToast((current) => ({ ...HIDDEN, id: current.id }));
  useTimeout(
    hide,
    toast.action ? CALLS_CONFIG.UNDO_TOAST_MS : BOOKINGS_CONFIG.TOAST_DURATION_MS,
    Boolean(toast.message),
    toast.id,
  );

  /** @param {string} message @param {{ label: string, onClick: () => void }} [action] */
  const show = (message, action = null) =>
    setToast((current) => ({ message, action, isError: false, id: current.id + 1 }));
  /** @param {string} message */
  const showError = (message) =>
    setToast((current) => ({ message, action: null, isError: true, id: current.id + 1 }));

  return { toast, show, showError, hide };
}
