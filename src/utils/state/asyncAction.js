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
