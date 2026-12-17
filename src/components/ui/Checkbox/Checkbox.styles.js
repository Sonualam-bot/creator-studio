export const CHECKBOX_BOX_BASE =
  'flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-focus peer-focus-visible:ring-offset-2';

/** Box look by state. Disabled boxes are the "same hours" days in C26b. */
export const CHECKBOX_BOX_CLASSES = Object.freeze({
  checked: 'border-primary bg-primary text-on-primary',
  unchecked: 'border-stroke-control bg-surface',
  disabled: 'border-stroke bg-surface-subtle text-content-faint',
});
