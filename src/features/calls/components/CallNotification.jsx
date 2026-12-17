import { useId } from 'react';
import { XIcon } from '@/components/icons';
import { Avatar, AVATAR_TONES, IconButton } from '@/components/ui';
import { cn } from '@/utils/cn';
import { LiveDot } from './LiveDot';

/**
 * Reminder card at the top right of any page: the call is about to start (C51) or has started
 * (C51b). Not modal; announced politely to screen readers.
 * @param {object} props
 * @param {string} props.label   accessible name of the region
 * @param {string} props.kicker  "Starts in 10 min" / "Live now"
 * @param {boolean} [props.isLive]
 * @param {string} props.title
 * @param {string} props.meta    "Kabir Singh · Video · 30 min"
 * @param {string} props.initials
 * @param {string} props.closeLabel
 * @param {() => void} props.onClose
 * @param {import('react').ReactNode} props.actions  two buttons
 */
export function CallNotification({
  label,
  kicker,
  isLive = false,
  title,
  meta,
  initials,
  closeLabel,
  onClose,
  actions,
}) {
  const titleId = useId();
  return (
    <section
      aria-label={label}
      aria-describedby={titleId}
      aria-live="polite"
      className="fixed inset-x-6 top-6 z-(--z-toast) ml-auto max-w-notification rounded-2xl border border-stroke bg-surface p-4 shadow-card"
    >
      <div className="flex items-start gap-3">
        <Avatar initials={initials} tone={AVATAR_TONES.SUBTLE} className="size-10 text-body" />
        <div className="min-w-0 flex-1">
          <p
            className={cn(
              'flex items-center gap-1.5 text-2xs font-semibold tracking-wide uppercase',
              isLive ? 'text-urgent' : 'text-content-subtle',
            )}
          >
            {isLive && <LiveDot />}
            {kicker}
          </p>
          <h2 id={titleId} className="mt-0.5 text-body leading-5 font-semibold text-content-strong">
            {title}
          </h2>
          <p className="mt-0.5 text-xs text-content-muted">{meta}</p>
        </div>
        <IconButton
          label={closeLabel}
          icon={<XIcon />}
          onClick={onClose}
          className="-mt-1 size-7"
        />
      </div>
      <div className="mt-2.75 grid grid-cols-2 gap-2">{actions}</div>
    </section>
  );
}
