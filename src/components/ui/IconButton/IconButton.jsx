import { cn } from '@/utils/cn';

/**
 * Square, label-less button. `label` is required for screen readers.
 * @param {object} props
 * @param {string} props.label
 * @param {import('react').ReactNode} props.icon
 */
export function IconButton({ label, icon, className, type = 'button', ...rest }) {
  return (
    <button
      type={type}
      aria-label={label}
      className={cn(
        'inline-flex size-8 items-center justify-center rounded-md text-content-subtle transition-colors hover:bg-surface-sunken hover:text-content focus-visible:ring-2 focus-visible:ring-focus focus-visible:outline-none',
        className,
      )}
      {...rest}
    >
      {icon}
    </button>
  );
}
