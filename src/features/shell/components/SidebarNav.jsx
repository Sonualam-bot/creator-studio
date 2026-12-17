import { NavItem } from './NavItem';

/**
 * Sidebar sections from navigation config.
 * @param {object} props
 * @param {string} props.label  accessible name of the nav landmark
 * @param {Array<{ id: string, label: string, items: Array<object> }>} props.sections
 * @param {string|null} props.activeItemId
 * @param {Record<string, number>} props.badgeCounts  by item badgeKey
 * @param {(count: number) => string} props.badgeLabel
 * @param {(item: object) => import('react').ReactNode} props.renderIcon
 * @param {(href: string) => void} props.onNavigate
 */
export function SidebarNav({
  label,
  sections,
  activeItemId,
  badgeCounts,
  badgeLabel,
  renderIcon,
  onNavigate,
}) {
  return (
    <nav aria-label={label} className="mt-5.75 flex flex-col gap-5.25">
      {sections.map((section) => (
        <section key={section.id} aria-labelledby={`nav-${section.id}`}>
          <h2 id={`nav-${section.id}`} className="px-2.5 text-xs text-content-subtle uppercase">
            {section.label}
          </h2>
          <ul className="mt-2 flex flex-col gap-px">
            {section.items.map((item) => {
              const count = badgeCounts[item.badgeKey] ?? 0;
              return (
                <li key={item.id}>
                  <NavItem
                    label={item.label}
                    href={item.to}
                    icon={renderIcon(item)}
                    isActive={item.id === activeItemId}
                    onNavigate={onNavigate}
                    badgeCount={count}
                    badgeLabel={badgeLabel(count)}
                  />
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </nav>
  );
}
