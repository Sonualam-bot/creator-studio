import { selectSessionUser, useAuthState } from '@/features/auth';
import { useCallsActions } from '../state';

/** Call changes for the signed-in creator. Each resolves to { ok, data | error }. */
export function useCallCommands() {
  const userId = useAuthState(selectSessionUser)?.id;
  const { accept, decline, undoDecline, cancel } = useCallsActions();
  return {
    accept: (callId) => accept({ userId, callId }),
    decline: (callId, answer) => decline({ userId, callId, ...answer }),
    undoDecline: (callId) => undoDecline({ userId, callId }),
    cancel: (callIds) => cancel({ userId, callIds }),
  };
}
