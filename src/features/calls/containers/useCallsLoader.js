import { useEffect } from 'react';
import { selectSessionUser, useAuthState } from '@/features/auth';
import {
  selectIsLoaded,
  selectIsLoading,
  selectLoadErrorCode,
  useCallsActions,
  useCallsState,
} from '../state';

/**
 * Loads the creator's calls once per Provider.
 * @returns {{ isLoaded: boolean, hasError: boolean, retry: () => void }}
 */
export function useCallsLoader() {
  const userId = useAuthState(selectSessionUser)?.id;
  const isLoaded = useCallsState(selectIsLoaded);
  const isLoading = useCallsState(selectIsLoading);
  const errorCode = useCallsState(selectLoadErrorCode);
  const { load } = useCallsActions();

  useEffect(() => {
    if (userId && !isLoaded && !isLoading && !errorCode) load({ userId });
  }, [userId, isLoaded, isLoading, errorCode, load]);

  return { isLoaded, hasError: Boolean(errorCode), retry: () => load({ userId }) };
}
