import { clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/**
 * tailwind-merge must know about custom theme tokens, otherwise it can't tell a custom font size
 * (`text-body`) from a text color (`text-on-primary`) and drops one of them.
 * Keep these lists in sync with src/styles/tokens/*.css.
 */
const CUSTOM_FONT_SIZES = ['body', 'title', 'caption', 'dialog-title', '2xs', 'hero', 'subheading'];

const CUSTOM_RADII = ['control'];

const twMerge = extendTailwindMerge({
  extend: { theme: { text: CUSTOM_FONT_SIZES, radius: CUSTOM_RADII } },
});

/**
 * Join conditional class names and resolve Tailwind conflicts (last one wins).
 * @param {...import('clsx').ClassValue} inputs
 * @returns {string}
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
