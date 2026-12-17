import { ArrowUpRightIcon, GlobeIcon } from '@/components/icons';
import { cn } from '@/utils/cn';

const PILL_BUTTON =
  'inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-caption font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:outline-none';

/**
 * Floating pill with the creator's booking link (bottom right of the Bookings pages).
 * @param {object} props
 * @param {string} props.heading
 * @param {string} props.url  without protocol
 * @param {string} props.copyLabel   "Copy", or "Copied" right after copying
 * @param {string} props.openLabel
 * @param {() => void} props.onCopy
 * @param {string} [props.className]
 */
export function BookingLinkPill({ heading, url, copyLabel, openLabel, onCopy, className }) {
  return (
    <div
      className={cn(
        'flex items-center gap-2.5 rounded-full border border-stroke-subtle bg-surface py-1.5 pr-1.75 pl-4 shadow-card',
        className,
      )}
    >
      <GlobeIcon className="text-content-muted" />
      <p className="mr-0.5 leading-none">
        <span className="block text-2xs text-content-subtle">{heading}</span>
        <span className="block text-caption font-semibold text-content-strong">{url}</span>
      </p>
      <button
        type="button"
        onClick={onCopy}
        aria-live="polite"
        className={cn(
          PILL_BUTTON,
          'border border-stroke text-content-strong hover:bg-surface-muted',
        )}
      >
        {copyLabel}
      </button>
      <a
        href={`https://${url}`}
        target="_blank"
        rel="noreferrer"
        className={cn(PILL_BUTTON, 'bg-primary text-on-primary hover:bg-primary-hover')}
      >
        <ArrowUpRightIcon className="size-3.5" />
        {openLabel}
      </a>
    </div>
  );
}
