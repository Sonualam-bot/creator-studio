import { PlusIcon } from '@/components/icons';
import { Checkbox, FOCUS_RING_CLASSES } from '@/components/ui';
import { cn } from '@/utils/cn';

/**
 * One weekday in Weekly hours: on/off, its blocks of hours, add, and copy.
 * Slots, the editor and the copy action come in as nodes so the row stays layout-only.
 * @param {object} props
 * @param {string} props.dayLabel
 * @param {boolean} props.isEnabled
 * @param {(checked: boolean) => void} props.onToggle
 * @param {string} props.unavailableLabel
 * @param {import('react').ReactNode} props.slots  <TimeChip>s
 * @param {import('react').ReactNode} [props.addButton]
 * @param {import('react').ReactNode} [props.editor]  shown under the chips
 * @param {import('react').ReactNode} props.copyAction
 */
export function DayRow({
  dayLabel,
  isEnabled,
  onToggle,
  unavailableLabel,
  slots,
  addButton,
  editor,
  copyAction,
}) {
  return (
    <li className="flex items-center gap-4 border-b border-stroke pt-3.25 pb-3 last:border-b-0 last:pb-3.25">
      <Checkbox
        label={dayLabel}
        checked={isEnabled}
        onChange={onToggle}
        className="w-34 shrink-0 gap-4 text-sm"
        labelClassName={cn(
          'text-sm',
          isEnabled ? 'font-semibold text-content-strong' : 'text-content-faint',
        )}
      />
      <div className="flex min-w-0 flex-1 flex-col gap-2.5">
        {isEnabled ? (
          <div className="flex flex-wrap items-center gap-2">
            {slots}
            {addButton}
          </div>
        ) : (
          <p className="text-caption text-content-faint">{unavailableLabel}</p>
        )}
        {editor}
      </div>
      {copyAction}
    </li>
  );
}

/**
 * The "+" after a day's chips.
 * @param {object} props
 * @param {string} props.label
 * @param {() => void} props.onClick
 */
export function AddSlotButton({ label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn(
        FOCUS_RING_CLASSES,
        'inline-flex size-7.5 items-center justify-center rounded-md border border-stroke bg-surface text-content-strong hover:bg-surface-muted',
      )}
    >
      <PlusIcon className="size-3.5" />
    </button>
  );
}
