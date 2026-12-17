/**
 * Row of highlight covers. Covers are empty, so they show a transparent-image checkerboard.
 * @param {object} props
 * @param {string} props.title
 * @param {string[]} props.items
 */
export function SiteHighlights({ title, items }) {
  return (
    <div className="overflow-hidden rounded-xl bg-surface-sunken pt-3.5 pb-3 pl-3">
      <h3 className="pl-0.5 text-xl font-semibold text-content">{title}</h3>
      <ul className="mt-4 flex gap-2">
        {items.map((item) => (
          <li key={item} className="flex w-16.5 shrink-0 flex-col items-center gap-1.5">
            <span className="size-16.5 rounded-lg bg-checkerboard" />
            <span className="text-xs text-content-subtle">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
