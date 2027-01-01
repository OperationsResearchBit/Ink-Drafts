export function clampScale(value, minimum = 0.72, maximum = 2.25) {
  if (![value, minimum, maximum].every(Number.isFinite) || minimum <= 0 || maximum < minimum) {
    throw new RangeError("Scale values must be finite, positive and ordered.");
  }
  return Math.min(maximum, Math.max(minimum, value));
}

export function calculateZoomTransform(state, factor, anchorX, anchorY, centerX, centerY, minimum = 0.72, maximum = 2.25) {
  if (!state || ![state.scale, state.x, state.y, factor, anchorX, anchorY, centerX, centerY].every(Number.isFinite)) {
    throw new TypeError("Zoom state and coordinates must be finite numbers.");
  }
  if (state.scale <= 0 || factor <= 0) throw new RangeError("Scale and zoom factor must be positive.");
  const nextScale = clampScale(state.scale * factor, minimum, maximum);
  const ratio = nextScale / state.scale;
  const relativeX = anchorX - centerX;
  const relativeY = anchorY - centerY;
  return Object.freeze({
    scale: nextScale,
    x: relativeX - (relativeX - state.x) * ratio,
    y: relativeY - (relativeY - state.y) * ratio,
  });
}

export class MapViewport {
  constructor(root, board, options = {}) {
    if (!root || !board || typeof root.addEventListener !== "function" || !board.style) {
      throw new TypeError("MapViewport requires a DOM root and board element.");
    }
    this.root = root;
    this.board = board;
    this.minimum = options.minimum ?? 0.72;
    this.maximum = options.maximum ?? 2.25;
    clampScale(1, this.minimum, this.maximum);
    this.state = { scale: 1, x: 0, y: 0 };
    this.pointerId = null;
    this.lastPointer = null;
    this.destroyed = false;
    this.root.style.touchAction = "none";
    this.board.style.transformOrigin = "center center";

    this.onPointerDown = this.onPointerDown.bind(this);
    this.onPointerMove = this.onPointerMove.bind(this);
    this.onPointerUp = this.onPointerUp.bind(this);
    this.onPointerCancel = this.onPointerCancel.bind(this);
    this.onLostPointerCapture = this.onLostPointerCapture.bind(this);
    this.onWheel = this.onWheel.bind(this);

    root.addEventListener("pointerdown", this.onPointerDown);
    root.addEventListener("pointermove", this.onPointerMove);
    root.addEventListener("pointerup", this.onPointerUp);
    root.addEventListener("pointercancel", this.onPointerCancel);
    root.addEventListener("lostpointercapture", this.onLostPointerCapture);
    root.addEventListener("wheel", this.onWheel, { passive: false });
    this.applyTransform();
  }

  assertActive() {
    if (this.destroyed) throw new Error("The board viewport has been destroyed.");
  }

  applyTransform() {
    const { x, y, scale } = this.state;
    this.board.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
  }

  onPointerDown(event) {
    if (this.destroyed || this.pointerId !== null || event.isPrimary === false || event.button !== 0) return;
    this.pointerId = event.pointerId;
    this.lastPointer = { x: event.clientX, y: event.clientY };
    try {
      this.root.setPointerCapture?.(event.pointerId);
    } catch {
      this.pointerId = null;
      this.lastPointer = null;
      return;
    }
    this.root.classList.add("is-panning");
    event.preventDefault();
  }

  onPointerMove(event) {
    if (this.pointerId === null || event.pointerId !== this.pointerId || !this.lastPointer) return;
    this.state.x += event.clientX - this.lastPointer.x;
    this.state.y += event.clientY - this.lastPointer.y;
    this.lastPointer = { x: event.clientX, y: event.clientY };
    this.applyTransform();
  }

  finishPointer(event, releaseCapture) {
    if (this.pointerId === null || (event && event.pointerId !== this.pointerId)) return;
    const pointerId = this.pointerId;
    this.pointerId = null;
    this.lastPointer = null;
    this.root.classList.remove("is-panning");
    if (releaseCapture) {
      try {
        if (this.root.hasPointerCapture?.(pointerId)) this.root.releasePointerCapture(pointerId);
      } catch {
        // Capture may already have been released by the browser.
      }
    }
  }

  onPointerUp(event) {
    this.finishPointer(event, true);
  }

  onPointerCancel(event) {
    this.finishPointer(event, true);
  }

  onLostPointerCapture(event) {
    this.finishPointer(event, false);
  }

  onWheel(event) {
    if (this.destroyed || ![event.deltaY, event.clientX, event.clientY].every(Number.isFinite)) return;
    event.preventDefault();
    const bounds = this.root.getBoundingClientRect();
    const next = calculateZoomTransform(
      this.state,
      Math.exp(-event.deltaY * 0.0015),
      event.clientX - bounds.left,
      event.clientY - bounds.top,
      this.root.clientWidth / 2,
      this.root.clientHeight / 2,
      this.minimum,
      this.maximum,
    );
    this.state = { ...next };
    this.applyTransform();
  }

  zoomBy(factor) {
    this.assertActive();
    const next = calculateZoomTransform(
      this.state,
      factor,
      this.root.clientWidth / 2,
      this.root.clientHeight / 2,
      this.root.clientWidth / 2,
      this.root.clientHeight / 2,
      this.minimum,
      this.maximum,
    );
    this.state = { ...next };
    this.applyTransform();
    return Object.freeze({ ...this.state });
  }

  reset() {
    this.assertActive();
    this.state = { scale: 1, x: 0, y: 0 };
    this.applyTransform();
    return Object.freeze({ ...this.state });
  }

  async toggleFullscreen() {
    this.assertActive();
    const doc = this.root.ownerDocument;
    try {
      if (doc.fullscreenElement === this.root) {
        if (typeof doc.exitFullscreen !== "function") return false;
        await doc.exitFullscreen();
      } else {
        if (typeof this.root.requestFullscreen !== "function") return false;
        await this.root.requestFullscreen();
      }
      return true;
    } catch {
      return false;
    }
  }

  destroy() {
    if (this.destroyed) return;
    this.finishPointer(null, true);
    this.root.removeEventListener("pointerdown", this.onPointerDown);
    this.root.removeEventListener("pointermove", this.onPointerMove);
    this.root.removeEventListener("pointerup", this.onPointerUp);
    this.root.removeEventListener("pointercancel", this.onPointerCancel);
    this.root.removeEventListener("lostpointercapture", this.onLostPointerCapture);
    this.root.removeEventListener("wheel", this.onWheel);
    this.root.classList.remove("is-panning");
    this.root.style.touchAction = "";
    this.board.style.transform = "";
    this.destroyed = true;
  }
}
