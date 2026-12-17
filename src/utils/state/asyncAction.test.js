import { REQUEST_STATUS } from '@/utils/constants';
import { ApiError } from '@/utils/errors';
import {
  createAsyncActionTypes,
  createInitialRequests,
  createRequestsReducer,
  requestState,
  runAsyncAction,
} from './asyncAction';

const TYPES = createAsyncActionTypes('test/load');

describe('runAsyncAction', () => {
  it('dispatches request then success and returns data', async () => {
    const dispatch = vi.fn();
    const result = await runAsyncAction({ dispatch, types: TYPES, task: async () => 'data' });

    expect(dispatch.mock.calls.map(([action]) => action.type)).toEqual([
      TYPES.REQUEST,
      TYPES.SUCCESS,
    ]);
    expect(result).toEqual({ ok: true, data: 'data' });
  });

  it('dispatches failure with a normalised error payload', async () => {
    const dispatch = vi.fn();
    const task = async () => {
      throw new ApiError({ code: 'BAD', message: 'Bad thing', details: { hint: 'x' } });
    };
    const result = await runAsyncAction({ dispatch, types: TYPES, task });
    const payload = { code: 'BAD', message: 'Bad thing', details: { hint: 'x' } };

    expect(dispatch).toHaveBeenLastCalledWith({ type: TYPES.FAILURE, payload, meta: undefined });
    expect(result).toEqual({ ok: false, error: payload });
  });
});

describe('requestState', () => {
  it('builds each lifecycle shape', () => {
    expect(requestState.loading()).toEqual({ status: REQUEST_STATUS.LOADING, error: null });
    expect(requestState.failed('e')).toEqual({ status: REQUEST_STATUS.FAILED, error: 'e' });
  });
});

describe('createRequestsReducer', () => {
  const operations = { load: TYPES };
  const reduce = createRequestsReducer(operations);
  const initial = createInitialRequests(operations);

  it('tracks the lifecycle of each operation', () => {
    const loading = reduce(initial, { type: TYPES.REQUEST });
    expect(loading.load.status).toBe(REQUEST_STATUS.LOADING);
    const failed = reduce(loading, { type: TYPES.FAILURE, payload: { code: 'X' } });
    expect(failed.load).toEqual({ status: REQUEST_STATUS.FAILED, error: { code: 'X' } });
  });

  it('returns the same object for unrelated actions', () => {
    expect(reduce(initial, { type: 'other' })).toBe(initial);
  });
});
