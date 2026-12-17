import { clampOffset, getCoverScale, getSourceCropRect } from './crop';

const LANDSCAPE = { width: 800, height: 400 };
const VIEWPORT = 400;
const CROP = 300;

describe('image crop geometry', () => {
  it('scales the shorter side to cover the viewport', () => {
    expect(getCoverScale(LANDSCAPE, VIEWPORT)).toBe(1);
    expect(getCoverScale({ width: 200, height: 1000 }, VIEWPORT)).toBe(2);
  });

  it('crops the centre of the image when not panned', () => {
    const rect = getSourceCropRect({
      image: LANDSCAPE,
      viewportSize: VIEWPORT,
      zoom: 1,
      offset: { x: 0, y: 0 },
      cropSize: CROP,
    });
    expect(rect).toEqual({ x: 250, y: 50, size: 300 });
  });

  it('crops a smaller source area when zoomed in', () => {
    const rect = getSourceCropRect({
      image: LANDSCAPE,
      viewportSize: VIEWPORT,
      zoom: 2,
      offset: { x: 0, y: 0 },
      cropSize: CROP,
    });
    expect(rect.size).toBe(150);
    expect(rect.x + rect.size / 2).toBe(400);
  });

  it('moves the crop opposite to the pan direction', () => {
    const rect = getSourceCropRect({
      image: LANDSCAPE,
      viewportSize: VIEWPORT,
      zoom: 1,
      offset: { x: 100, y: 0 },
      cropSize: CROP,
    });
    expect(rect.x).toBe(150);
  });

  it('never lets the crop circle leave the image', () => {
    const context = { image: LANDSCAPE, viewportSize: VIEWPORT, zoom: 1, cropSize: CROP };
    expect(clampOffset({ x: 9999, y: 9999 }, context)).toEqual({ x: 250, y: 50 });
    expect(clampOffset({ x: -9999, y: -9999 }, context)).toEqual({ x: -250, y: -50 });
  });
});
