import { fbm } from "./noise.js";
export function renderWaterTexture(ctx, width, height, time = 0) {
  if (!ctx || typeof ctx.createImageData !== "function" || typeof ctx.putImageData !== "function") {
    throw new TypeError("a 2D canvas context is required");
  }
  if (!Number.isSafeInteger(width) || width < 1 || !Number.isSafeInteger(height) || height < 1) {
    throw new RangeError("width and height must be positive safe integers");
  }
  if (!Number.isFinite(time)) throw new RangeError("time must be finite");
  const image = ctx.createImageData(width, height);
  const pixels = image.data;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const nx = x / width - 0.5;
      const ny = y / height - 0.5;
      const wetness = Math.max(0, 1 - Math.hypot(nx, ny) * 2.2);
      const noise = fbm(x * 0.008 + time * 0.02, y * 0.008, 4);
      const alpha = Math.floor(wetness * (0.15 + noise * 0.18) * 255);
      const index = (y * width + x) * 4;
      pixels[index] = 48;
      pixels[index + 1] = 72;
      pixels[index + 2] = 96;
      pixels[index + 3] = alpha;
    }
  }
  ctx.putImageData(image, 0, 0);
  return image;
}
