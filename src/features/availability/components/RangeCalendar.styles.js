/** Where a day sits in the picked range. */
export const RANGE_POSITIONS = Object.freeze({
  NONE: 'none',
  START: 'start',
  MIDDLE: 'middle',
  END: 'end',
  SINGLE: 'single',
});

export const DAY_BASE_CLASSES =
  'flex h-10.5 w-full items-center justify-center text-sm transition-colors focus-visible:relative focus-visible:ring-2 focus-visible:ring-focus focus-visible:outline-none disabled:cursor-not-allowed disabled:text-on-disabled';

export const DAY_POSITION_CLASSES = Object.freeze({
  [RANGE_POSITIONS.NONE]: 'rounded-lg text-content-strong enabled:hover:bg-surface-sunken',
  [RANGE_POSITIONS.START]: 'rounded-l-lg bg-primary font-semibold text-on-primary',
  [RANGE_POSITIONS.MIDDLE]: 'bg-stroke font-semibold text-content-strong',
  [RANGE_POSITIONS.END]: 'rounded-r-lg bg-primary font-semibold text-on-primary',
  [RANGE_POSITIONS.SINGLE]: 'rounded-lg bg-primary font-semibold text-on-primary',
});
