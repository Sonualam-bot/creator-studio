import { useState } from 'react';
import { BOOKINGS_CONFIG } from '@/config';
import { selectSessionUser, useAuthState } from '@/features/auth';
import { useTimeout } from '@/hooks';
import { useAvailabilityActions } from '../state';

/**
 * Saves the draft and shows the "saved" toast for a while (C40, C40b).
 * @returns {{ saveChanges: () => Promise<boolean>, isToastVisible: boolean }}
 */
export function useSaveWithToast() {
  const userId = useAuthState(selectSessionUser)?.id;
  const { save } = useAvailabilityActions();
  /** Bumped on each successful save, so a second save restarts the toast timer. */
  const [toast, setToast] = useState({ visible: false, id: 0 });
  useTimeout(
    () => setToast((current) => ({ ...current, visible: false })),
    BOOKINGS_CONFIG.TOAST_DURATION_MS,
    toast.visible,
    toast.id,
  );

  const saveChanges = async () => {
    const result = await save({ userId });
    if (result.ok) setToast((current) => ({ visible: true, id: current.id + 1 }));
    return result.ok;
  };

  return { saveChanges, isToastVisible: toast.visible };
}
