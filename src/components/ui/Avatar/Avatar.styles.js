export const AVATAR_TONES = Object.freeze({
  /** Dark circle with white initials (sidebar, C0–C5) */
  INVERSE: 'inverse',
  /** Light circle with dark initials (call requests, C23) */
  SUBTLE: 'subtle',
  /** On the dark next-call card (C1) */
  RAISED: 'raised',
});

export const AVATAR_TONE_CLASSES = Object.freeze({
  [AVATAR_TONES.INVERSE]: 'bg-surface-inverse text-content-inverse',
  [AVATAR_TONES.SUBTLE]: 'bg-surface-subtle text-content-strong',
  [AVATAR_TONES.RAISED]: 'bg-surface-inverse-raised text-content-inverse',
});
