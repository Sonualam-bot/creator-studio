import { createFeatureContext } from '@/utils/state';
import { createShellActions } from './shellActions';
import { initialShellState, shellReducer } from './shellReducer';

export const {
  Provider: ShellProvider,
  useFeatureState: useShellState,
  useFeatureActions: useShellActions,
} = createFeatureContext({
  name: 'Shell',
  reducer: shellReducer,
  initialState: initialShellState,
  createActions: createShellActions,
});
