import { useId } from 'react';
import { AlertTriangleIcon, CalendarIcon, XIcon } from '@/components/icons';
import {
  Button,
  BUTTON_SIZES,
  BUTTON_VARIANTS,
  IconButton,
  Modal,
  MODAL_BACKDROPS,
  MODAL_SIZES,
  TextField,
  TEXT_FIELD_SIZES,
} from '@/components/ui';

/**
 * Pick a range of days off, with a note and a warning about calls already booked (C27).
 * @param {object} props
 * @param {boolean} props.isOpen
 * @param {object} props.copy  AVAILABILITY_COPY.ADD_DAYS
 * @param {import('react').ReactNode} props.calendar
 * @param {string} props.summary  picked range, or a prompt
 * @param {string} props.note
 * @param {(note: string) => void} props.onNoteChange
 * @param {null | { title: string, calls: Array<{ id: string, name: string, detail: string }> }} props.warning
 * @param {boolean} props.canConfirm
 * @param {() => void} props.onConfirm
 * @param {() => void} props.onCancel
 */
export function AddUnavailableDaysDialog({
  isOpen,
  copy,
  calendar,
  summary,
  note,
  onNoteChange,
  warning,
  canConfirm,
  onConfirm,
  onCancel,
}) {
  const titleId = useId();
  const bodyId = useId();

  const handleSubmit = (event) => {
    event.preventDefault();
    if (canConfirm) onConfirm();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onCancel}
      labelledBy={titleId}
      describedBy={bodyId}
      size={MODAL_SIZES.MD}
      backdrop={MODAL_BACKDROPS.DIM}
      className="relative rounded-3xl px-7 pt-7 pb-7"
    >
      <IconButton
        label={copy.CLOSE}
        icon={<XIcon className="size-4.5" />}
        onClick={onCancel}
        className="absolute top-6 right-6"
      />
      <h2 id={titleId} className="text-xl font-semibold text-content-strong">
        {copy.TITLE}
      </h2>
      <p id={bodyId} className="mt-1 text-sm text-content-muted">
        {copy.BODY}
      </p>
      <form onSubmit={handleSubmit} className="mt-4.5 flex flex-col">
        {calendar}
        <p
          aria-live="polite"
          className="mt-4.5 flex h-9 items-center gap-2 rounded-lg bg-surface-sunken px-3 text-caption font-semibold text-content-strong"
        >
          <CalendarIcon className="size-3.5 text-content-muted" />
          {summary}
        </p>
        <TextField
          label={copy.NOTE_LABEL}
          size={TEXT_FIELD_SIZES.SM}
          value={note}
          onChange={(event) => onNoteChange(event.target.value)}
          placeholder={copy.NOTE_PLACEHOLDER}
          className="mt-6"
          labelClassName="font-semibold text-content-strong"
          inputClassName="h-10 text-sm"
        />
        {warning && (
          <div role="status" className="mt-4.5 rounded-xl bg-caution-surface px-4 pt-3.5 pb-4">
            <p className="flex items-center gap-2 text-caption font-semibold text-caution">
              <AlertTriangleIcon className="size-3.5" />
              {warning.title}
            </p>
            <ul className="mt-2.5 flex flex-col gap-2">
              {warning.calls.map((call) => (
                <li key={call.id} className="text-caption">
                  <span className="font-semibold text-content-strong">{call.name}</span>
                  <span className="ml-2 text-xs text-content-muted">{call.detail}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-caption leading-5 text-caution">{copy.WARNING_BODY}</p>
          </div>
        )}
        <div className="mt-4.5 flex justify-end gap-2.5">
          <Button variant={BUTTON_VARIANTS.PLAIN} size={BUTTON_SIZES.DIALOG} onClick={onCancel}>
            {copy.CANCEL}
          </Button>
          <Button type="submit" size={BUTTON_SIZES.DIALOG} disabled={!canConfirm}>
            {copy.CONFIRM}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
