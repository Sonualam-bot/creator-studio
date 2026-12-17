import { useEffect } from 'react';
import { useBlocker } from 'react-router';

/**
 * Holds in-app navigation while there are unsaved changes (C41), and asks the browser to
 * confirm reloads and tab closes. Returns the blocker: state 'blocked' means a dialog is due;
 * call proceed() or reset().
 * @param {boolean} hasUnsavedChanges
 */
export function useUnsavedChangesGuard(hasUnsavedChanges) {
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      hasUnsavedChanges && currentLocation.pathname !== nextLocation.pathname,
  );

  useEffect(() => {
    if (!hasUnsavedChanges) return undefined;
    const handleBeforeUnload = (event) => event.preventDefault();
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [hasUnsavedChanges]);

  return blocker;
}
