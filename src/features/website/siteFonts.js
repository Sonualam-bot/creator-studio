import { SITE_FONTS } from '@/config';

/**
 * Stylesheets for the site fonts the app doesn't already load (Geist is the app font). Each is
 * its own chunk, fetched only when website setup opens; the browser then downloads a font file
 * only for text that uses it.
 */
const FONT_STYLESHEETS = Object.freeze({
  [SITE_FONTS.FIGTREE]: () => import('@fontsource-variable/figtree'),
  [SITE_FONTS.DM_SANS]: () => import('@fontsource-variable/dm-sans'),
  [SITE_FONTS.URBANIST]: () => import('@fontsource-variable/urbanist'),
});

/**
 * Loads every site font stylesheet when 3g opens, because each font option shows an "Aa" sample in
 * its own font. Errors are ignored on purpose: text then falls back to Geist (see typography.css).
 */
export const loadSiteFonts = () =>
  Promise.all(Object.values(FONT_STYLESHEETS).map((load) => load())).catch(() => {});
