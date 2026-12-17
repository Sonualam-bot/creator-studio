import {
  composeValidators,
  getPasswordRuleFailures,
  validateCode,
  validateEmail,
  validatePassword,
  validateImageFile,
  validatePhone,
  validateRequired,
  validateUsername,
  VALIDATION_ERRORS,
} from '.';

describe('validators', () => {
  it('validates email addresses', () => {
    expect(validateEmail('aanya@example.com')).toBeNull();
    expect(validateEmail('aanya.kapoor')).toBe(VALIDATION_ERRORS.INVALID_EMAIL);
  });

  it('validates phone numbers by digit count', () => {
    expect(validatePhone('+91 98765 43210')).toBeNull();
    expect(validatePhone('12345')).toBe(VALIDATION_ERRORS.INVALID_PHONE);
  });

  it('reports each failing password rule', () => {
    expect(getPasswordRuleFailures('weak123')).toEqual(['minLength', 'symbol']);
    expect(validatePassword('Password@123')).toBeNull();
    expect(validatePassword('weak123')).toBe(VALIDATION_ERRORS.WEAK_PASSWORD);
  });

  it('respects configurable password rules', () => {
    const relaxed = {
      MIN_LENGTH: 4,
      REQUIRE_UPPERCASE: false,
      REQUIRE_NUMBER: false,
      REQUIRE_SYMBOL: false,
    };
    expect(validatePassword('abcd', relaxed)).toBeNull();
  });

  it('checks code completeness', () => {
    expect(validateCode('123456', 6)).toBeNull();
    expect(validateCode('123', 6)).toBe(VALIDATION_ERRORS.INCOMPLETE_CODE);
  });

  it('composes validators and returns the first error', () => {
    const validate = composeValidators(validateRequired, validateEmail);
    expect(validate('')).toBe(VALIDATION_ERRORS.REQUIRED);
    expect(validate('nope')).toBe(VALIDATION_ERRORS.INVALID_EMAIL);
    expect(validate('a@b.co')).toBeNull();
  });

  it('validates usernames', () => {
    expect(validateUsername('aanya')).toBeNull();
    expect(validateUsername('ab')).toBe(VALIDATION_ERRORS.USERNAME_TOO_SHORT);
    expect(validateUsername('Aanya!')).toBe(VALIDATION_ERRORS.INVALID_USERNAME);
  });

  it('validates image files by type and size', () => {
    const MB = 1024 * 1024;
    expect(validateImageFile({ type: 'image/png', size: MB })).toBeNull();
    expect(validateImageFile({ type: 'image/gif', size: MB })).toBe(
      VALIDATION_ERRORS.UNSUPPORTED_FILE_TYPE,
    );
    expect(validateImageFile({ type: 'image/jpeg', size: 6 * MB })).toBe(
      VALIDATION_ERRORS.FILE_TOO_LARGE,
    );
  });
});
