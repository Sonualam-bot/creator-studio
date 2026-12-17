export const BUTTON_VARIANTS = Object.freeze({
  PRIMARY: 'primary',
  SECONDARY: 'secondary',
  LINK: 'link',
  GHOST: 'ghost',
  /** Secondary with a full-strength border and medium label (Skip to Dashboard, 3g). */
  OUTLINE: 'outline',
  /** Brand-coloured primary, for a step that is complete and ready to continue (PRO-002). */
  BRAND: 'brand',
  /** Primary shown while disabled because an error blocks it (3f error frames). */
  BLOCKED: 'blocked',
});

export const BUTTON_SIZES = Object.freeze({ LG: 'lg', MD: 'md', SM: 'sm', INLINE: 'inline' });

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
  [BUTTON_VARIANTS.BRAND]:
    'rounded-lg bg-brand text-on-primary hover:bg-brand-hover disabled:bg-disabled disabled:text-on-disabled',
  [BUTTON_VARIANTS.BLOCKED]: 'rounded-lg bg-blocked text-on-primary',
});

export const BUTTON_SIZE_CLASSES = Object.freeze({
  /** 64px page-level actions (3g) */
  [BUTTON_SIZES.LG]: 'h-16 rounded-control px-5 text-base',
  [BUTTON_SIZES.MD]: 'h-12 px-5 text-body',
  [BUTTON_SIZES.SM]: 'h-10.5 px-4 text-body',
  [BUTTON_SIZES.INLINE]: 'text-body',
});
