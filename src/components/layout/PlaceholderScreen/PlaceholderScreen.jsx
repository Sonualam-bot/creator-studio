import { cn } from '@/utils/cn';

/**
 * Temporary stand-in for screens that are not built yet. Removed screen by screen.
 * @param {object} props
 * @param {string} props.title
 * @param {string} [props.frameCode] Figma frame code from design/FRAMES.md, e.g. "3a"
 * @param {import('react').ReactNode} [props.action]
 * @param {string} [props.className]
 */
export function PlaceholderScreen({ title, frameCode, action, className }) {
  return (
    <main
      className={cn('flex min-h-dvh flex-col items-center justify-center gap-2 p-8', className)}
    >
      {frameCode && (
        <span className="rounded-full bg-surface-sunken px-3 py-1 text-xs font-medium text-content-muted">
          Frame {frameCode}
        </span>
      )}
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="text-sm text-content-muted">Not implemented yet</p>
      {action && <div className="mt-4">{action}</div>}
    </main>
  );
}
