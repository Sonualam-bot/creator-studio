import { useState } from 'react';
import { ImageIcon } from '@/components/icons';
import { ImageCropper, Slider } from '@/components/ui';
import { clampOffset, getSourceCropRect, VIEWPORT_UNIT } from '@/utils/image';
import { DialogActions } from './DialogActions';

const CENTER = Object.freeze({ x: 0, y: 0 });

/**
 * Cropper, zoom slider and actions. Zoom and position are local UI state; on save the parent
 * receives the crop rectangle in source-image pixels.
 * @param {object} props
 * @param {{ src: string, width: number, height: number }} props.image
 * @param {{ CROP_CIRCLE_RATIO: number, ZOOM_MIN: number, ZOOM_MAX: number, ZOOM_STEP: number, KEYBOARD_PAN_STEP_PX: number }} props.config
 * @param {boolean} props.isSaving
 * @param {(rect: { x: number, y: number, size: number }) => void} props.onSave
 * @param {() => void} props.onCancel
 * @param {{ cropArea: string, zoom: string, cancel: string, save: string }} props.labels
 */
export function PhotoCropForm({ image, config, isSaving, onSave, onCancel, labels }) {
  const [zoom, setZoom] = useState(config.ZOOM_MIN);
  const [offset, setOffset] = useState(CENTER);
  const geometry = (nextZoom) => ({
    image,
    viewportSize: VIEWPORT_UNIT,
    zoom: nextZoom,
    cropSize: config.CROP_CIRCLE_RATIO,
  });

  const handleZoomChange = (nextZoom) => {
    setZoom(nextZoom);
    setOffset((current) => clampOffset(current, geometry(nextZoom)));
  };

  const handleSave = () => onSave(getSourceCropRect({ ...geometry(zoom), offset }));

  return (
    <>
      <ImageCropper
        src={image.src}
        imageSize={image}
        zoom={zoom}
        offset={offset}
        cropRatio={config.CROP_CIRCLE_RATIO}
        onOffsetChange={setOffset}
        label={labels.cropArea}
        keyboardStepPx={config.KEYBOARD_PAN_STEP_PX}
      />
      <Slider
        label={labels.zoom}
        value={zoom}
        min={config.ZOOM_MIN}
        max={config.ZOOM_MAX}
        step={config.ZOOM_STEP}
        onChange={handleZoomChange}
        startIcon={<ImageIcon className="size-3.5" />}
        endIcon={<ImageIcon className="size-4.5" />}
      />
      <DialogActions
        cancelLabel={labels.cancel}
        onCancel={onCancel}
        confirmLabel={labels.save}
        onConfirm={handleSave}
        isLoading={isSaving}
      />
    </>
  );
}
