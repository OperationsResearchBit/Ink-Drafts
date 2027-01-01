import test from "node:test";
import assert from "node:assert/strict";
import { MapViewport, calculateZoomTransform, clampScale } from "../src/ui/map-viewport.js";

test("clamps zoom to the documented bounds", () => {
  assert.equal(clampScale(0.1), 0.72);
  assert.equal(clampScale(4), 2.25);
  assert.equal(clampScale(1.4), 1.4);
});

test("rejects non-finite or invalid zoom parameters", () => {
  assert.throws(() => clampScale(Number.NaN), /finite/);
  assert.throws(() => clampScale(1, 2, 1), /ordered/);
  assert.throws(() => calculateZoomTransform({ scale: 1, x: 0, y: 0 }, -1, 10, 10, 50, 50), /positive/);
});

test("zoom preserves the board point under the pointer", () => {
  const before = { scale: 1, x: 12, y: -8 };
  const anchor = { x: 130, y: 90 };
  const center = { x: 100, y: 80 };
  const after = calculateZoomTransform(before, 1.5, anchor.x, anchor.y, center.x, center.y);
  const boardPointX = (anchor.x - center.x - before.x) / before.scale;
  const boardPointY = (anchor.y - center.y - before.y) / before.scale;
  const beforeX = center.x + before.x + boardPointX * before.scale;
  const beforeY = center.y + before.y + boardPointY * before.scale;
  const afterX = center.x + after.x + boardPointX * after.scale;
  const afterY = center.y + after.y + boardPointY * after.scale;
  assert.ok(Math.abs(beforeX - afterX) < 1e-9);
  assert.ok(Math.abs(beforeY - afterY) < 1e-9);
});

test("zoom transform remains bounded near maximum scale", () => {
  const after = calculateZoomTransform({ scale: 2, x: 0, y: 0 }, 10, 100, 100, 100, 100);
  assert.equal(after.scale, 2.25);
});


class FakeRoot {
  constructor() {
    this.listeners = new Map();
    this.style = {};
    this.classes = new Set();
    this.classList = {
      add: (name) => this.classes.add(name),
      remove: (name) => this.classes.delete(name),
    };
    this.clientWidth = 400;
    this.clientHeight = 300;
    this.captured = new Set();
    this.ownerDocument = {
      fullscreenElement: null,
      exitFullscreen: async () => { this.ownerDocument.fullscreenElement = null; },
    };
  }
  addEventListener(type, callback) {
    if (!this.listeners.has(type)) this.listeners.set(type, new Set());
    this.listeners.get(type).add(callback);
  }
  removeEventListener(type, callback) { this.listeners.get(type)?.delete(callback); }
  dispatch(type, event) {
    for (const callback of this.listeners.get(type) ?? []) callback(event);
  }
  setPointerCapture(id) { this.captured.add(id); }
  hasPointerCapture(id) { return this.captured.has(id); }
  releasePointerCapture(id) { this.captured.delete(id); }
  getBoundingClientRect() { return { left: 10, top: 20 }; }
  async requestFullscreen() { this.ownerDocument.fullscreenElement = this; }
}

function createViewport(options = {}) {
  const root = new FakeRoot();
  const board = { style: {} };
  return { root, board, viewport: new MapViewport(root, board, options) };
}

test("pointer panning captures the primary pointer and releases it on pointerup", () => {
  const { root, board, viewport } = createViewport();
  let prevented = false;
  root.dispatch("pointerdown", {
    pointerId: 7, clientX: 100, clientY: 80, isPrimary: true, button: 0,
    preventDefault() { prevented = true; },
  });
  assert.equal(prevented, true);
  assert.equal(root.hasPointerCapture(7), true);
  assert.equal(root.classes.has("is-panning"), true);
  root.dispatch("pointermove", { pointerId: 7, clientX: 130, clientY: 95 });
  assert.equal(board.style.transform, "translate3d(30px, 15px, 0) scale(1)");
  root.dispatch("pointerup", { pointerId: 7 });
  assert.equal(root.hasPointerCapture(7), false);
  assert.equal(root.classes.has("is-panning"), false);
  viewport.destroy();
});

test("pointer cancellation and lost capture both end the drag safely", () => {
  for (const endEvent of ["pointercancel", "lostpointercapture"]) {
    const { root, viewport } = createViewport();
    root.dispatch("pointerdown", {
      pointerId: 9, clientX: 10, clientY: 20, isPrimary: true, button: 0,
      preventDefault() {},
    });
    if (endEvent === "lostpointercapture") root.captured.delete(9);
    root.dispatch(endEvent, { pointerId: 9 });
    assert.equal(root.classes.has("is-panning"), false);
    assert.equal(root.hasPointerCapture(9), false);
    viewport.destroy();
  }
});

test("wheel zoom rejects malformed coordinates and prevents default for valid input", () => {
  const { root, viewport } = createViewport();
  let prevented = false;
  root.dispatch("wheel", {
    deltaY: Number.NaN, clientX: 200, clientY: 150,
    preventDefault() { prevented = true; },
  });
  assert.equal(prevented, false);
  assert.equal(viewport.state.scale, 1);
  root.dispatch("wheel", {
    deltaY: -100, clientX: 210, clientY: 170,
    preventDefault() { prevented = true; },
  });
  assert.equal(prevented, true);
  assert.ok(viewport.state.scale > 1);
  viewport.destroy();
});

test("destroy releases pointer capture, removes listeners and restores inline styles", () => {
  const { root, board, viewport } = createViewport();
  root.dispatch("pointerdown", {
    pointerId: 11, clientX: 10, clientY: 20, isPrimary: true, button: 0,
    preventDefault() {},
  });
  viewport.destroy();
  assert.equal(root.hasPointerCapture(11), false);
  assert.equal(root.classes.has("is-panning"), false);
  assert.equal(root.style.touchAction, "");
  assert.equal(board.style.transform, "");
  assert.ok([...root.listeners.values()].every((listeners) => listeners.size === 0));
  assert.throws(() => viewport.reset(), /has been destroyed/);
});

test("fullscreen toggles when supported and safely returns false when unavailable", async () => {
  const { root, viewport } = createViewport();
  assert.equal(await viewport.toggleFullscreen(), true);
  assert.equal(root.ownerDocument.fullscreenElement, root);
  assert.equal(await viewport.toggleFullscreen(), true);
  assert.equal(root.ownerDocument.fullscreenElement, null);
  viewport.destroy();
  const unsupported = createViewport();
  unsupported.root.requestFullscreen = undefined;
  assert.equal(await unsupported.viewport.toggleFullscreen(), false);
  unsupported.viewport.destroy();
});

test("constructor rejects invalid zoom bounds", () => {
  const root = new FakeRoot();
  assert.throws(() => new MapViewport(root, { style: {} }, { minimum: 2, maximum: 1 }), /ordered/);
});
