/**
 * Decorative booking request in the hero (not interactive; hidden from assistive tech by the
 * illustration wrapper).
 * @param {object} props
 * @param {{ NAME: string, INITIAL: string, DETAIL: string, PRICE: string, DECLINE: string, ACCEPT: string }} props.sample
 */
export function HeroRequestCard({ sample }) {
  return (
    <div className="w-64.5 rotate-3 rounded-xl bg-surface p-4 shadow-card">
      <div className="flex items-start gap-2.5">
        <span className="mt-0.5 inline-flex size-5 items-center justify-center rounded-full bg-surface-subtle text-2xs text-content">
          {sample.INITIAL}
        </span>
        <div className="flex-1">
          <p className="text-caption font-semibold text-content-strong">{sample.NAME}</p>
          <p className="text-2xs whitespace-nowrap text-content-muted">{sample.DETAIL}</p>
        </div>
        <p className="text-caption font-semibold text-content-strong">{sample.PRICE}</p>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <span className="flex h-8.5 items-center justify-center rounded-lg border border-stroke text-caption font-semibold text-content-strong">
          {sample.DECLINE}
        </span>
        <span className="flex h-8.5 items-center justify-center rounded-lg bg-primary text-caption font-semibold text-on-primary">
          {sample.ACCEPT}
        </span>
      </div>
    </div>
  );
}
