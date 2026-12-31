/* System: ink-stroke. Multi-point smoothed stroke with tapered layered rendering. */

function validatePoint(x, y) {
  if (!Number.isFinite(x) || !Number.isFinite(y)) {
    throw new TypeError('stroke coordinates must be finite numbers');
  }
}

export class InkStroke {
  constructor(ctx) {
    if (!ctx || typeof ctx.beginPath !== 'function' || typeof ctx.stroke !== 'function') {
      throw new TypeError('a 2D canvas context is required');
    }
    this.ctx = ctx;
    this.points = [];
  }

  begin(x, y) {
    validatePoint(x, y);
    this.points = [{ x, y }];
  }

  extend(x, y) {
    validatePoint(x, y);
    if (this.points.length === 0) {
      this.begin(x, y);
      return;
    }
    this.points.push({ x, y });
  }

  drawTapered(baseWidth = 4, strokeStyle) {
    if (!Number.isFinite(baseWidth) || baseWidth <= 0) {
      throw new RangeError('baseWidth must be a positive finite number');
    }
    if (strokeStyle !== undefined && typeof strokeStyle !== 'string') {
      throw new TypeError('strokeStyle must be a string when provided');
    }
    if (this.points.length < 2) return false;

    const { ctx, points } = this;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (strokeStyle !== undefined) ctx.strokeStyle = strokeStyle;

    for (let layer = 0; layer < 3; layer += 1) {
      ctx.lineWidth = baseWidth * (1 - layer * 0.3);
      ctx.globalAlpha = 0.45 + layer * 0.25;
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);

      for (let index = 1; index < points.length - 1; index += 1) {
        const current = points[index];
        const next = points[index + 1];
        const midX = (current.x + next.x) / 2;
        const midY = (current.y + next.y) / 2;
        ctx.quadraticCurveTo(current.x, current.y, midX, midY);
      }

      // The final point is explicit; without this line a two-point stroke
      // and the last segment of longer strokes are silently omitted.
      const last = points[points.length - 1];
      ctx.lineTo(last.x, last.y);
      ctx.stroke();
    }

    ctx.restore();
    return true;
  }
}
