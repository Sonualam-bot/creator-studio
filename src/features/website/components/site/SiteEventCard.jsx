import { cn } from '@/utils/cn';

/**
 * Upcoming event card with its carousel dots.
 * @param {object} props
 * @param {string} props.badge
 * @param {string} props.title
 * @param {string} props.date
 * @param {string} props.action
 * @param {string[]} props.slides  carousel slide ids; the first is shown
 */
export function SiteEventCard({ badge, title, date, action, slides }) {
  return (
    <div>
      <div className="relative flex h-76.5 flex-col justify-between overflow-hidden rounded-4xl bg-linear-to-br from-site-accent to-site-event-end px-5.5 pt-4.5 pb-5 text-on-primary">
        <span
          aria-hidden
          className="absolute -top-25 -right-17 size-58 rounded-full bg-on-primary/10"
        />
        <span className="relative flex h-8 items-center gap-2 self-start rounded-lg bg-on-primary/15 px-3 text-xs font-semibold uppercase">
          <span className="size-2 rounded-full bg-live" />
          {badge}
        </span>
        <div className="relative">
          <p className="text-2xl leading-7 font-semibold">{title}</p>
          <p className="mt-1 text-sm text-on-primary/80">{date}</p>
          <span className="mt-2 inline-flex h-10 items-center rounded-lg bg-surface px-3 text-base font-medium text-content">
            {action}
          </span>
        </div>
      </div>
      <div className="mt-3 flex justify-center gap-1.5">
        {slides.map((slide, index) => (
          <span
            key={slide}
            className={cn('h-1.5 rounded-full', index === 0 ? 'w-5 bg-content' : 'w-1.5 bg-stroke')}
          />
        ))}
      </div>
    </div>
  );
}
