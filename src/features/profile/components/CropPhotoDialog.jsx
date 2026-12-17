import { useId } from 'react';
import { Modal } from '@/components/ui';
import { CROP_DIALOG_STAGES } from '../constants';
import { DialogActions } from './DialogActions';
import { PhotoCropForm } from './PhotoCropForm';
import { UploadFailedPanel } from './UploadFailedPanel';

/**
 * Crop-photo dialog with its two states from frame 3f: the cropper, and "Upload failed".
 * @param {object} props
 * @param {boolean} props.isOpen
 * @param {'crop'|'failed'} props.stage
 * @param {{ src: string, width: number, height: number } | null} props.image
 * @param {object} props.config            crop settings, see PhotoCropForm
 * @param {boolean} props.isSaving
 * @param {(rect: object) => void} props.onSave
 * @param {() => void} props.onRetry
 * @param {() => void} props.onCancel
 * @param {import('react').RefObject<HTMLElement>} [props.returnFocusRef]  focus target after closing
 * @param {Record<string, string>} props.labels
 */
export function CropPhotoDialog({
  isOpen,
  stage,
  image,
  config,
  isSaving,
  onSave,
  onRetry,
  onCancel,
  returnFocusRef,
  labels,
}) {
  const titleId = useId();
  const descriptionId = useId();
  const isFailed = stage === CROP_DIALOG_STAGES.FAILED;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onCancel}
      labelledBy={titleId}
      describedBy={descriptionId}
      contentKey={stage}
      returnFocusRef={returnFocusRef}
    >
      <div className="flex flex-col gap-5 p-8">
        <header className="flex flex-col gap-4.5 text-center">
          <h2 id={titleId} className="text-dialog-title font-bold text-content">
            {isFailed ? labels.failedTitle : labels.title}
          </h2>
          <p
            id={descriptionId}
            className="px-4 text-caption leading-4.25 tracking-copy text-content-muted"
          >
            {isFailed ? labels.failedHint : labels.hint}
          </p>
        </header>

        {isFailed && (
          <>
            <UploadFailedPanel label={labels.failedTitle} />
            <DialogActions
              cancelLabel={labels.cancel}
              onCancel={onCancel}
              confirmLabel={labels.retry}
              onConfirm={onRetry}
              isLoading={isSaving}
            />
          </>
        )}

        {!isFailed && image && (
          <PhotoCropForm
            image={image}
            config={config}
            isSaving={isSaving}
            onSave={onSave}
            onCancel={onCancel}
            labels={labels}
          />
        )}
      </div>
    </Modal>
  );
}
