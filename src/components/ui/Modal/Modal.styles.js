export const MODAL_SIZES = Object.freeze({ SM: 'sm', MD: 'md' });

export const MODAL_SIZE_CLASSES = Object.freeze({
  /** 440px: crop dialog (3f), unsaved changes (C41, C42) */
  [MODAL_SIZES.SM]: 'max-w-card-sm',
  /** 560px: add unavailable days (C27) */
  [MODAL_SIZES.MD]: 'max-w-auth-card',
});

export const MODAL_BACKDROPS = Object.freeze({ LIGHT: 'light', DIM: 'dim' });

export const MODAL_BACKDROP_CLASSES = Object.freeze({
  /** Auth and onboarding dialogs, over the landing backdrop */
  [MODAL_BACKDROPS.LIGHT]: 'bg-overlay',
  /** Dialogs over the app shell (Bookings) */
  [MODAL_BACKDROPS.DIM]: 'bg-overlay-strong',
});
