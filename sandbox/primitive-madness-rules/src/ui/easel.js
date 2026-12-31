/* System: easel-ui. Canvas command buttons for the isolated rules sandbox. */

export class EaselButton {
  constructor({ x, y, w, h, label, onClick, active = false }) {
    for (const [name, value] of Object.entries({ x, y, w, h })) {
      if (!Number.isFinite(value)) throw new TypeError(name + ' must be finite');
    }
    if (w <= 0 || h <= 0) throw new RangeError('button width and height must be positive');
    if (typeof label !== 'string' || label.length === 0) {
      throw new TypeError('button label must be a non-empty string');
    }
    if (onClick !== undefined && typeof onClick !== 'function') {
      throw new TypeError('onClick must be a function when provided');
    }
    Object.assign(this, { x, y, w, h, label, onClick, active: Boolean(active) });
  }

  contains(px, py) {
    return px >= this.x && px <= this.x + this.w
      && py >= this.y && py <= this.y + this.h;
  }

  draw(ctx, focused = false) {
    if (!ctx) throw new TypeError('a 2D canvas context is required');
    ctx.save();
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(this.x, this.y, this.w, this.h, 14);
    } else {
      ctx.rect(this.x, this.y, this.w, this.h);
    }
    ctx.fillStyle = this.active
      ? 'rgba(30,50,70,0.9)'
      : 'rgba(20,35,52,0.62)';
    ctx.fill();
    ctx.strokeStyle = focused ? '#f0c86c' : 'rgba(230,220,200,0.6)';
    ctx.lineWidth = focused ? 3 : 2;
    ctx.stroke();
    ctx.fillStyle = '#f2e9d8';
    ctx.font = '600 15px "Segoe Print", "Comic Sans MS", cursive';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(this.label, this.x + this.w / 2, this.y + this.h / 2);
    ctx.restore();
  }
}

export class EaselCommandDisplay {
  constructor(canvas, handlers = {}) {
    if (!canvas || typeof canvas.getContext !== 'function') {
      throw new TypeError('canvas with getContext() is required');
    }
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    if (!this.ctx) throw new Error('could not acquire a 2D canvas context');
    if (!handlers || typeof handlers !== 'object') {
      throw new TypeError('handlers must be an object');
    }

    this.buttons = [
      new EaselButton({
        x: 24, y: 24, w: 140, h: 44, label: 'Maneuver',
        onClick: () => handlers.setOrder?.('maneuver'),
      }),
      new EaselButton({
        x: 176, y: 24, w: 140, h: 44, label: 'Assault',
        onClick: () => handlers.setOrder?.('assault'),
      }),
      new EaselButton({
        x: 328, y: 24, w: 160, h: 44, label: 'Skirmish',
        onClick: () => handlers.setOrder?.('skirmish'),
      }),
      new EaselButton({
        x: 500, y: 24, w: 160, h: 44, label: 'End Order',
        onClick: () => handlers.endOrder?.(),
      }),
    ];
    this.focusIndex = 0;

    canvas.setAttribute?.('tabindex', '0');
    canvas.setAttribute?.('role', 'group');
    canvas.setAttribute?.('aria-label', 'Battle orders: Maneuver, Assault, Skirmish, End Order');
    canvas.addEventListener('pointerdown', event => this.onPointer(event));
    canvas.addEventListener('keydown', event => this.onKeyDown(event));
  }

  onPointer(event) {
    const rect = this.canvas.getBoundingClientRect();
    if (!rect || rect.width <= 0 || rect.height <= 0) return false;
    const px = (event.clientX - rect.left) * (this.canvas.width / rect.width);
    const py = (event.clientY - rect.top) * (this.canvas.height / rect.height);
    for (let index = 0; index < this.buttons.length; index += 1) {
      const button = this.buttons[index];
      if (button.contains(px, py)) {
        this.focusIndex = index;
        button.onClick?.();
        this.draw();
        return true;
      }
    }
    return false;
  }

  onKeyDown(event) {
    const last = this.buttons.length - 1;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      this.focusIndex = (this.focusIndex + 1) % this.buttons.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      this.focusIndex = (this.focusIndex + last) % this.buttons.length;
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault?.();
      this.buttons[this.focusIndex].onClick?.();
      return true;
    } else {
      return false;
    }
    event.preventDefault?.();
    this.draw();
    return true;
  }

  draw() {
    const { ctx, canvas } = this;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    this.buttons.forEach((button, index) => button.draw(ctx, index === this.focusIndex));
  }
}
