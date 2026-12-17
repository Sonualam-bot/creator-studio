/**
 * Labelled fact in the call details panel, with an icon and an optional note (C23).
 * @param {object} props
 * @param {import('react').ReactNode} props.icon
 * @param {string} props.label
 * @param {string} props.value
 * @param {string} [props.note]
 */
export function DetailRow({ icon, label, value, note }) {
  return (
    <div className="flex gap-3">
      <span
        aria-hidden="true"
        className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-surface-subtle text-content"
      >
        {icon}
      </span>
      <div className="min-w-0">
        <dt className="text-xs text-content-muted">{label}</dt>
        <dd className="mt-0.5 text-body font-semibold text-content-strong">{value}</dd>
        {note && <dd className="mt-1 text-xs leading-4.5 text-content-faint">{note}</dd>}
      </div>
    </div>
  );
}
