import { cn } from '@/utils/cn';

/**
 * Day of a call: dark for today, light otherwise (C1).
 * @param {object} props
 * @param {string} props.weekday  "Wed", or "Today"
 * @param {number} props.day
 * @param {boolean} [props.isToday]
 */
export function DateTile({ weekday, day, isToday = false }) {
  return (
    <p
      className={cn(
        'flex size-13.5 shrink-0 flex-col items-center justify-center rounded-lg',
        isToday
          ? 'bg-surface-inverse text-content-inverse'
          : 'bg-surface-subtle text-content-strong',
      )}
    >
      <span
        className={cn(
          'text-2xs leading-3 font-medium uppercase',
          isToday ? 'text-content-inverse' : 'text-content-muted',
        )}
      >
        {weekday}
      </span>
      <span className="mt-0.5 text-lg leading-6 font-semibold">{day}</span>
    </p>
  );
}
