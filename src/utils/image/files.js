/**
 * Load an image file for previewing and cropping.
 * @param {File} file
 * @returns {Promise<{ src: string, width: number, height: number }>} src is an object URL;
 *   release it with URL.revokeObjectURL when done.
 */
export function loadImageFile(file) {
  return new Promise((resolve, reject) => {
    const src = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => resolve({ src, width: image.naturalWidth, height: image.naturalHeight });
    image.onerror = () => {
      URL.revokeObjectURL(src);
      reject(new Error('Could not read image'));
    };
    image.src = src;
  });
}

/**
 * Draw the cropped square of an image onto a canvas and export it as a data URL.
 * @param {string} src
 * @param {{ x: number, y: number, size: number }} rect   source-image pixels
 * @param {{ size: number, mimeType: string, quality: number }} output
 */
export function renderCroppedImage(src, rect, output) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = output.size;
      canvas.height = output.size;
      canvas
        .getContext('2d')
        .drawImage(image, rect.x, rect.y, rect.size, rect.size, 0, 0, output.size, output.size);
      resolve(canvas.toDataURL(output.mimeType, output.quality));
    };
    image.onerror = () => reject(new Error('Could not render image'));
    image.src = src;
  });
}
