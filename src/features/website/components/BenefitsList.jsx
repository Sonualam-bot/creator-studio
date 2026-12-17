/**
 * What the creator can do with the site, one line per benefit.
 * @param {object} props
 * @param {Array<{ id: string, icon: import('react').ComponentType<{ className?: string }>, text: string }>} props.items
 */
export function BenefitsList({ items }) {
  return (
    <ul className="flex flex-col gap-4.75 rounded-2xl border border-stroke bg-surface p-7 pt-6.25 pb-8.5">
      {items.map(({ id, icon: Icon, text }) => (
        <li
          key={id}
          className="flex items-center gap-3.5 text-base tracking-copy text-content-muted"
        >
          <Icon className="size-4.5 text-content" />
          {text}
        </li>
      ))}
    </ul>
  );
}
