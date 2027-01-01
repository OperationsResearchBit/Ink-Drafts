import test from "node:test";
import assert from "node:assert/strict";
import { calculateZoomTransform, clampScale } from "../src/ui/map-viewport.js";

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
