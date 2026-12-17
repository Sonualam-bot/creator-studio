import { useEffect } from 'react';
import { useAvailabilityActions } from '../state';
import { useUnsavedChangesGuard } from './useUnsavedChangesGuard';

/** React Router blocker state while a navigation is held. */
const BLOCKED = 'blocked';

/**
 * C41: hold navigation away from the page while there are unsaved changes, and resolve it
 * from the dialog. Stays armed during a save; navigation proceeds only after a successful one.
 * @param {{ isDirty: boolean, saveChanges: () => Promise<boolean> }} params
 */
export function useLeaveGuard({ isDirty, saveChanges }) {
  const { discardChanges } = useAvailabilityActions();
  const blocker = useUnsavedChangesGuard(isDirty);
  const isBlocked = blocker.state === BLOCKED;

  // A navigation held during a save goes through once the save leaves nothing unsaved.
  useEffect(() => {
    if (isBlocked && !isDirty) blocker.proceed();
  }, [isBlocked, isDirty, blocker]);

  return {
    isOpen: isBlocked,
    onDiscard: () => {
      discardChanges();
      blocker.proceed();
    },
    onSave: async () => {
      if (await saveChanges()) blocker.proceed();
    },
    onStay: () => blocker.reset(),
  };
}
