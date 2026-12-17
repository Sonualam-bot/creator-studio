import { ChevronRightIcon } from '@/components/icons';
import { FOCUS_RING_CLASSES } from '@/components/ui';
import { cn } from '@/utils/cn';

/**
 * Text link with a trailing chevron ("Past calls", C1).
 * @param {object} props
 * @param {string} props.href
 * @param {(event: import('react').MouseEvent) => void} props.onClick
 * @param {string} props.children
 */
export function ChevronLink({ href, onClick, children }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={cn(
        FOCUS_RING_CLASSES,
        'inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-content-strong hover:underline',
      )}
    >
      {children}
      <ChevronRightIcon className="size-3.5" />
    </a>
  );
}
