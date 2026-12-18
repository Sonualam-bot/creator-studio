import { useRef } from 'react';
import { KEYS, PERCENT } from '@/utils/constants';
import { cn } from '@/utils/cn';
import { clampOffset, getDisplaySize, VIEWPORT_UNIT } from '@/utils/image';

/** The viewport is the unit of measure: offsets and sizes are fractions of its width. */
const VIEWPORT = VIEWPORT_UNIT;
const HALF = 0.5;

const ARROW_KEY_DIRECTIONS = Object.freeze({
  [KEYS.ARROW_LEFT]: Object.freeze({ x: -1, y: 0 }),
  [KEYS.ARROW_RIGHT]: Object.freeze({ x: 1, y: 0 }),
  [KEYS.ARROW_UP]: Object.freeze({ x: 0, y: -1 }),
  [KEYS.ARROW_DOWN]: Object.freeze({ x: 0, y: 1 }),
});

const toPercent = (fraction) => `${fraction * PERCENT}%`;

/**
 * Square viewport showing an image under a circular crop guide. Controlled: the parent owns
 * zoom and offset (offset is a fraction of the viewport width, so it works at any rendered size).
 * Drag to pan, or focus it and use the arrow keys.
 * @param {object} props
 * @param {string} props.src
 * @param {{ width: number, height: number }} props.imageSize   natural size of the image
 * @param {number} props.zoom
 * @param {{ x: number, y: number }} props.offset
 * @param {number} props.cropRatio                     crop circle diameter / viewport width
 * @param {(offset: { x: number, y: number }) => void} props.onOffsetChange
 * @param {string} props.label                         accessible description of the control
 * @param {number} props.keyboardStepPx
 */
export function ImageCropper({
  src,
  imageSize,
  zoom,
  offset,
  cropRatio,
  onOffsetChange,
  label,
  keyboardStepPx,
  className,
}) {
  const dragRef = useRef(null);
  const geometry = { image: imageSize, viewportSize: VIEWPORT, zoom, cropSize: cropRatio };
  const display = getDisplaySize(imageSize, VIEWPORT, zoom);

  const moveBy = (dx, dy, width) =>
    onOffsetChange(clampOffset({ x: offset.x + dx / width, y: offset.y + dy / width }, geometry));

  const handlePointerDown = (event) => {
    event.currentTarget.setPointerCapture?.(event.pointerId);
    dragRef.current = { x: event.clientX, y: event.clientY };
  };

  const handlePointerMove = (event) => {
    if (!dragRef.current) return;
    const { width } = event.currentTarget.getBoundingClientRect();
    if (!width) return;
    moveBy(event.clientX - dragRef.current.x, event.clientY - dragRef.current.y, width);
    dragRef.current = { x: event.clientX, y: event.clientY };
  };

  const endDrag = () => {
    dragRef.current = null;
  };

  const handleKeyDown = (event) => {
    const direction = ARROW_KEY_DIRECTIONS[event.key];
    if (!direction) return;
    event.preventDefault();
    const { width } = event.currentTarget.getBoundingClientRect();
    if (!width) return;
    moveBy(direction.x * keyboardStepPx, direction.y * keyboardStepPx, width);
  };

  return (
    <div
      role="application"
      aria-roledescription="image cropper"
      aria-label={label}
      tabIndex={0}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onKeyDown={handleKeyDown}
      className={cn(
        'relative aspect-square w-full cursor-grab touch-none overflow-hidden rounded-xl bg-surface-sunken select-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:outline-none active:cursor-grabbing',
        className,
      )}
    >
      {/* Inline styles: positions are computed at runtime from zoom and offset, not design values. */}
      <img
        src={src}
        alt=""
        draggable={false}
        className="pointer-events-none absolute max-w-none"
        style={{
          width: toPercent(display.width),
          height: toPercent(display.height),
          left: toPercent(HALF + offset.x - display.width * HALF),
          top: toPercent(HALF + offset.y - display.height * HALF),
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-content-inverse"
        style={{ width: toPercent(cropRatio) }}
      />
    </div>
  );
}
