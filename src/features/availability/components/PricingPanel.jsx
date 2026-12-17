/**
 * Pricing tab body. Prices are not in the design hand-off yet, so this is a placeholder panel.
 * @param {object} props
 * @param {string} props.title
 * @param {string} props.body
 */
export function PricingPanel({ title, body }) {
  return (
    <div className="rounded-2xl border border-dashed border-stroke px-6 py-16 text-center">
      <h2 className="text-base font-semibold text-content-strong">{title}</h2>
      <p className="mt-1.5 text-sm text-content-muted">{body}</p>
    </div>
  );
}
