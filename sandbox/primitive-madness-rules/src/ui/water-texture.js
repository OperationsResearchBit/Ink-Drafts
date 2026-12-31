/* System: water-texture. Standalone procedural water texture for the sandbox. */

import { fbm } from './noise.js';

export function renderWaterTexture(ctx, width, height, time = 0) {
  if (!ctx || typeof ctx.createImageData !== 'function'
      || typeof ctx.putImageData !== 'function') {
    throw new TypeError('a 2D canvas context is required');
  }
  if (!Number.isInteger(width) || width < 1
      || !Number.isInteger(height) || height < 1) {
    throw new RangeError('width and height must be positive integers');
  }
  if (!Number.isFinite(time)) throw new TypeError('time must be finite');

  const image = ctx.createImageData(width, height);
  const pixels = image.data;

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const nx = x / Math.max(1, width - 1) - 0.5;
      const ny = y / Math.max(1, height - 1) - 0.5;
      const distance = Math.sqrt(nx * nx + ny * ny);
      const noise = fbm(nx * 7 + time * 0.0015, ny * 7 - time * 0.001);
      const wave = Math.sin((ny * 14 + noise * 3 + time * 0.012) * Math.PI) * 0.5 + 0.5;
      const depth = Math.max(0, Math.min(1, 1 - distance * 1.35));
      const shimmer = Math.max(0, Math.min(1, wave * 0.62 + noise * 0.38));

      const index = (y * width + x) * 4;
      pixels[index] = Math.round(17 + 12 * shimmer + 5 * depth);
      pixels[index + 1] = Math.round(54 + 47 * shimmer + 22 * depth);
      pixels[index + 2] = Math.round(72 + 66 * shimmer + 33 * depth);
      pixels[index + 3] = 255;
    }
  }

  // Upload once, after the full frame has been populated.
  ctx.putImageData(image, 0, 0);
  return image;
}
