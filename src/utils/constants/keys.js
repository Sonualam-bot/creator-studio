/** KeyboardEvent.key values used by keyboard-operable widgets. */
export const KEYS = Object.freeze({
  ENTER: 'Enter',
  BACKSPACE: 'Backspace',
  SPACE: ' ',
  ESCAPE: 'Escape',
  TAB: 'Tab',
  HOME: 'Home',
  END: 'End',
  ARROW_UP: 'ArrowUp',
  ARROW_DOWN: 'ArrowDown',
  ARROW_LEFT: 'ArrowLeft',
  ARROW_RIGHT: 'ArrowRight',
});

/** Keys that activate a focused control. */
export const ACTIVATION_KEYS = Object.freeze([KEYS.ENTER, KEYS.SPACE]);
