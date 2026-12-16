import { cn } from '@/utils/cn';

/**
 * Factory for stroke icons drawn on a 24×24 grid with currentColor, so color and size come from
 * Tailwind classes (`size-4 text-content-muted`).
 * @param {string} displayName
 * @param {import('react').ReactNode} paths
 */
export function createIcon(displayName, paths) {
  function Icon({ className, title, ...rest }) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden={title ? undefined : true}
        role={title ? 'img' : undefined}
        className={cn('size-4 shrink-0', className)}
        {...rest}
      >
        {title && <title>{title}</title>}
        {paths}
      </svg>
    );
  }
  Icon.displayName = displayName;
  return Icon;
}
