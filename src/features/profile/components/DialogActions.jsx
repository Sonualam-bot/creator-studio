import { Button, BUTTON_VARIANTS } from '@/components/ui';

/**
 * Cancel + primary action row at the bottom of the crop dialog.
 * @param {object} props
 * @param {string} props.cancelLabel
 * @param {() => void} props.onCancel
 * @param {string} props.confirmLabel
 * @param {() => void} props.onConfirm
 * @param {boolean} [props.isLoading]
 */
export function DialogActions({ cancelLabel, onCancel, confirmLabel, onConfirm, isLoading }) {
  return (
    <div className="flex gap-3">
      <Button variant={BUTTON_VARIANTS.GHOST} onClick={onCancel} className="flex-1">
        {cancelLabel}
      </Button>
      <Button onClick={onConfirm} isLoading={isLoading} className="w-51.5">
        {confirmLabel}
      </Button>
    </div>
  );
}
