import { useId } from 'react';
import { Button, BUTTON_SIZES, BUTTON_VARIANTS, Modal, MODAL_BACKDROPS } from '@/components/ui';

/**
 * Confirm cancelling one or all upcoming calls (C49).
 * @param {object} props
 * @param {boolean} props.isOpen
 * @param {string} props.title
 * @param {string} props.body
 * @param {string} props.keepLabel
 * @param {string} props.confirmLabel
 * @param {boolean} [props.isSubmitting]
 * @param {string} [props.error]
 * @param {() => void} props.onKeep  also Escape; ignored while submitting
 * @param {() => void} props.onConfirm
 */
export function CancelCallsDialog({
  isOpen,
  title,
  body,
  keepLabel,
  confirmLabel,
  isSubmitting = false,
  error,
  onKeep,
  onConfirm,
}) {
  const titleId = useId();
  const bodyId = useId();
  return (
    <Modal
      isOpen={isOpen}
      onClose={isSubmitting ? () => {} : onKeep}
      labelledBy={titleId}
      describedBy={bodyId}
      backdrop={MODAL_BACKDROPS.DIM}
      className="p-6"
    >
      <h2 id={titleId} className="text-lg font-semibold text-content-strong">
        {title}
      </h2>
      <p id={bodyId} className="mt-3 text-sm leading-5.25 text-content-muted">
        {body}
      </p>
      {error && (
        <p role="alert" className="mt-3 text-xs text-danger">
          {error}
        </p>
      )}
      <div className="mt-5 grid grid-cols-2 gap-2.5">
        <Button
          variant={BUTTON_VARIANTS.PLAIN}
          size={BUTTON_SIZES.DIALOG}
          onClick={onKeep}
          disabled={isSubmitting}
        >
          {keepLabel}
        </Button>
        <Button
          variant={BUTTON_VARIANTS.DANGER}
          size={BUTTON_SIZES.DIALOG}
          onClick={onConfirm}
          isLoading={isSubmitting}
        >
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  );
}
