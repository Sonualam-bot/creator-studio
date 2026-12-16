/** Dummy copy from the lo-fi landing page frame. It is decorative and hidden from assistive tech. */
const LANDING_PLACEHOLDER = Object.freeze({
  NAV_ITEMS: Object.freeze(['Nav 1', 'Nav 2', 'Nav 3', 'Nav 4']),
  CTA: 'Join as a Creator',
  EYEBROW: 'Placeholder eyebrow text',
  HEADLINE: 'Lo-Fi Dummy Headline Goes Here',
});

/**
 * The blurred lo-fi landing page visible behind the auth card (frames 3a–3e).
 */
export function LandingBackdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-40 blur-xs select-none"
    >
      <div className="flex h-10 items-center justify-between bg-surface-muted px-6">
        <span className="h-5 w-28 rounded-sm bg-surface-sunken" />
        <nav className="flex gap-8 text-xs text-content-subtle">
          {LANDING_PLACEHOLDER.NAV_ITEMS.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </nav>
        <span className="rounded-md bg-content-subtle px-4 py-1 text-xs text-content-inverse">
          {LANDING_PLACEHOLDER.CTA}
        </span>
      </div>
      <div className="mx-auto mt-24 flex max-w-2xl flex-col items-center gap-6 text-center">
        <span className="text-xs tracking-widest text-content-subtle uppercase">
          {LANDING_PLACEHOLDER.EYEBROW}
        </span>
        <span className="text-5xl font-bold text-content-subtle">
          {LANDING_PLACEHOLDER.HEADLINE}
        </span>
      </div>
      <div className="mx-auto mt-16 h-112 max-w-5xl bg-surface-backdrop" />
    </div>
  );
}
