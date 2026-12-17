import { ArrowUpRightIcon, HandshakeIcon } from '@/components/icons';
import { cn } from '@/utils/cn';
import { HeroRequestCard } from './HeroRequestCard';

/** Ring sizes of the decorative target behind the sample request, largest first. */
const RING_CLASSES = Object.freeze(['size-100', 'size-74', 'size-48']);

/**
 * Dark hero of the Bookings home (C0).
 * @param {object} props
 * @param {{ KICKER: string, HEADLINE: string[], BODY: string, CTA: string, FOOTNOTE: string, PREVIEW_LABEL: string }} props.copy
 * @param {object} props.sample  sample request for the illustration
 * @param {() => void} props.onStart
 */
export function BookingsHero({ copy, sample, onStart }) {
  return (
    <section
      aria-labelledby="bookings-hero-title"
      className="relative overflow-hidden rounded-3xl bg-surface-inverse px-14 pt-13.5 pb-13.5 text-content-inverse"
    >
      <div className="relative z-10 max-w-128">
        <p className="text-xs font-medium tracking-kicker uppercase opacity-80">{copy.KICKER}</p>
        <h2 id="bookings-hero-title" className="mt-4.5 text-hero font-semibold">
          {copy.HEADLINE.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>
        <p className="mt-4.75 text-base leading-6.25 opacity-85">{copy.BODY}</p>
        <button
          type="button"
          onClick={onStart}
          className="mt-4 inline-flex h-12 items-center gap-2 rounded-xl bg-surface px-5.5 text-body font-semibold text-content-strong hover:bg-surface-muted focus-visible:ring-2 focus-visible:ring-surface focus-visible:ring-offset-2 focus-visible:ring-offset-surface-inverse focus-visible:outline-none"
        >
          {copy.CTA}
          <ArrowUpRightIcon />
        </button>
        <p className="mt-5 text-caption opacity-70">{copy.FOOTNOTE}</p>
      </div>

      <div
        role="img"
        aria-label={copy.PREVIEW_LABEL}
        className="pointer-events-none absolute top-1/2 right-9 hidden -translate-y-1/2 lg:block"
      >
        <div className="relative flex size-100 items-center justify-center">
          {RING_CLASSES.map((size) => (
            <span
              key={size}
              aria-hidden="true"
              className={cn('absolute rounded-full border border-content-inverse/10', size)}
            />
          ))}
          <div className="relative -mt-6 -ml-12">
            <HeroRequestCard sample={sample} />
            <p className="absolute -right-3 -bottom-14 inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-1.5 text-2xs font-medium text-content-strong">
              <HandshakeIcon className="size-3" />
              {sample.BRAND_REQUEST}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
