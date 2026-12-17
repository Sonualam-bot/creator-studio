import { cn } from '@/utils/cn';

/**
 * Signed-in app frame: fixed-width sidebar on the left, scrolling content on the right.
 * @param {object} props
 * @param {import('react').ReactNode} props.sidebar
 * @param {import('react').ReactNode} props.children
 * @param {string} [props.className]
 */
export function AppShell({ sidebar, children, className }) {
  return (
    <div className={cn('flex min-h-dvh bg-surface', className)}>
      <aside className="sticky top-0 h-dvh w-sidebar shrink-0 border-r border-stroke-strong bg-surface-subtle">
        {sidebar}
      </aside>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
