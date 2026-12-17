import { createFeatureContext } from '@/utils/state';
import { createAvailabilityActions } from './availabilityActions';
import { availabilityReducer, initialAvailabilityState } from './availabilityReducer';

export const {
  Provider: AvailabilityProvider,
  useFeatureState: useAvailabilityState,
  useFeatureActions: useAvailabilityActions,
} = createFeatureContext({
  name: 'Availability',
  reducer: availabilityReducer,
  initialState: initialAvailabilityState,
  createActions: createAvailabilityActions,
});
