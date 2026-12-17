import { useEffect } from 'react';
import { selectSessionUser, useAuthState } from '@/features/auth';
import {
  selectIsLoaded,
  selectIsLoading,
  useAvailabilityActions,
  useAvailabilityState,
} from '../state';

/** Loads the creator's availability once per Provider; returns whether it is loaded. */
export function useAvailabilityLoader() {
  const userId = useAuthState(selectSessionUser)?.id;
  const isLoaded = useAvailabilityState(selectIsLoaded);
  const isLoading = useAvailabilityState(selectIsLoading);
  const { load } = useAvailabilityActions();

  useEffect(() => {
    if (userId && !isLoaded && !isLoading) load({ userId });
  }, [userId, isLoaded, isLoading, load]);

  return isLoaded;
}
