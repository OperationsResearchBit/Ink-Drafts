export class EaselButton {
  constructor({ x, y, w, h, label, onClick, active = false }) {
    for (const [name, value] of Object.entries({ x, y, w, h })) {
      if (!Number.isFinite(value)) throw new RangeError(`${name} must be finite`);
    }
    if (w <= 0 || h <= 0) throw new RangeError("button width and height must be positive");
    if (typeof label !== "string" || !label.trim()) throw new TypeError("button label is required");
    if (onClick !== undefined && typeof onClick !== "function") throw new TypeError("onClick must be a function");
    this.x = x; this.y = y; this.w = w; this.h = h;
    this.label = label; this.onClick = onClick; this.active = Boolean(active);
  }
  contains(px, py) {
    return Number.isFinite(px) && Number.isFinite(py) &&
      px >= this.x && px <= this.x + this.w &&
      py >= this.y && py <= this.y + this.h;
  }
  draw(ctx) {
    if (!ctx || typeof ctx.fillText !== "function") throw new TypeError("a 2D canvas context is required");
    ctx.save();
    try {
      ctx.beginPath();
      if (typeof ctx.roundRect === "function") ctx.roundRect(this.x, this.y, this.w, this.h, 14);
      else ctx.rect(this.x, this.y, this.w, this.h);
      ctx.fillStyle = this.active ? "rgba(30,50,70,0.85)" : "rgba(20,35,52,0.72)";
      ctx.fill();
      ctx.strokeStyle = "rgba(230,220,200,0.75)";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = "#f2e9d8";
      ctx.font = '600 15px "Segoe Print", "Comic Sans MS", cursive';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(this.label, this.x + this.w / 2, this.y + this.h / 2);
    } finally {
      ctx.restore();
    }
  }
}

export class EaselBar {
  constructor(canvas, actions = {}) {
    if (!canvas || typeof canvas.getContext !== "function" || typeof canvas.addEventListener !== "function") {
      throw new TypeError("canvas element is required");
    }
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    if (!this.ctx) throw new Error("2D canvas context is unavailable");
    this.actions = actions;
    this.buttons = [
      new EaselButton({ x: 24, y: 24, w: 150, h: 44, label: "Infantry", onClick: () => actions.train?.("infantry") }),
      new EaselButton({ x: 186, y: 24, w: 150, h: 44, label: "Cavalry", onClick: () => actions.train?.("cavalry") }),
      new EaselButton({ x: 348, y: 24, w: 160, h: 44, label: "Artillery", onClick: () => actions.train?.("artillery") }),
      new EaselButton({ x: 520, y: 24, w: 150, h: 44, label: "Attack", onClick: () => actions.attack?.() }),
      new EaselButton({ x: 682, y: 24, w: 150, h: 44, label: "Alliance", onClick: () => actions.alliance?.() }),
      new EaselButton({ x: 844, y: 24, w: 140, h: 44, label: "Save", onClick: () => actions.save?.() }),
    ];
    this.handlePointer = event => this.onPointer(event);
    canvas.addEventListener("pointerdown", this.handlePointer);
  }
  onPointer(event) {
    const rect = this.canvas.getBoundingClientRect();
    if (!rect || rect.width <= 0 || rect.height <= 0) return false;
    const px = (event.clientX - rect.left) * (this.canvas.width / rect.width);
    const py = (event.clientY - rect.top) * (this.canvas.height / rect.height);
    for (const button of this.buttons) {
      if (button.contains(px, py)) {
        button.onClick?.();
        return true;
      }
    }
    return false;
  }
  draw() {
    for (const button of this.buttons) button.draw(this.ctx);
  }
  destroy() {
    this.canvas.removeEventListener?.("pointerdown", this.handlePointer);
  }
}
