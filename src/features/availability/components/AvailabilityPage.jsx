import { ArrowLeftIcon } from '@/components/icons';
import { FOCUS_RING_CLASSES } from '@/components/ui';
import { cn } from '@/utils/cn';

/**
 * Bookings settings page layout (C5): back link, heading with actions, tabs, then the panel.
 * @param {object} props
 * @param {string} props.backLabel
 * @param {string} props.backAriaLabel
 * @param {string} props.backHref
 * @param {(event: import('react').MouseEvent) => void} props.onBack
 * @param {string} props.title
 * @param {string} props.subtitle
 * @param {import('react').ReactNode} props.actions
 * @param {import('react').ReactNode} props.tabs
 * @param {import('react').ReactNode} props.children
 * @param {import('react').ReactNode} [props.floating]  e.g. the booking link pill
 */
export function AvailabilityPage({
  backLabel,
  backAriaLabel,
  backHref,
  onBack,
  title,
  subtitle,
  actions,
  tabs,
  children,
  floating,
}) {
  return (
    <main className="px-8.5 pt-6.75 pb-32 xl:pr-10.25">
      <a
        href={backHref}
        onClick={onBack}
        aria-label={backAriaLabel}
        className={cn(
          FOCUS_RING_CLASSES,
          'inline-flex items-center gap-1.5 rounded-sm text-caption text-content-muted hover:text-content',
        )}
      >
        <ArrowLeftIcon className="size-3.5" />
        {backLabel}
      </a>
      <header className="mt-4.25 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-content-strong">{title}</h1>
          <p className="mt-1.25 text-sm text-content-muted">{subtitle}</p>
        </div>
        <div className="mt-2 flex items-center gap-3.25">{actions}</div>
      </header>
      <div className="mt-5.75">{tabs}</div>
      <div className="mt-6">{children}</div>
      {floating && <div className="fixed right-8.5 bottom-6.5 z-(--z-sticky)">{floating}</div>}
    </main>
  );
}
