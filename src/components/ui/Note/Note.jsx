import { cn } from '@/utils/cn';

/**
 * Tinted one-line note with a leading icon (weekly hours note, refund note, request clashes).
 * @param {object} props
 * @param {import('react').ReactNode} props.icon
 * @param {import('react').ReactNode} props.children
 * @param {string} [props.className]  padding and type size
 */
export function Note({ icon, children, className }) {
  return (
    <p
      className={cn(
        'flex gap-2 rounded-lg bg-surface-subtle px-4 py-3 text-xs leading-4.5 text-content',
        className,
      )}
    >
      <span aria-hidden="true" className="mt-0.5 flex shrink-0 text-content-muted">
        {icon}
      </span>
      <span>{children}</span>
    </p>
  );
}
