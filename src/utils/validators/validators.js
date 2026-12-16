import { VALIDATION_CONFIG } from '@/config';

/** Validation failure codes. Features map them to copy. */
export const VALIDATION_ERRORS = Object.freeze({
  REQUIRED: 'REQUIRED',
  INVALID_EMAIL: 'INVALID_EMAIL',
  INVALID_PHONE: 'INVALID_PHONE',
  WEAK_PASSWORD: 'WEAK_PASSWORD',
  INCOMPLETE_CODE: 'INCOMPLETE_CODE',
});

const UPPERCASE = /[A-Z]/;
const LETTER = /[a-zA-Z]/;
const NUMBER = /\d/;
const SYMBOL = /[^a-zA-Z0-9]/;
const NON_DIGIT = /\D/g;

/** Each validator returns an error code, or null when valid. */
export const validateRequired = (value) =>
  String(value ?? '').trim() ? null : VALIDATION_ERRORS.REQUIRED;

export const validateEmail = (value, { pattern = VALIDATION_CONFIG.EMAIL.PATTERN } = {}) =>
  pattern.test(String(value).trim()) ? null : VALIDATION_ERRORS.INVALID_EMAIL;

export const validatePhone = (
  value,
  {
    minDigits = VALIDATION_CONFIG.PHONE.MIN_DIGITS,
    maxDigits = VALIDATION_CONFIG.PHONE.MAX_DIGITS,
  } = {},
) => {
  const digitCount = String(value).replace(NON_DIGIT, '').length;
  return digitCount >= minDigits && digitCount <= maxDigits
    ? null
    : VALIDATION_ERRORS.INVALID_PHONE;
};

/**
 * Lists which password rules fail, so the UI can show one message or a checklist.
 * @returns {string[]} failing rule ids: minLength, letter, uppercase, number, symbol
 */
export function getPasswordRuleFailures(value, rules = VALIDATION_CONFIG.PASSWORD) {
  const password = String(value);
  const checks = [
    ['minLength', password.length >= rules.MIN_LENGTH],
    ['letter', LETTER.test(password)],
    ['uppercase', !rules.REQUIRE_UPPERCASE || UPPERCASE.test(password)],
    ['number', !rules.REQUIRE_NUMBER || NUMBER.test(password)],
    ['symbol', !rules.REQUIRE_SYMBOL || SYMBOL.test(password)],
  ];
  return checks.filter(([, passed]) => !passed).map(([rule]) => rule);
}

export const validatePassword = (value, rules) =>
  getPasswordRuleFailures(value, rules).length ? VALIDATION_ERRORS.WEAK_PASSWORD : null;

export const validateCode = (value, length) =>
  String(value).length === length ? null : VALIDATION_ERRORS.INCOMPLETE_CODE;

/**
 * Run validators in order and return the first error.
 * @param {...(value: any) => string|null} validators
 */
export const composeValidators =
  (...validators) =>
  (value) =>
    validators.reduce((error, validate) => error ?? validate(value), null);
