import { REQUEST_STATUS } from '@/utils/constants';
import { toErrorPayload } from '@/utils/errors';

/**
 * Create REQUEST / SUCCESS / FAILURE action types for one async operation.
 * @param {string} base e.g. 'auth/signIn'
 */
export const createAsyncActionTypes = (base) =>
  Object.freeze({
    REQUEST: `${base}/request`,
    SUCCESS: `${base}/success`,
    FAILURE: `${base}/failure`,
  });

/** Initial slice of state for one tracked request. */
export const createRequestState = () => ({ status: REQUEST_STATUS.IDLE, error: null });

/**
 * Reducer helpers so every feature updates request state the same way.
 */
export const requestState = Object.freeze({
  loading: () => ({ status: REQUEST_STATUS.LOADING, error: null }),
  succeeded: () => ({ status: REQUEST_STATUS.SUCCEEDED, error: null }),
  failed: (error) => ({ status: REQUEST_STATUS.FAILED, error }),
});

/**
 * Run a service call and dispatch the request lifecycle around it.
 * Resolves to { ok, data | error } so containers can react (e.g. navigate) without try/catch.
 *
 * @param {object} params
 * @param {Function} params.dispatch
 * @param {{REQUEST: string, SUCCESS: string, FAILURE: string}} params.types
 * @param {() => Promise<any>} params.task
 * @param {unknown} [params.meta] echoed on every dispatched action
 */
export async function runAsyncAction({ dispatch, types, task, meta }) {
  dispatch({ type: types.REQUEST, meta });
  try {
    const data = await task();
    dispatch({ type: types.SUCCESS, payload: data, meta });
    return { ok: true, data };
  } catch (error) {
    const payload = toErrorPayload(error);
    dispatch({ type: types.FAILURE, payload, meta });
    return { ok: false, error: payload };
  }
}

const PHASE_BY_SUFFIX = Object.freeze({
  request: requestState.loading,
  success: requestState.succeeded,
  failure: (action) => requestState.failed(action.payload),
});

/**
 * Build a reducer for the `requests` part of a feature's state from its async operations, so
 * every feature tracks loading/success/failure the same way.
 *
 * @param {Record<string, {REQUEST: string, SUCCESS: string, FAILURE: string}>} operations
 *        e.g. { signIn: createAsyncActionTypes('auth/signIn') }
 * @returns {(requests: Record<string, object>, action: object) => Record<string, object>}
 */
export function createRequestsReducer(operations) {
  const lookup = new Map();
  Object.entries(operations).forEach(([key, types]) => {
    lookup.set(types.REQUEST, [key, PHASE_BY_SUFFIX.request]);
    lookup.set(types.SUCCESS, [key, PHASE_BY_SUFFIX.success]);
    lookup.set(types.FAILURE, [key, PHASE_BY_SUFFIX.failure]);
  });

  return (requests, action) => {
    const match = lookup.get(action.type);
    if (!match) return requests;
    const [key, toRequestState] = match;
    return { ...requests, [key]: toRequestState(action) };
  };
}

/** Shared request selectors, so every feature reads loading and error state the same way. */
export const isRequestLoading = (requests, operation) =>
  requests[operation].status === REQUEST_STATUS.LOADING;

export const getRequestErrorCode = (requests, operation) => requests[operation].error?.code ?? null;

export const getRequestError = (requests, operation) => requests[operation].error;

/** Initial `requests` state with one idle entry per operation. */
export const createInitialRequests = (operations) =>
  Object.fromEntries(Object.keys(operations).map((key) => [key, createRequestState()]));
