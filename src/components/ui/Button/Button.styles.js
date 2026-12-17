export const BUTTON_VARIANTS = Object.freeze({
  PRIMARY: 'primary',
  SECONDARY: 'secondary',
  LINK: 'link',
  GHOST: 'ghost',
  /** Secondary with a full-strength border and medium label (Skip to Dashboard, 3g). */
  OUTLINE: 'outline',
  /** White with a border: secondary action in Bookings dialogs (Discard, Cancel, C27/C41). */
  PLAIN: 'plain',
  /** Brand-coloured primary, for a step that is complete and ready to continue (PRO-002). */
  BRAND: 'brand',
  /** Primary shown while disabled because an error blocks it (3f error frames). */
  BLOCKED: 'blocked',
  /** Destructive or urgent primary: Decline request (C36), Join now (C50). */
  DANGER: 'danger',
  /** Destructive secondary: Decline in the details panel (C23). */
  DANGER_OUTLINE: 'dangerOutline',
  /** Light button on a dark card: Join call (C48). */
  INVERSE: 'inverse',
});

export const BUTTON_SIZES = Object.freeze({
  LG: 'lg',
  MD: 'md',
  SM: 'sm',
  DIALOG: 'dialog',
  XS: 'xs',
  INLINE: 'inline',
});

export const BUTTON_BASE_CLASSES =
  'inline-flex items-center justify-center gap-2 font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 disabled:cursor-not-allowed';

export const BUTTON_VARIANT_CLASSES = Object.freeze({
  [BUTTON_VARIANTS.PRIMARY]:
    'rounded-lg bg-primary text-on-primary hover:bg-primary-hover disabled:bg-disabled disabled:text-on-disabled',
  [BUTTON_VARIANTS.SECONDARY]:
    'rounded-md border border-stroke-subtle bg-surface-muted text-content hover:bg-surface-sunken disabled:text-on-disabled',
  [BUTTON_VARIANTS.LINK]:
    'rounded-sm text-content-strong hover:underline disabled:text-on-disabled disabled:no-underline',
  [BUTTON_VARIANTS.GHOST]:
    'rounded-lg font-medium text-content-muted hover:bg-surface-sunken hover:text-content disabled:text-on-disabled',
  [BUTTON_VARIANTS.OUTLINE]:
    'rounded-lg border border-stroke bg-surface-muted font-medium text-content hover:bg-surface-sunken disabled:text-on-disabled',
  [BUTTON_VARIANTS.PLAIN]:
    'rounded-lg border border-stroke bg-surface text-content-strong hover:bg-surface-muted disabled:text-on-disabled',
  [BUTTON_VARIANTS.BRAND]:
    'rounded-lg bg-brand text-on-primary hover:bg-brand-hover disabled:bg-disabled disabled:text-on-disabled',
  [BUTTON_VARIANTS.BLOCKED]: 'rounded-lg bg-blocked text-on-primary',
  [BUTTON_VARIANTS.DANGER]:
    'rounded-lg bg-urgent text-on-primary hover:bg-urgent-hover disabled:bg-disabled disabled:text-on-disabled',
  [BUTTON_VARIANTS.DANGER_OUTLINE]:
    'rounded-lg border border-urgent bg-surface text-urgent hover:bg-urgent-surface disabled:border-stroke disabled:text-on-disabled',
  [BUTTON_VARIANTS.INVERSE]:
    'rounded-lg bg-surface text-content-strong hover:bg-surface-sunken disabled:text-on-disabled',
});

export const BUTTON_SIZE_CLASSES = Object.freeze({
  /** 64px page-level actions (3g) */
  [BUTTON_SIZES.LG]: 'h-16 rounded-control px-5 text-base',
  [BUTTON_SIZES.MD]: 'h-12 px-5 text-body',
  [BUTTON_SIZES.SM]: 'h-10.5 px-4 text-body',
  /** 40px dialog actions (C27, C41, C42) */
  [BUTTON_SIZES.DIALOG]: 'h-10 px-4.5 text-sm',
  /** 33px compact actions (C0 step button, C26 popover) */
  [BUTTON_SIZES.XS]: 'h-8.25 gap-1.5 px-3.5 text-caption',
  [BUTTON_SIZES.INLINE]: 'text-body',
});
