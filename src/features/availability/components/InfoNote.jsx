import { ShieldIcon } from '@/components/icons';
import { cn } from '@/utils/cn';

/**
 * Tinted note with a shield icon (bottom of Weekly hours).
 * @param {object} props
 * @param {string} props.children
 * @param {string} [props.className]
 */
export function InfoNote({ children, className }) {
  return (
    <p
      className={cn(
        'flex gap-2 rounded-lg bg-surface-subtle px-4 py-3 text-xs leading-4.5 text-content',
        className,
      )}
    >
      <ShieldIcon className="mt-0.5 size-3.5 text-content-muted" />
      <span>{children}</span>
    </p>
  );
}
