import { useId } from 'react';

/**
 * Labelled multi-line input with a hint and a character counter inside its bottom edge (C36).
 * @param {object} props
 * @param {string} props.label
 * @param {string} [props.labelNote]  e.g. "(optional)"
 * @param {string} [props.hint]
 * @param {string} props.value
 * @param {(value: string) => void} props.onChange
 * @param {number} props.maxLength
 * @param {(length: number, max: number) => string} props.formatCount  e.g. "0 / 300"
 * @param {string} [props.placeholder]
 */
export function TextAreaField({
  label,
  labelNote,
  hint,
  value,
  onChange,
  maxLength,
  formatCount,
  placeholder,
}) {
  const id = useId();
  const hintId = `${id}-hint`;
  const countId = `${id}-count`;
  return (
    <div className="flex flex-col">
      <label htmlFor={id} className="text-caption font-semibold text-content-strong">
        {label}
        {labelNote && <span className="ml-1.5 font-normal text-content-faint">{labelNote}</span>}
      </label>
      {hint && (
        <p id={hintId} className="mt-1.5 text-xs text-content-muted">
          {hint}
        </p>
      )}
      <div className="relative mt-2">
        <textarea
          id={id}
          value={value}
          maxLength={maxLength}
          placeholder={placeholder}
          aria-describedby={[hint && hintId, countId].filter(Boolean).join(' ')}
          onChange={(event) => onChange(event.target.value)}
          className="block h-23 w-full resize-none rounded-lg border border-stroke bg-surface px-4 pt-2.5 pb-6 text-sm text-content transition-colors placeholder:text-content-faint focus:border-content-strong focus:outline-none"
        />
        <span
          id={countId}
          className="pointer-events-none absolute right-4 bottom-2.5 text-2xs text-content-faint"
        >
          {formatCount(value.length, maxLength)}
        </span>
      </div>
    </div>
  );
}
