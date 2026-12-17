import { createInitialRequests, createRequestsReducer } from '@/utils/state';
import { SHELL_OPERATIONS } from './shellActions';

export const initialShellState = Object.freeze({
  /** Sidebar badge counts by key, e.g. { brandRequests: 3 }. */
  navCounts: {},
  requests: createInitialRequests(SHELL_OPERATIONS),
});

const reduceRequests = createRequestsReducer(SHELL_OPERATIONS);

export function shellReducer(state, action) {
  const requests = reduceRequests(state.requests, action);
  const next = requests === state.requests ? state : { ...state, requests };
  if (action.type === SHELL_OPERATIONS.loadCounts.SUCCESS) {
    return { ...next, navCounts: action.payload };
  }
  return next;
}

export const selectNavCounts = (state) => state.navCounts;
