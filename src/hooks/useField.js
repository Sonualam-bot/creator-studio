import { useCallback, useState } from 'react';

/**
 * Value plus validation for one form field. The error is only surfaced after the field has been
 * touched (blurred) or the form was submitted, so users aren't shouted at while typing.
 *
 * @param {object} options
 * @param {string} [options.initialValue]
 * @param {(value: string) => string|null} [options.validate]  returns an error code or null
 */
export function useField({ initialValue = '', validate = () => null } = {}) {
  const [value, setValue] = useState(initialValue);
  const [isTouched, setIsTouched] = useState(false);

  const errorCode = validate(value);

  const onChange = useCallback((eventOrValue) => {
    setValue(eventOrValue?.target ? eventOrValue.target.value : eventOrValue);
  }, []);

  const onBlur = useCallback(() => setIsTouched(true), []);
  const touch = useCallback(() => setIsTouched(true), []);

  return {
    value,
    setValue,
    onChange,
    onBlur,
    touch,
    isTouched,
    isValid: errorCode === null,
    errorCode,
    visibleErrorCode: isTouched ? errorCode : null,
  };
}
