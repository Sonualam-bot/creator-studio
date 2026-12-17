export const BUTTON_VARIANTS = Object.freeze({
  PRIMARY: 'primary',
  SECONDARY: 'secondary',
  LINK: 'link',
});

export const BUTTON_SIZES = Object.freeze({ MD: 'md', SM: 'sm', INLINE: 'inline' });

export const BUTTON_BASE_CLASSES =
  'inline-flex items-center justify-center gap-2 font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 disabled:cursor-not-allowed';

export const BUTTON_VARIANT_CLASSES = Object.freeze({
  [BUTTON_VARIANTS.PRIMARY]:
    'rounded-lg bg-primary text-on-primary hover:bg-primary-hover disabled:bg-disabled disabled:text-on-disabled',
  [BUTTON_VARIANTS.SECONDARY]:
    'rounded-md border border-stroke-subtle bg-surface-muted text-content hover:bg-surface-sunken disabled:text-on-disabled',
  [BUTTON_VARIANTS.LINK]:
    'rounded-sm text-content-strong hover:underline disabled:text-on-disabled disabled:no-underline',
});

export const BUTTON_SIZE_CLASSES = Object.freeze({
  [BUTTON_SIZES.MD]: 'h-12 px-5 text-body',
  [BUTTON_SIZES.SM]: 'h-10.5 px-4 text-body',
  [BUTTON_SIZES.INLINE]: 'text-body',
});
