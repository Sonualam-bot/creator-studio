import { useId } from 'react';
import { FIELD_MESSAGE_TONES, FieldMessage } from '@/components/ui/FieldMessage';
import { cn } from '@/utils/cn';
import { INPUT_BASE_CLASSES, INPUT_STATE_CLASSES } from './TextField.styles';

/**
 * Labelled input with optional label action, trailing adornment, hint and error.
 * @param {object} props
 * @param {string} props.label
 * @param {boolean} [props.hideLabel]           keep the label for screen readers only
 * @param {import('react').ReactNode} [props.labelAction]  e.g. "Use Mobile Number" toggle
 * @param {import('react').ReactNode} [props.endAdornment] e.g. password visibility button
 * @param {string} [props.hint]
 * @param {string} [props.error]
 * @param {import('react').Ref<HTMLInputElement>} [props.ref]
 */
export function TextField({
  id,
  label,
  hideLabel = false,
  labelAction,
  endAdornment,
  hint,
  error,
  className,
  inputClassName,
  ref,
  ...inputProps
}) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;
  const message = error || hint;

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      <div
        className={cn('flex items-center justify-between', hideLabel && !labelAction && 'sr-only')}
      >
        <label
          htmlFor={inputId}
          className={cn('text-body font-semibold text-content', hideLabel && 'sr-only')}
        >
          {label}
        </label>
        {labelAction}
      </div>
      <div className="relative">
        <input
          ref={ref}
          id={inputId}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={message ? messageId : undefined}
          className={cn(
            INPUT_BASE_CLASSES,
            error ? INPUT_STATE_CLASSES.invalid : INPUT_STATE_CLASSES.default,
            endAdornment && 'pr-12',
            inputClassName,
          )}
          {...inputProps}
        />
        {endAdornment && (
          <div className="absolute inset-y-0 right-2 flex items-center">{endAdornment}</div>
        )}
      </div>
      <FieldMessage
        id={messageId}
        tone={error ? FIELD_MESSAGE_TONES.ERROR : FIELD_MESSAGE_TONES.HINT}
      >
        {message}
      </FieldMessage>
    </div>
  );
}
