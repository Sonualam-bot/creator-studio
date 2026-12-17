import { useId } from 'react';
import { cn } from '@/utils/cn';
import { SectionHeader } from './SectionHeader';

/**
 * Titled list of calls, or a note when there are none (C1).
 * @param {object} props
 * @param {string} props.title
 * @param {number} props.count
 * @param {string} [props.note]
 * @param {string} props.emptyLabel
 * @param {boolean} [props.isBoxed]  rows share one bordered box (upcoming) instead of cards
 * @param {import('react').ReactNode} props.children  list items
 */
export function CallSection({ title, count, note, emptyLabel, isBoxed = false, children }) {
  const headingId = useId();
  return (
    <section aria-labelledby={headingId}>
      <SectionHeader id={headingId} title={title} count={count} note={note} />
      {count === 0 ? (
        <p className="mt-3 rounded-2xl border border-dashed border-stroke p-5 text-sm text-content-muted">
          {emptyLabel}
        </p>
      ) : (
        <ul
          className={cn(
            'mt-2.25',
            isBoxed ? 'rounded-2xl border border-stroke bg-surface' : 'flex flex-col gap-3',
          )}
        >
          {children}
        </ul>
      )}
    </section>
  );
}
