/**
 * Resolve after `ms` milliseconds.
 * @param {number} ms
 */
export const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
