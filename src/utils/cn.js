import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Join conditional class names and resolve Tailwind conflicts (last one wins).
 * @param {...import('clsx').ClassValue} inputs
 * @returns {string}
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
