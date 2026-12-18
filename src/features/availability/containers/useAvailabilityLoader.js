import { useEffect } from 'react';
import { selectSessionUser, useAuthState } from '@/features/auth';
import {
  selectIsLoaded,
  selectIsLoading,
  selectLoadErrorCode,
  useAvailabilityActions,
  useAvailabilityState,
} from '../state';

/**
 * Loads the creator's availability once per Provider; returns whether it is loaded. After a failure
 * it waits for the user's Retry instead of trying again on its own.
 */
export function useAvailabilityLoader() {
  const userId = useAuthState(selectSessionUser)?.id;
  const isLoaded = useAvailabilityState(selectIsLoaded);
  const isLoading = useAvailabilityState(selectIsLoading);
  const errorCode = useAvailabilityState(selectLoadErrorCode);
  const { load } = useAvailabilityActions();

  useEffect(() => {
    if (userId && !isLoaded && !isLoading && !errorCode) load({ userId });
  }, [userId, isLoaded, isLoading, errorCode, load]);

  return isLoaded;
}
