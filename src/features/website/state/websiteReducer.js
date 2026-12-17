import { WEBSITE_CONFIG } from '@/config';
import { createInitialRequests, createRequestsReducer } from '@/utils/state';
import { WEBSITE_ACTIONS, WEBSITE_OPERATIONS } from './websiteActions';

export const initialWebsiteState = Object.freeze({
  color: WEBSITE_CONFIG.DEFAULT_COLOR,
  font: WEBSITE_CONFIG.DEFAULT_FONT,
  requests: createInitialRequests(WEBSITE_OPERATIONS),
});

const reduceRequests = createRequestsReducer(WEBSITE_OPERATIONS);

export function websiteReducer(state, action) {
  const requests = reduceRequests(state.requests, action);
  const next = requests === state.requests ? state : { ...state, requests };

  switch (action.type) {
    case WEBSITE_ACTIONS.COLOR_SELECTED:
      return { ...next, color: action.payload };

    case WEBSITE_ACTIONS.FONT_SELECTED:
      return { ...next, font: action.payload };

    default:
      return next;
  }
}
