import { websiteService } from '@/services/website';
import { createAsyncActionTypes, runAsyncAction } from '@/utils/state';

export const WEBSITE_ACTIONS = Object.freeze({
  COLOR_SELECTED: 'website/colorSelected',
  FONT_SELECTED: 'website/fontSelected',
});

/** Async operations tracked in state.requests, keyed by request name. */
export const WEBSITE_OPERATIONS = Object.freeze({
  saveTheme: createAsyncActionTypes('website/saveTheme'),
});

/**
 * Action functions for the website feature. Async ones resolve to { ok, data | error }.
 * @param {{ dispatch: Function, getState: Function }} api
 */
export function createWebsiteActions({ dispatch, getState }) {
  return {
    /** @param {string} color  one of SITE_COLORS */
    selectColor: (color) => dispatch({ type: WEBSITE_ACTIONS.COLOR_SELECTED, payload: color }),

    /** @param {string} font  one of SITE_FONTS */
    selectFont: (font) => dispatch({ type: WEBSITE_ACTIONS.FONT_SELECTED, payload: font }),

    /** Saves the colour and font currently selected. */
    saveTheme: ({ userId }) =>
      runAsyncAction({
        dispatch,
        types: WEBSITE_OPERATIONS.saveTheme,
        task: () => {
          const { color, font } = getState();
          return websiteService.saveTheme({ userId, color, font });
        },
      }),
  };
}
