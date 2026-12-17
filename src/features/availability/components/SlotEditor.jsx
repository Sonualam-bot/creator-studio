import { CheckIcon, TrashIcon, XIcon } from '@/components/icons';
import { FOCUS_RING_CLASSES } from '@/components/ui';
import { cn } from '@/utils/cn';
import { TimeSelect } from './TimeSelect';

const SQUARE_BUTTON = cn(
  FOCUS_RING_CLASSES,
  'inline-flex size-7 items-center justify-center rounded-md transition-colors disabled:cursor-not-allowed',
);

/**
 * Inline start–end editor for one block of hours (C25).
 * @param {object} props
 * @param {{ LABEL: string, START: string, END: string, SAVE: string, CANCEL: string, REMOVE: string, IN_USE: string, HINT: string }} props.copy
 * @param {string} props.groupLabel
 * @param {number} props.start
 * @param {number} props.end
 * @param {Array<{ value: number, label: string, inUse: boolean }>} props.startOptions
 * @param {Array<{ value: number, label: string, inUse: boolean }>} props.endOptions
 * @param {(value: number) => void} props.onStartChange
 * @param {(value: number) => void} props.onEndChange
 * @param {() => void} props.onSave
 * @param {() => void} props.onCancel
 * @param {() => void} [props.onRemove]  only when editing existing hours
 * @param {boolean} [props.canSave]
 * @param {string} [props.error]
 */
export function SlotEditor({
  copy,
  groupLabel,
  start,
  end,
  startOptions,
  endOptions,
  onStartChange,
  onEndChange,
  onSave,
  onCancel,
  onRemove,
  canSave = true,
  error,
}) {
  return (
    <div>
      <div
        role="group"
        aria-label={groupLabel}
        className="inline-flex items-center gap-1.5 rounded-lg bg-surface-subtle p-1"
      >
        <TimeSelect
          label={copy.START}
          value={start}
          options={startOptions}
          onChange={onStartChange}
          inUseLabel={copy.IN_USE}
          hint={copy.HINT}
        />
        <span aria-hidden="true" className="text-caption text-content-subtle">
          –
        </span>
        <TimeSelect
          label={copy.END}
          value={end}
          options={endOptions}
          onChange={onEndChange}
          inUseLabel={copy.IN_USE}
          hint={copy.HINT}
        />
        <button
          type="button"
          onClick={onSave}
          disabled={!canSave}
          aria-label={copy.SAVE}
          className={cn(
            SQUARE_BUTTON,
            'ml-1 bg-primary text-on-primary hover:bg-primary-hover disabled:bg-disabled',
          )}
        >
          <CheckIcon className="size-3.5" />
        </button>
        <button
          type="button"
          onClick={onCancel}
          aria-label={copy.CANCEL}
          className={cn(
            SQUARE_BUTTON,
            'border border-stroke bg-surface-muted text-content-muted hover:text-content',
          )}
        >
          <XIcon className="size-3.5" />
        </button>
        {onRemove && (
          <button
            type="button"
            onClick={onRemove}
            aria-label={copy.REMOVE}
            className={cn(
              SQUARE_BUTTON,
              'text-content-muted hover:bg-surface-sunken hover:text-danger',
            )}
          >
            <TrashIcon className="size-3.5" />
          </button>
        )}
      </div>
      {error && (
        <p role="alert" className="mt-1.5 text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
