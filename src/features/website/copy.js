import { PROFILE_CONFIG } from '@/config';
import { UI_COPY } from '@/utils/constants';

/** All user-facing text for website setup (frame 3g). */
export const WEBSITE_COPY = Object.freeze({
  TITLE: 'Here’s your website',
  SUBTITLE: 'Preview and customize the look — you can always change this later.',
  PREVIEW_LABEL: 'Preview of your website',
  SITE_URL: (username) => `${PROFILE_CONFIG.PUBLIC_URL_BASE}/${username}`,

  CUSTOMIZE_TITLE: 'Make it yours',
  CUSTOMIZE_DESCRIPTION: 'Pick a look for your site. You can change this anytime.',
  COLOR_LABEL: 'Color',
  FONT_LABEL: 'Font',
  FONT_SAMPLE: 'Aa',

  BENEFITS: Object.freeze({
    EXCLUSIVE: 'Post exclusive content for your subscribers',
    MEMBERSHIPS: 'Sell memberships & one-off unlocks',
    BIO_LINK: 'Replace every other bio link with this one',
  }),

  COMPLETE: 'Complete Building the Website',
  SKIP: 'Skip to Dashboard',
  SAVE_ERROR: UI_COPY.GENERIC_ERROR,
});
