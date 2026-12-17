import { useId } from 'react';
import { ChevronDownIcon } from '@/components/icons';
import { cn } from '@/utils/cn';
import {
  SELECT_BASE_CLASSES,
  SELECT_CHEVRON_CLASSES,
  SELECT_VARIANT_CLASSES,
  SELECT_VARIANTS,
} from './Select.styles';

/**
 * Native select (keyboard and screen-reader support for free) with a custom chevron and an
 * optional leading icon. Option values may be numbers; `onChange` gets the option's own value.
 * @param {object} props
 * @param {string} props.label  accessible name; visible only when `labelVisible`
 * @param {string|number} props.value
 * @param {Array<{ value: string|number, label: string }>} props.options
 * @param {(value: string|number) => void} props.onChange
 * @param {'outline'|'filled'} [props.variant]
 * @param {import('react').ReactNode} [props.leadingIcon]
 * @param {string} [props.className]  the wrapper
 */
export function Select({
  label,
  value,
  options,
  onChange,
  variant = SELECT_VARIANTS.OUTLINE,
  leadingIcon,
  disabled,
  className,
}) {
  const id = useId();
  const handleChange = (event) => onChange(options[event.target.selectedIndex].value);

  return (
    <div className={cn('relative inline-flex items-center', className)}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      {leadingIcon && (
        <span className="pointer-events-none absolute left-3.5 text-content-muted">
          {leadingIcon}
        </span>
      )}
      <select
        id={id}
        value={String(value)}
        disabled={disabled}
        onChange={handleChange}
        className={cn(SELECT_BASE_CLASSES, SELECT_VARIANT_CLASSES[variant])}
      >
        {options.map((option) => (
          <option key={option.value} value={String(option.value)}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDownIcon
        className={cn(
          'pointer-events-none absolute text-content-muted',
          SELECT_CHEVRON_CLASSES[variant],
        )}
      />
    </div>
  );
}
