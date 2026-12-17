export const INPUT_BASE_CLASSES =
  'h-14 w-full rounded-lg border bg-surface px-4 text-body text-content transition-colors placeholder:text-content-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-focus/20 disabled:bg-surface-muted';

export const TEXT_FIELD_SIZES = Object.freeze({ MD: 'md', SM: 'sm' });

/** MD: auth steps (3a–3e). SM: smaller muted labels and tighter spacing (profile, 3f). */
export const TEXT_FIELD_SIZE_CLASSES = Object.freeze({
  [TEXT_FIELD_SIZES.MD]: Object.freeze({
    root: 'gap-3',
    label: 'text-body font-semibold text-content',
  }),
  [TEXT_FIELD_SIZES.SM]: Object.freeze({
    root: 'gap-1.5',
    label: 'text-caption font-medium text-content-muted',
  }),
});

export const INPUT_STATE_CLASSES = Object.freeze({
  default: 'border-stroke focus:border-content-subtle',
  invalid: 'border-danger focus:border-danger',
});
