/**
 * Uppercase section title with a count and an optional note on the right (C1).
 * @param {object} props
 * @param {string} props.id  for aria-labelledby on the section
 * @param {string} props.title
 * @param {number} props.count
 * @param {string} [props.note]
 */
export function SectionHeader({ id, title, count, note }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h2
        id={id}
        className="flex items-center gap-2.5 text-2xs font-semibold tracking-wider text-content-muted uppercase"
      >
        {title}
        <span
          aria-hidden="true"
          className="inline-flex size-5 items-center justify-center rounded-full bg-surface-subtle text-2xs text-content-strong"
        >
          {count}
        </span>
        <span className="sr-only">({count})</span>
      </h2>
      {note && <p className="text-xs text-content-faint">{note}</p>}
    </div>
  );
}
