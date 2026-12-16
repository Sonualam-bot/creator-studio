import { Button, BUTTON_SIZES, BUTTON_VARIANTS } from '@/components/ui';

/**
 * Read-only email/phone the user entered, with an Edit action (frames 3b, 3c, recovery).
 * @param {object} props
 * @param {string} props.value
 * @param {string} props.editLabel
 * @param {() => void} props.onEdit
 */
export function IdentifierChip({ value, editLabel, onEdit }) {
  return (
    <div className="flex h-14 items-center justify-between gap-4 rounded-lg bg-surface-sunken px-4">
      <span className="truncate text-body text-content">{value}</span>
      <Button variant={BUTTON_VARIANTS.LINK} size={BUTTON_SIZES.INLINE} onClick={onEdit}>
        {editLabel}
      </Button>
    </div>
  );
}
