import { useId } from 'react';
import { Avatar, AVATAR_TONES } from '@/components/ui';
import { LiveDot } from './LiveDot';

/**
 * The next booked call on a dark card (C1, C48, C50).
 * @param {object} props
 * @param {string} props.kicker   "Next call" / "Live now"
 * @param {boolean} [props.isLive]
 * @param {string} props.timing   "in 2h 15m" / "Started 2 min ago"
 * @param {string} props.name
 * @param {string} props.initials
 * @param {string} props.meta     "Today · 4:00 PM · Video · 30 min"
 * @param {import('react').ReactNode} props.action  join button, or when it opens
 * @param {string} props.footnote
 */
export function NextCallCard({
  kicker,
  isLive = false,
  timing,
  name,
  initials,
  meta,
  action,
  footnote,
}) {
  const nameId = useId();
  return (
    <section
      aria-labelledby={nameId}
      className="rounded-2xl bg-surface-inverse p-5 text-content-inverse"
    >
      <div className="flex items-center justify-between gap-3">
        <p className="inline-flex h-5.5 items-center gap-1.5 rounded-full bg-surface-inverse-chip px-2.5 text-2xs text-content-inverse-muted">
          {isLive && <LiveDot />}
          {kicker}
        </p>
        <p className="text-caption text-content-inverse-muted">{timing}</p>
      </div>
      <div className="mt-3.5 flex items-center gap-3">
        <Avatar initials={initials} tone={AVATAR_TONES.RAISED} className="size-10 text-body" />
        <div className="min-w-0">
          <h2 id={nameId} className="text-body leading-5 font-semibold">
            {name}
          </h2>
          <p className="text-caption leading-5 text-content-inverse-muted">{meta}</p>
        </div>
      </div>
      <div className="mt-3.5">{action}</div>
      <p className="mt-3 text-2xs text-content-faint">{footnote}</p>
    </section>
  );
}
