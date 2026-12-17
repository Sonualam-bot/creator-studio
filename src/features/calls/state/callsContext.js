import { createFeatureContext } from '@/utils/state';
import { createCallsActions } from './callsActions';
import { callsReducer, initialCallsState } from './callsReducer';

export const {
  Provider: CallsProvider,
  useFeatureState: useCallsState,
  useFeatureActions: useCallsActions,
} = createFeatureContext({
  name: 'Calls',
  reducer: callsReducer,
  initialState: initialCallsState,
  createActions: createCallsActions,
});
