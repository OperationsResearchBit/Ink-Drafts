import test from 'node:test';
import assert from 'node:assert/strict';

import { EaselButton, EaselCommandDisplay } from '../src/ui/easel.js';
import { InkStroke } from '../src/ui/ink-stroke.js';
import { fbm, valueNoise } from '../src/ui/noise.js';
import { renderWaterTexture } from '../src/ui/water-texture.js';
import * as uiEntry from '../src/ui/index.js';

function makeContext() {
  const calls = { stroke: 0, lineTo: [], quadratic: 0, uploads: 0 };
  const ctx = {
    calls,
    save() {},
    restore() {},
    beginPath() {},
    roundRect() {},
    rect() {},
    fill() {},
    stroke() { calls.stroke += 1; },
    fillText() {},
    clearRect() {},
    moveTo() {},
    lineTo(x, y) { calls.lineTo.push([x, y]); },
    quadraticCurveTo() { calls.quadratic += 1; },
    createImageData(width, height) {
      return { width, height, data: new Uint8ClampedArray(width * height * 4) };
    },
    putImageData(image, x, y) {
      calls.uploads += 1;
      calls.image = image;
      calls.uploadAt = [x, y];
    },
  };
  return ctx;
}

function makeCanvas(ctx) {
  const listeners = {};
  const attributes = {};
  return {
    width: 680,
    height: 100,
    listeners,
    attributes,
    getContext: () => ctx,
    addEventListener: (name, fn) => { listeners[name] = fn; },
    setAttribute: (name, value) => { attributes[name] = value; },
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 340, height: 50 }),
  };
}

test('EaselButton validates dimensions and checks pointer bounds', () => {
  const button = new EaselButton({ x: 10, y: 20, w: 30, h: 40, label: 'Go' });
  assert.equal(button.contains(10, 20), true);
  assert.equal(button.contains(40, 60), true);
  assert.equal(button.contains(41, 60), false);
  assert.throws(() => new EaselButton({ x: 0, y: 0, w: -1, h: 3, label: 'Bad' }), /positive/);
});

test('EaselCommandDisplay scales pointer coordinates and supports keyboard control', () => {
  const ctx = makeContext();
  const canvas = makeCanvas(ctx);
  const calls = [];
  const display = new EaselCommandDisplay(canvas, {
    setOrder: order => calls.push(['order', order]),
    endOrder: () => calls.push(['end']),
  });
  assert.equal(canvas.attributes.tabindex, '0');
  assert.equal(canvas.attributes.role, 'group');

  // Screen coordinates are half the canvas coordinates: (47, 16) maps to (94, 32).
  assert.equal(canvas.listeners.pointerdown({ clientX: 47, clientY: 16 }), true);
  assert.deepEqual(calls, [['order', 'maneuver']]);

  assert.equal(canvas.listeners.keydown({
    key: 'ArrowRight',
    preventDefault() {},
  }), true);
  assert.equal(display.focusIndex, 1);
  assert.equal(canvas.listeners.keydown({
    key: 'Enter',
    preventDefault() {},
  }), true);
  assert.deepEqual(calls[1], ['order', 'assault']);

  display.draw();
  assert.equal(ctx.calls.stroke >= 4, true);
});

test('EaselCommandDisplay rejects missing 2D context and ignores zero-size viewports', () => {
  assert.throws(() => new EaselCommandDisplay({ getContext: () => null }), /2D canvas context/);
  const ctx = makeContext();
  const canvas = makeCanvas(ctx);
  canvas.getBoundingClientRect = () => ({ left: 0, top: 0, width: 0, height: 0 });
  const display = new EaselCommandDisplay(canvas, {});
  assert.equal(display.onPointer({ clientX: 10, clientY: 10 }), false);
});

test('InkStroke draws the final segment, including a two-point stroke', () => {
  const ctx = makeContext();
  const stroke = new InkStroke(ctx);
  stroke.begin(1, 2);
  stroke.extend(10, 20);
  assert.equal(stroke.drawTapered(), true);
  assert.equal(ctx.calls.stroke, 3);
  assert.deepEqual(ctx.calls.lineTo, [[10, 20], [10, 20], [10, 20]]);
});

test('InkStroke smooths intermediate points and validates draw width', () => {
  const ctx = makeContext();
  const stroke = new InkStroke(ctx);
  assert.equal(stroke.drawTapered(), false);
  stroke.begin(0, 0);
  stroke.extend(10, 10);
  stroke.extend(20, 0);
  assert.equal(stroke.drawTapered(6, '#000'), true);
  assert.equal(ctx.calls.quadratic, 3);
  assert.equal(ctx.calls.lineTo.length, 3);
  assert.throws(() => stroke.drawTapered(0), /positive/);
});

test('noise functions are deterministic and normalized', () => {
  assert.equal(valueNoise(2.25, 4.5), valueNoise(2.25, 4.5));
  assert.ok(valueNoise(-1.2, 8.7) >= 0 && valueNoise(-1.2, 8.7) <= 1);
  const first = fbm(0.1, 0.2);
  assert.equal(first, fbm(0.1, 0.2));
  assert.ok(first >= 0 && first <= 1);
  assert.throws(() => fbm(0, 0, { octaves: 0 }), /octaves/);
});

test('water renderer fills pixels and uploads one completed frame', () => {
  const ctx = makeContext();
  const image = renderWaterTexture(ctx, 8, 5, 12);
  assert.equal(ctx.calls.uploads, 1);
  assert.deepEqual(ctx.calls.uploadAt, [0, 0]);
  assert.equal(image.data.length, 8 * 5 * 4);
  assert.ok(image.data.some((value, index) => index % 4 !== 3 && value > 0));
  for (let index = 3; index < image.data.length; index += 4) {
    assert.equal(image.data[index], 255);
  }
});

test('water renderer validates dimensions and context', () => {
  assert.throws(() => renderWaterTexture({}, 8, 5), /2D canvas context/);
  assert.throws(() => renderWaterTexture(makeContext(), 0, 5), /positive integers/);
});

test('UI entry point exports canvas controls, stroke, and texture APIs', () => {
  for (const name of ['EaselButton', 'EaselCommandDisplay', 'InkStroke', 'fbm', 'renderWaterTexture']) {
    assert.equal(typeof uiEntry[name], 'function');
  }
});
