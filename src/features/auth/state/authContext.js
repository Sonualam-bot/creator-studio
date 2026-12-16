import { createFeatureContext } from '@/utils/state';
import { createAuthActions } from './authActions';
import { authReducer, createAuthInitializer, initialAuthState } from './authReducer';
import { sessionStore } from './sessionStore';

export const {
  Provider: AuthProvider,
  useFeatureState: useAuthState,
  useFeatureActions: useAuthActions,
} = createFeatureContext({
  name: 'Auth',
  reducer: authReducer,
  initialState: initialAuthState,
  init: createAuthInitializer(sessionStore.load),
  createActions: createAuthActions,
});
