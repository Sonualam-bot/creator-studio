import { cn } from '@/utils/cn';

/**
 * Header save action (C5, C40). Warm grey while there is nothing to save; dimmed while saving.
 * @param {object} props
 * @param {string} props.label
 * @param {string} props.savingLabel
 * @param {boolean} props.isDirty
 * @param {boolean} props.isSaving
 * @param {() => void} props.onSave
 * @param {string} [props.describedBy]  id of a save error
 */
export function SaveAvailabilityButton({
  label,
  savingLabel,
  isDirty,
  isSaving,
  onSave,
  describedBy,
}) {
  return (
    <button
      type="button"
      onClick={onSave}
      disabled={!isDirty || isSaving}
      aria-busy={isSaving || undefined}
      aria-describedby={describedBy}
      className={cn(
        'h-9.75 rounded-lg px-4.5 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed',
        isSaving
          ? 'bg-primary-hover text-on-primary'
          : 'bg-primary text-on-primary hover:bg-primary-hover disabled:bg-disabled-warm disabled:text-on-disabled-warm',
      )}
    >
      {isSaving ? savingLabel : label}
    </button>
  );
}
