export const SELECT_VARIANTS = Object.freeze({
  /** White with a border: timezone picker (C5 header) */
  OUTLINE: 'outline',
  /** Tinted, borderless: booking rule values (C5 right column) */
  FILLED: 'filled',
});

export const SELECT_BASE_CLASSES =
  'field-sizing-content appearance-none font-medium text-content-strong transition-colors focus-visible:ring-2 focus-visible:ring-focus focus-visible:outline-none disabled:cursor-not-allowed disabled:text-on-disabled';

export const SELECT_VARIANT_CLASSES = Object.freeze({
  [SELECT_VARIANTS.OUTLINE]:
    'h-9.5 rounded-lg border border-stroke bg-surface pr-8.5 pl-9 text-caption text-content hover:bg-surface-muted',
  [SELECT_VARIANTS.FILLED]:
    'h-7.5 rounded-md bg-surface-subtle pr-7 pl-2.5 text-caption hover:bg-surface-sunken',
});

/** Where the chevron sits, per variant. */
export const SELECT_CHEVRON_CLASSES = Object.freeze({
  [SELECT_VARIANTS.OUTLINE]: 'right-3.5 size-3.5',
  [SELECT_VARIANTS.FILLED]: 'right-2.5 size-3',
});
