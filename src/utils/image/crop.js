/**
 * Pure geometry for a square viewport showing an image that the user pans and zooms under a
 * circular crop mask. Units are free: pass the viewport as 1 and offsets as fractions of it, or
 * use pixels throughout. Only the source crop rect is in source-image pixels.
 */

const HALVES = 2;

/** Use as viewportSize to work in fractions of the viewport, independent of rendered size. */
export const VIEWPORT_UNIT = 1;

/** Scale at zoom 1 so the image covers the whole viewport (CSS object-fit: cover). */
export const getCoverScale = (image, viewportSize) =>
  viewportSize / Math.min(image.width, image.height);

/** Rendered image size at a given zoom. */
export const getDisplaySize = (image, viewportSize, zoom) => {
  const scale = getCoverScale(image, viewportSize) * zoom;
  return { width: image.width * scale, height: image.height * scale };
};

/**
 * Keep the image covering the crop circle: the offset from centre may not exceed half the
 * difference between the rendered image and the crop diameter.
 */
export function clampOffset(offset, { image, viewportSize, zoom, cropSize }) {
  const display = getDisplaySize(image, viewportSize, zoom);
  const maxX = Math.max(0, (display.width - cropSize) / HALVES);
  const maxY = Math.max(0, (display.height - cropSize) / HALVES);
  return {
    x: Math.min(maxX, Math.max(-maxX, offset.x)),
    y: Math.min(maxY, Math.max(-maxY, offset.y)),
  };
}

/**
 * The square area of the source image under the crop circle.
 * @returns {{ x: number, y: number, size: number }} in source-image pixels
 */
export function getSourceCropRect({ image, viewportSize, zoom, offset, cropSize }) {
  const scale = getCoverScale(image, viewportSize) * zoom;
  const display = getDisplaySize(image, viewportSize, zoom);
  return {
    x: (display.width / HALVES - offset.x - cropSize / HALVES) / scale,
    y: (display.height / HALVES - offset.y - cropSize / HALVES) / scale,
    size: cropSize / scale,
  };
}
