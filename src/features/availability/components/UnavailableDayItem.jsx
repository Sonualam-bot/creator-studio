import { XIcon } from '@/components/icons';
import { FOCUS_RING_CLASSES } from '@/components/ui';
import { cn } from '@/utils/cn';

/**
 * One range of unavailable days (C5 right column).
 * @param {object} props
 * @param {string} props.month  e.g. "OCT"
 * @param {string} props.days   e.g. "15–18"
 * @param {string} props.title  the creator's note
 * @param {string} props.detail e.g. "Unavailable all day"
 * @param {string} props.removeLabel
 * @param {() => void} props.onRemove
 */
export function UnavailableDayItem({ month, days, title, detail, removeLabel, onRemove }) {
  return (
    <li className="flex h-13.5 items-center gap-2.25 rounded-lg bg-surface-subtle pr-2.5 pl-3.25">
      <p className="flex flex-col items-center leading-none">
        <span className="text-2xs text-content-subtle uppercase">{month}</span>
        <span className="mt-1 text-body font-semibold text-content-strong">{days}</span>
      </p>
      <p className="min-w-0 flex-1">
        <span className="block truncate text-caption font-semibold text-content-strong">
          {title}
        </span>
        <span className="block text-xs text-content-muted">{detail}</span>
      </p>
      <button
        type="button"
        onClick={onRemove}
        aria-label={removeLabel}
        className={cn(
          FOCUS_RING_CLASSES,
          'inline-flex size-7 items-center justify-center rounded-md text-content-subtle hover:bg-surface-sunken hover:text-content',
        )}
      >
        <XIcon className="size-3.5" />
      </button>
    </li>
  );
}
