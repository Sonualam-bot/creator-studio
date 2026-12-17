import { cn } from '@/utils/cn';

/**
 * Checklist card with a progress meter (C0). Steps are passed as `children` (<SetupStep>s).
 * @param {object} props
 * @param {string} props.heading
 * @param {number} props.done
 * @param {number} props.total
 * @param {string} props.progressLabel  e.g. "0 of 2 done"
 * @param {import('react').ReactNode} props.children
 */
export function GetStartedCard({ heading, done, total, progressLabel, children }) {
  return (
    <section aria-labelledby="get-started-title" className="rounded-2xl border border-stroke">
      <header className="flex h-13.5 items-center justify-between border-b border-stroke px-7">
        <h2
          id="get-started-title"
          className="text-xs font-semibold tracking-kicker text-content-muted uppercase"
        >
          {heading}
        </h2>
        <div className="flex items-center gap-2.5">
          <span
            role="meter"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={done}
            aria-label={progressLabel}
            className="flex gap-1"
          >
            {Array.from({ length: total }, (_, index) => (
              <span
                key={index}
                className={cn('h-0.75 w-7 rounded-full', index < done ? 'bg-accent' : 'bg-stroke')}
              />
            ))}
          </span>
          <span aria-hidden="true" className="text-xs text-content-muted">
            {progressLabel}
          </span>
        </div>
      </header>
      <ol className="grid divide-stroke md:grid-cols-2 md:divide-x">{children}</ol>
    </section>
  );
}
