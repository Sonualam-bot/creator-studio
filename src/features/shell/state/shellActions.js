import { inboxService } from '@/services/inbox';
import { createAsyncActionTypes, runAsyncAction } from '@/utils/state';

export const SHELL_OPERATIONS = Object.freeze({
  loadCounts: createAsyncActionTypes('shell/loadCounts'),
});

/** @param {{ dispatch: Function }} api */
export function createShellActions({ dispatch }) {
  return {
    loadCounts: () =>
      runAsyncAction({
        dispatch,
        types: SHELL_OPERATIONS.loadCounts,
        task: () => inboxService.getCounts(),
      }),
  };
}
