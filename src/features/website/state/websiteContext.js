import { createFeatureContext } from '@/utils/state';
import { createWebsiteActions } from './websiteActions';
import { initialWebsiteState, websiteReducer } from './websiteReducer';

export const {
  Provider: WebsiteProvider,
  useFeatureState: useWebsiteState,
  useFeatureActions: useWebsiteActions,
} = createFeatureContext({
  name: 'Website',
  reducer: websiteReducer,
  initialState: initialWebsiteState,
  createActions: createWebsiteActions,
});
