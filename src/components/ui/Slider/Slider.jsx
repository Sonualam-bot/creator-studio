import { cn } from '@/utils/cn';

/**
 * Labelled range input with optional icons at each end (zoom control in the crop dialog).
 * @param {object} props
 * @param {string} props.label                 accessible name
 * @param {number} props.value
 * @param {number} props.min
 * @param {number} props.max
 * @param {number} props.step
 * @param {(value: number) => void} props.onChange
 * @param {import('react').ReactNode} [props.startIcon]
 * @param {import('react').ReactNode} [props.endIcon]
 */
export function Slider({ label, value, min, max, step, onChange, startIcon, endIcon, className }) {
  return (
    <div className={cn('flex items-center gap-4 text-content-muted', className)}>
      {startIcon}
      <input
        type="range"
        aria-label={label}
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(event) => onChange(Number(event.target.value))}
        className="range-input w-full flex-1"
      />
      {endIcon}
    </div>
  );
}
