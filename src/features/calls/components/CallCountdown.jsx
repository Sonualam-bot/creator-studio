import { ClockIcon } from '@/components/icons';

/**
 * Plain countdown to a call later today: "Starts in 2h 15m" (C1).
 * @param {object} props
 * @param {string} props.children
 */
export function CallCountdown({ children }) {
  return (
    <p className="flex items-center gap-1.5 text-caption whitespace-nowrap text-content-strong">
      <ClockIcon className="size-3.5 text-content-muted" />
      {children}
    </p>
  );
}
