import { SITE_COLORS, SITE_FONTS, WEBSITE_CONFIG } from '@/config';
import {
  initialWebsiteState,
  selectColor,
  selectFont,
  selectIsSaving,
  selectSaveErrorCode,
  WEBSITE_ACTIONS,
  WEBSITE_OPERATIONS,
  websiteReducer,
} from '../state';

const reduce = (...actions) => actions.reduce(websiteReducer, initialWebsiteState);
const { saveTheme } = WEBSITE_OPERATIONS;

describe('websiteReducer and selectors', () => {
  it('starts with the configured default colour and font', () => {
    expect(selectColor(initialWebsiteState)).toBe(WEBSITE_CONFIG.DEFAULT_COLOR);
    expect(selectFont(initialWebsiteState)).toBe(WEBSITE_CONFIG.DEFAULT_FONT);
  });

  it('records the picked colour and font', () => {
    const state = reduce(
      { type: WEBSITE_ACTIONS.COLOR_SELECTED, payload: SITE_COLORS.RED },
      { type: WEBSITE_ACTIONS.FONT_SELECTED, payload: SITE_FONTS.DM_SANS },
    );
    expect(selectColor(state)).toBe(SITE_COLORS.RED);
    expect(selectFont(state)).toBe(SITE_FONTS.DM_SANS);
  });

  it('tracks saving and its error', () => {
    const saving = reduce({ type: saveTheme.REQUEST });
    expect(selectIsSaving(saving)).toBe(true);

    const failed = websiteReducer(saving, {
      type: saveTheme.FAILURE,
      payload: { code: 'NETWORK_ERROR', message: 'offline' },
    });
    expect(selectIsSaving(failed)).toBe(false);
    expect(selectSaveErrorCode(failed)).toBe('NETWORK_ERROR');
  });
});
