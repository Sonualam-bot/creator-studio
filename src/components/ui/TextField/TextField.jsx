import { useId } from 'react';
import { FIELD_MESSAGE_TONES, FieldMessage } from '@/components/ui/FieldMessage';
import { cn } from '@/utils/cn';
import {
  INPUT_BASE_CLASSES,
  INPUT_STATE_CLASSES,
  TEXT_FIELD_SIZE_CLASSES,
  TEXT_FIELD_SIZES,
} from './TextField.styles';

/**
 * Labelled input with optional label action, trailing adornment, hint and error.
 * @param {object} props
 * @param {string} props.label
 * @param {'md'|'sm'} [props.size]
 * @param {boolean} [props.hideLabel]           keep the label for screen readers only
 * @param {import('react').ReactNode} [props.labelAction]  e.g. "Use Mobile Number" toggle
 * @param {import('react').ReactNode} [props.endAdornment] e.g. password visibility button
 * @param {string} [props.hint]
 * @param {string} [props.error]
 * @param {import('react').ReactNode} [props.children]  extra content under the message, e.g. suggestions
 * @param {string} [props.labelClassName]
 * @param {import('react').Ref<HTMLInputElement>} [props.ref]
 */
export function TextField({
  id,
  label,
  size = TEXT_FIELD_SIZES.MD,
  hideLabel = false,
  labelAction,
  endAdornment,
  hint,
  error,
  className,
  labelClassName,
  inputClassName,
  ref,
  children,
  ...inputProps
}) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;
  const message = error || hint;
  const sizeClasses = TEXT_FIELD_SIZE_CLASSES[size];

  return (
    <div className={cn('flex flex-col', sizeClasses.root, className)}>
      <div
        className={cn('flex items-center justify-between', hideLabel && !labelAction && 'sr-only')}
      >
        <label
          htmlFor={inputId}
          className={cn(sizeClasses.label, hideLabel && 'sr-only', labelClassName)}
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
      {children}
    </div>
  );
}
