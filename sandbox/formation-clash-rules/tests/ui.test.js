import test from "node:test";
import assert from "node:assert/strict";
import { fbm } from "../src/ui/noise.js";
import { renderWaterTexture } from "../src/ui/water-texture.js";
import { InkStroke } from "../src/ui/ink-stroke.js";
import { EaselButton, EaselBar } from "../src/ui/easel.js";

function makeContext() {
  const calls = [];
  return {
    calls, globalAlpha: 1, lineWidth: 1,
    save() { calls.push(["save"]); },
    restore() { calls.push(["restore"]); },
    beginPath() { calls.push(["beginPath"]); },
    moveTo(x, y) { calls.push(["moveTo", x, y]); },
    lineTo(x, y) { calls.push(["lineTo", x, y]); },
    quadraticCurveTo(...args) { calls.push(["quadraticCurveTo", ...args]); },
    stroke() { calls.push(["stroke"]); },
    fill() { calls.push(["fill"]); },
    rect(...args) { calls.push(["rect", ...args]); },
    roundRect(...args) { calls.push(["roundRect", ...args]); },
    fillText(...args) { calls.push(["fillText", ...args]); },
    createImageData(w, h) { return { width: w, height: h, data: new Uint8ClampedArray(w * h * 4) }; },
    putImageData(image, x, y) { calls.push(["putImageData", image, x, y]); },
  };
}

test("fbm is deterministic and bounded", () => {
  const value = fbm(1.25, 2.5, 4);
  assert.equal(value, fbm(1.25, 2.5, 4));
  assert.ok(value >= 0 && value <= 1);
  assert.throws(() => fbm(0, 0, 0), RangeError);
});

test("water texture fills pixels and submits once", () => {
  const ctx = makeContext();
  const image = renderWaterTexture(ctx, 2, 2, 0.5);
  assert.equal(image.data.length, 16);
  assert.equal(image.data[0], 48);
  assert.equal(image.data[1], 72);
  assert.equal(ctx.calls.filter(call => call[0] === "putImageData").length, 1);
  assert.throws(() => renderWaterTexture(ctx, 0, 2), RangeError);
});

test("ink stroke draws the final segment and restores canvas state", () => {
  const ctx = makeContext();
  const stroke = new InkStroke(ctx);
  assert.throws(() => stroke.extend(2, 2), Error);
  stroke.begin(1, 1);
  stroke.extend(10, 12);
  stroke.extend(20, 25);
  stroke.drawTapered(5);
  const finalSegments = ctx.calls.filter(call => call[0] === "lineTo" && call[1] === 20 && call[2] === 25);
  assert.ok(finalSegments.length >= 1);
  assert.equal(ctx.calls.at(-1)[0], "restore");
});

test("Easel buttons hit-test and bar routes pointer events", () => {
  const ctx = makeContext();
  const button = new EaselButton({ x: 1, y: 2, w: 20, h: 10, label: "Go" });
  assert.equal(button.contains(5, 5), true);
  assert.equal(button.contains(30, 5), false);
  let trained = "";
  let pointerHandler;
  const listeners = new Map();
  const canvas = {
    width: 1024, height: 640,
    getContext: () => ctx,
    addEventListener: (name, handler) => { listeners.set(name, handler); pointerHandler = handler; },
    removeEventListener: name => listeners.delete(name),
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 1024, height: 640 }),
  };
  const bar = new EaselBar(canvas, { train: type => { trained = type; } });
  pointerHandler({ clientX: 50, clientY: 40 });
  assert.equal(trained, "infantry");
  bar.draw();
  assert.ok(ctx.calls.some(call => call[0] === "fillText" && call[1] === "Infantry"));
  bar.destroy();
  assert.equal(listeners.has("pointerdown"), false);
});
