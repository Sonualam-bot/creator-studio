/**
 * Barter eligibility line and footnote (C5 Barter collaborations card body).
 * @param {object} props
 * @param {string} props.status
 * @param {string} props.footnote
 */
export function BarterStatus({ status, footnote }) {
  return (
    <>
      <p className="mt-3 flex items-start gap-2.5 text-caption font-semibold text-content-strong">
        <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
        {status}
      </p>
      <p className="mt-3 text-xs text-content-muted">{footnote}</p>
    </>
  );
}
