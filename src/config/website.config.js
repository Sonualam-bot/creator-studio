/**
 * Website setup (frame 3g). Option ids are also the values of the `data-site-color` and
 * `data-site-font` attributes that src/styles/tokens/colors.css and typography.css style; keep
 * them in step.
 */
export const SITE_COLORS = Object.freeze({
  PURPLE: 'purple',
  CHARCOAL: 'charcoal',
  ORANGE: 'orange',
  RED: 'red',
});

export const SITE_FONTS = Object.freeze({
  GEIST: 'geist',
  FIGTREE: 'figtree',
  DM_SANS: 'dm-sans',
  URBANIST: 'urbanist',
});

/** Image-tile layouts for posts in the preview. */
export const MEDIA_LAYOUTS = Object.freeze({
  /** One large tile and four small ones; the last small tile shows how many more there are. */
  MOSAIC_FIVE: 'mosaic-five',
  /** One large tile and two stacked small ones. */
  MOSAIC_THREE: 'mosaic-three',
});

export const WEBSITE_CONFIG = Object.freeze({
  COLOR_OPTIONS: Object.freeze([
    Object.freeze({ id: SITE_COLORS.PURPLE, label: 'Purple' }),
    Object.freeze({ id: SITE_COLORS.CHARCOAL, label: 'Charcoal' }),
    Object.freeze({ id: SITE_COLORS.ORANGE, label: 'Orange' }),
    Object.freeze({ id: SITE_COLORS.RED, label: 'Red' }),
  ]),
  FONT_OPTIONS: Object.freeze([
    Object.freeze({ id: SITE_FONTS.GEIST, label: 'Geist' }),
    Object.freeze({ id: SITE_FONTS.FIGTREE, label: 'Figtree' }),
    Object.freeze({ id: SITE_FONTS.DM_SANS, label: 'DM Sans' }),
    Object.freeze({ id: SITE_FONTS.URBANIST, label: 'Urbanist' }),
  ]),
  DEFAULT_COLOR: SITE_COLORS.PURPLE,
  DEFAULT_FONT: SITE_FONTS.GEIST,
  /**
   * The preview lays the site out at this width, then shrinks it to fit the browser frame, so it
   * keeps the design's proportions in any window. 1580px is the design's 790px viewport at 50%.
   */
  PREVIEW_SITE_WIDTH_PX: 1580,
  /** Scale used before the frame has been measured (the design's 1440px layout). */
  PREVIEW_DEFAULT_SCALE: 0.5,
  /** Small tiles beside the large one, per media layout. */
  MEDIA_SMALL_TILES: Object.freeze({
    [MEDIA_LAYOUTS.MOSAIC_FIVE]: 4,
    [MEDIA_LAYOUTS.MOSAIC_THREE]: 2,
  }),
});
