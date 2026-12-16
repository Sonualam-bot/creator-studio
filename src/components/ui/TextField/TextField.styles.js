export const INPUT_BASE_CLASSES =
  'h-14 w-full rounded-lg border bg-surface px-4 text-body text-content transition-colors placeholder:text-content-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-focus/20 disabled:bg-surface-muted';

export const INPUT_STATE_CLASSES = Object.freeze({
  default: 'border-stroke focus:border-content-subtle',
  invalid: 'border-danger focus:border-danger',
});
