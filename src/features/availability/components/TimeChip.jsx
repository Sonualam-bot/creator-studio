import { FOCUS_RING_CLASSES } from '@/components/ui';
import { cn } from '@/utils/cn';

/**
 * One block of hours in a day row; opens the editor.
 * @param {object} props
 * @param {string} props.label  e.g. "10:00 AM – 1:00 PM"
 * @param {string} props.editLabel  accessible name
 * @param {boolean} [props.isEditing]
 * @param {() => void} props.onClick
 */
export function TimeChip({ label, editLabel, isEditing = false, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={editLabel}
      aria-expanded={isEditing}
      className={cn(
        FOCUS_RING_CLASSES,
        'h-8 rounded-lg border bg-surface px-3 text-caption font-medium text-content-strong transition-colors hover:bg-surface-muted',
        isEditing ? 'border-primary' : 'border-stroke-control',
      )}
    >
      {label}
    </button>
  );
}
