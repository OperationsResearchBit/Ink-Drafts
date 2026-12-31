/* System: noise. Deterministic 2D value noise and fractional Brownian motion. */

function hash2d(x, y) {
  let value = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263);
  value = Math.imul(value ^ (value >>> 13), 1274126177);
  return ((value ^ (value >>> 16)) >>> 0) / 4294967295;
}

function smooth(t) {
  return t * t * (3 - 2 * t);
}

export function valueNoise(x, y) {
  if (!Number.isFinite(x) || !Number.isFinite(y)) {
    throw new TypeError('noise coordinates must be finite');
  }
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const tx = smooth(x - x0);
  const ty = smooth(y - y0);

  const a = hash2d(x0, y0);
  const b = hash2d(x0 + 1, y0);
  const c = hash2d(x0, y0 + 1);
  const d = hash2d(x0 + 1, y0 + 1);
  const top = a + (b - a) * tx;
  const bottom = c + (d - c) * tx;
  return top + (bottom - top) * ty;
}

export function fbm(x, y, { octaves = 4, lacunarity = 2, gain = 0.5 } = {}) {
  if (!Number.isInteger(octaves) || octaves < 1 || octaves > 12) {
    throw new RangeError('octaves must be an integer from 1 to 12');
  }
  if (!Number.isFinite(lacunarity) || lacunarity <= 0
      || !Number.isFinite(gain) || gain <= 0) {
    throw new RangeError('lacunarity and gain must be positive finite numbers');
  }

  let amplitude = 1;
  let frequency = 1;
  let total = 0;
  let amplitudeSum = 0;
  for (let octave = 0; octave < octaves; octave += 1) {
    total += valueNoise(x * frequency, y * frequency) * amplitude;
    amplitudeSum += amplitude;
    frequency *= lacunarity;
    amplitude *= gain;
  }
  return total / amplitudeSum;
}
