export const STATUS_CHIP_TONES = Object.freeze({
  /** Respond in 22h (C1) */
  CAUTION: 'caution',
  /** Join window open: Starts in 8 min (C48) */
  READY: 'ready',
  /** Live (C50) */
  LIVE: 'live',
  /** Labels such as First-time booking (C23) */
  NEUTRAL: 'neutral',
});

export const STATUS_CHIP_TONE_CLASSES = Object.freeze({
  [STATUS_CHIP_TONES.CAUTION]: 'bg-caution-surface text-caution',
  [STATUS_CHIP_TONES.READY]: 'bg-ready-surface text-ready',
  [STATUS_CHIP_TONES.LIVE]: 'bg-urgent-surface text-on-urgent-surface',
  [STATUS_CHIP_TONES.NEUTRAL]: 'bg-surface-subtle text-content',
});

export const STATUS_CHIP_SIZES = Object.freeze({
  /** 22px: respond-in, labels (C1, C23) */
  SM: 'sm',
  /** 24px: Live (C50) */
  MD: 'md',
  /** 30px: Starts in 8 min (C48) */
  LG: 'lg',
});

export const STATUS_CHIP_SIZE_CLASSES = Object.freeze({
  [STATUS_CHIP_SIZES.SM]: 'h-5.5 px-2.5 text-2xs',
  [STATUS_CHIP_SIZES.MD]: 'h-6 px-2.5 text-xs',
  [STATUS_CHIP_SIZES.LG]: 'h-7.5 px-3 text-xs',
});
