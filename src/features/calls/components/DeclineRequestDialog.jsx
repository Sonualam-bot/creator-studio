import { useId } from 'react';
import { WalletIcon, XIcon } from '@/components/icons';
import {
  Button,
  BUTTON_SIZES,
  BUTTON_VARIANTS,
  Checkbox,
  IconButton,
  Modal,
  MODAL_BACKDROPS,
  MODAL_SIZES,
  Note,
  TextAreaField,
} from '@/components/ui';
import { ReasonChips } from './ReasonChips';

/**
 * Confirm a decline, with a reason and an optional note for the fan (C36).
 * @param {object} props
 * @param {boolean} props.isOpen
 * @param {object} props.copy  title, summary, labels and hints, already worded for this call
 * @param {Array<{ id: string, label: string }>} props.reasons
 * @param {{ reason: string, message: string, sendBookingLink: boolean }} props.value
 * @param {(patch: object) => void} props.onChange
 * @param {number} props.maxMessageLength
 * @param {boolean} [props.isSubmitting]
 * @param {string} [props.error]
 * @param {() => void} props.onCancel  also Escape and the close button; ignored while submitting
 * @param {() => void} props.onConfirm
 */
export function DeclineRequestDialog({
  isOpen,
  copy,
  reasons,
  value,
  onChange,
  maxMessageLength,
  isSubmitting = false,
  error,
  onCancel,
  onConfirm,
}) {
  const titleId = useId();
  const summaryId = useId();
  const cancel = isSubmitting ? () => {} : onCancel;
  return (
    <Modal
      isOpen={isOpen}
      onClose={cancel}
      labelledBy={titleId}
      describedBy={summaryId}
      size={MODAL_SIZES.MD}
      backdrop={MODAL_BACKDROPS.DIM}
      className="p-7"
    >
      <header className="flex items-start justify-between gap-4">
        <div>
          <h2 id={titleId} className="text-lg font-semibold text-content-strong">
            {copy.title}
          </h2>
          <p id={summaryId} className="mt-1.5 text-caption text-content-muted">
            {copy.summary}
          </p>
        </div>
        <IconButton label={copy.close} icon={<XIcon />} onClick={cancel} disabled={isSubmitting} />
      </header>
      <div className="mt-3.25">
        <ReasonChips
          legend={copy.reason}
          name={titleId}
          options={reasons}
          value={value.reason}
          onChange={(reason) => onChange({ reason })}
        />
      </div>
      <div className="mt-4.25">
        <TextAreaField
          label={copy.messageLabel}
          labelNote={copy.optional}
          hint={copy.messageHint}
          placeholder={copy.placeholder}
          value={value.message}
          onChange={(message) => onChange({ message })}
          maxLength={maxMessageLength}
          formatCount={copy.formatCount}
        />
      </div>
      <div className="mt-4.5">
        <Checkbox
          label={copy.sendLink}
          checked={value.sendBookingLink}
          onChange={(sendBookingLink) => onChange({ sendBookingLink })}
          className="cursor-pointer items-start gap-2.5"
          labelClassName="text-sm font-medium text-content-strong"
        />
        <p className="mt-0.5 pl-7.5 text-xs text-content-muted">{copy.sendLinkHint}</p>
      </div>
      <Note icon={<WalletIcon className="size-3.5" />} className="mt-3.75 px-3.5 py-2.5">
        {copy.refund}
      </Note>
      {error && (
        <p role="alert" className="mt-3 text-xs text-danger">
          {error}
        </p>
      )}
      <div className="mt-4.5 flex justify-end gap-2.5">
        <Button
          variant={BUTTON_VARIANTS.PLAIN}
          size={BUTTON_SIZES.SM}
          onClick={onCancel}
          disabled={isSubmitting}
        >
          {copy.cancel}
        </Button>
        <Button
          variant={BUTTON_VARIANTS.DANGER}
          size={BUTTON_SIZES.SM}
          onClick={onConfirm}
          isLoading={isSubmitting}
        >
          {copy.confirm}
        </Button>
      </div>
    </Modal>
  );
}
