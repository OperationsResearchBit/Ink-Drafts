function finitePoint(x, y) {
  if (!Number.isFinite(x) || !Number.isFinite(y)) throw new RangeError("stroke coordinates must be finite");
}
export class InkStroke {
  constructor(ctx) {
    if (!ctx || typeof ctx.beginPath !== "function" || typeof ctx.stroke !== "function") throw new TypeError("a 2D canvas context is required");
    this.ctx = ctx;
    this.points = [];
  }
  begin(x, y) {
    finitePoint(x, y);
    this.points = [{ x, y }];
  }
  extend(x, y) {
    finitePoint(x, y);
    if (this.points.length === 0) throw new Error("begin() must be called before extend()");
    this.points.push({ x, y });
    this.#drawPath();
  }
  #drawPath() {
    const ctx = this.ctx;
    const points = this.points;
    if (!points.length) return;
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    if (points.length === 1) {
      ctx.lineTo(points[0].x + 0.01, points[0].y + 0.01);
    } else if (points.length === 2) {
      ctx.lineTo(points[1].x, points[1].y);
    } else {
      for (let i = 1; i < points.length - 1; i += 1) {
        const midX = (points[i].x + points[i + 1].x) / 2;
        const midY = (points[i].y + points[i + 1].y) / 2;
        ctx.quadraticCurveTo(points[i].x, points[i].y, midX, midY);
      }
      const last = points[points.length - 1];
      ctx.lineTo(last.x, last.y);
    }
    ctx.stroke();
  }
  drawTapered(baseWidth = 4) {
    if (!Number.isFinite(baseWidth) || baseWidth <= 0) throw new RangeError("baseWidth must be positive and finite");
    if (!this.points.length) return;
    const ctx = this.ctx;
    ctx.save();
    try {
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (let layer = 0; layer < 3; layer += 1) {
        ctx.lineWidth = baseWidth * (1 - layer * 0.3);
        ctx.globalAlpha = 0.45 + layer * 0.25;
        this.#drawPath();
      }
    } finally {
      ctx.restore();
    }
  }
}
