import { FOCUS_RING_CLASSES } from '@/components/ui';
import { cn } from '@/utils/cn';

/**
 * One sidebar link. Plain clicks go to `onNavigate` (client-side routing); modified clicks
 * (new tab, etc.) keep the browser's behaviour.
 * @param {object} props
 * @param {string} props.label
 * @param {string} props.href
 * @param {import('react').ReactNode} props.icon
 * @param {boolean} props.isActive
 * @param {(href: string) => void} props.onNavigate
 * @param {number} [props.badgeCount]
 * @param {string} [props.badgeLabel]  accessible text for the badge
 */
export function NavItem({ label, href, icon, isActive, onNavigate, badgeCount, badgeLabel }) {
  const handleClick = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      aria-current={isActive ? 'page' : undefined}
      className={cn(
        FOCUS_RING_CLASSES,
        'flex h-11 items-center gap-2.5 rounded-lg border px-2.5 text-base transition-colors',
        isActive
          ? 'border-stroke bg-surface text-content-strong'
          : 'border-transparent text-content hover:bg-surface-sunken',
      )}
    >
      <span className="text-content-muted">{icon}</span>
      {label}
      {badgeCount > 0 && (
        <span className="ml-auto inline-flex size-4.5 items-center justify-center rounded-full bg-badge text-2xs font-medium text-content-inverse">
          <span aria-hidden="true">{badgeCount}</span>
          <span className="sr-only">{badgeLabel}</span>
        </span>
      )}
    </a>
  );
}
