import { createFeatureContext } from '@/utils/state';
import { createProfileActions } from './profileActions';
import { initialProfileState, profileReducer } from './profileReducer';

export const {
  Provider: ProfileProvider,
  useFeatureState: useProfileState,
  useFeatureActions: useProfileActions,
} = createFeatureContext({
  name: 'Profile',
  reducer: profileReducer,
  initialState: initialProfileState,
  createActions: createProfileActions,
});
