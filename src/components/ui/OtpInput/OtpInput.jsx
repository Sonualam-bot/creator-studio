import { useRef } from 'react';
import { cn } from '@/utils/cn';
import { UI_COPY } from '@/utils/constants';
import { OTP_CELL_BASE_CLASSES, OTP_CELL_STATE_CLASSES } from './OtpInput.styles';

const DIGIT_PATTERN = /\D/g;
const KEYS = Object.freeze({ BACKSPACE: 'Backspace', LEFT: 'ArrowLeft', RIGHT: 'ArrowRight' });

/**
 * One-time-code input rendered as separate cells. Controlled: `value` is the full code string.
 * Supports typing, paste of the whole code, backspace to previous cell and arrow navigation.
 *
 * @param {object} props
 * @param {number} props.length              number of digits (from config)
 * @param {string} props.value
 * @param {(code: string) => void} props.onChange
 * @param {boolean} [props.invalid]
 * @param {string} [props.describedBy]       id of the error/hint message
 * @param {string} [props.label]             accessible group label
 * @param {boolean} [props.autoFocus]
 */
export function OtpInput({
  length,
  value,
  onChange,
  invalid = false,
  describedBy,
  label,
  autoFocus = false,
  className,
}) {
  const cellRefs = useRef([]);
  const digits = Array.from({ length }, (_, index) => value[index] ?? '');

  const focusCell = (index) => {
    const target = cellRefs.current[Math.max(0, Math.min(index, length - 1))];
    target?.focus();
    target?.select();
  };

  const writeDigits = (startIndex, incoming) => {
    const next = [...digits];
    incoming.split('').forEach((digit, offset) => {
      if (startIndex + offset < length) next[startIndex + offset] = digit;
    });
    onChange(next.join(''));
    focusCell(startIndex + incoming.length);
  };

  const handleChange = (index, event) => {
    const incoming = event.target.value.replace(DIGIT_PATTERN, '');
    if (!incoming) return;
    // A cell that already holds a digit receives "old+new": keep only the newly typed part.
    writeDigits(index, incoming.length > 1 && digits[index] ? incoming.slice(1) : incoming);
  };

  const handleKeyDown = (index, event) => {
    if (event.key === KEYS.BACKSPACE) {
      event.preventDefault();
      const next = [...digits];
      const clearIndex = digits[index] ? index : index - 1;
      if (clearIndex < 0) return;
      next[clearIndex] = '';
      onChange(next.join(''));
      focusCell(clearIndex);
    } else if (event.key === KEYS.LEFT) {
      focusCell(index - 1);
    } else if (event.key === KEYS.RIGHT) {
      focusCell(index + 1);
    }
  };

  const handlePaste = (index, event) => {
    event.preventDefault();
    const pasted = event.clipboardData.getData('text').replace(DIGIT_PATTERN, '');
    if (pasted) writeDigits(index, pasted.slice(0, length - index));
  };

  return (
    <div
      role="group"
      aria-label={label}
      aria-describedby={describedBy}
      className={cn('flex justify-between gap-2', className)}
    >
      {digits.map((digit, index) => (
        <input
          // Cells are positional and never reorder, so the index is a stable key.
          key={index}
          ref={(element) => {
            cellRefs.current[index] = element;
          }}
          value={digit}
          inputMode="numeric"
          autoComplete={index === 0 ? 'one-time-code' : 'off'}
          autoFocus={autoFocus && index === 0}
          aria-label={UI_COPY.OTP_DIGIT_LABEL(index + 1, length)}
          aria-invalid={invalid || undefined}
          className={cn(
            OTP_CELL_BASE_CLASSES,
            invalid ? OTP_CELL_STATE_CLASSES.invalid : OTP_CELL_STATE_CLASSES.default,
          )}
          onChange={(event) => handleChange(index, event)}
          onKeyDown={(event) => handleKeyDown(index, event)}
          onPaste={(event) => handlePaste(index, event)}
          onFocus={(event) => event.target.select()}
        />
      ))}
    </div>
  );
}
