import { useId } from 'react';
import { Button, BUTTON_SIZES, BUTTON_VARIANTS, Modal, MODAL_BACKDROPS } from '@/components/ui';

/**
 * Ask whether to save before leaving or switching tab (C41, C42).
 * @param {object} props
 * @param {boolean} props.isOpen
 * @param {{ TITLE: string, DISCARD: string, SAVE: string, STAY: string }} props.copy
 * @param {string} props.body
 * @param {boolean} [props.isSaving]
 * @param {string} [props.error]
 * @param {() => void} props.onDiscard
 * @param {() => void} props.onSave
 * @param {() => void} props.onStay  also Escape; ignored while saving, so a save that
 *   finishes can't still navigate after the user chose to stay
 */
export function UnsavedChangesDialog({
  isOpen,
  copy,
  body,
  isSaving = false,
  error,
  onDiscard,
  onSave,
  onStay,
}) {
  const titleId = useId();
  const bodyId = useId();
  const stay = isSaving ? () => {} : onStay;
  return (
    <Modal
      isOpen={isOpen}
      onClose={stay}
      labelledBy={titleId}
      describedBy={bodyId}
      backdrop={MODAL_BACKDROPS.DIM}
      className="p-6"
    >
      <h2 id={titleId} className="text-lg font-semibold text-content-strong">
        {copy.TITLE}
      </h2>
      <p id={bodyId} className="mt-3 text-sm leading-5.25 text-content-muted">
        {body}
      </p>
      {error && (
        <p role="alert" className="mt-3 text-xs text-danger">
          {error}
        </p>
      )}
      <div className="mt-4 grid grid-cols-2 gap-2.5">
        <Button
          variant={BUTTON_VARIANTS.PLAIN}
          size={BUTTON_SIZES.DIALOG}
          onClick={onDiscard}
          disabled={isSaving}
        >
          {copy.DISCARD}
        </Button>
        <Button size={BUTTON_SIZES.DIALOG} onClick={onSave} isLoading={isSaving}>
          {copy.SAVE}
        </Button>
      </div>
      <div className="mt-3 text-center">
        <Button
          variant={BUTTON_VARIANTS.LINK}
          size={BUTTON_SIZES.INLINE}
          onClick={stay}
          disabled={isSaving}
          className="text-caption"
        >
          {copy.STAY}
        </Button>
      </div>
    </Modal>
  );
}
