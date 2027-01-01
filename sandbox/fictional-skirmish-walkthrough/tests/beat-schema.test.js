import test from "node:test";
import assert from "node:assert/strict";
import { SAMPLE_REPLAY_BEATS } from "../src/data/replay-beats.js";
import { validateBeats } from "../src/core/beat-schema.js";

function mutableSample() {
  return structuredClone(SAMPLE_REPLAY_BEATS);
}

test("validates and freezes the public sample replay", () => {
  const beats = validateBeats(SAMPLE_REPLAY_BEATS);
  assert.equal(beats.length, 6);
  assert.equal(beats[0].type, "setup");
  assert.equal(beats.at(-1).type, "recap");
  assert.equal(Object.isFrozen(beats), true);
  assert.equal(Object.isFrozen(beats[0].board.tokens[0]), true);
});

test("rejects private or hidden replay records", () => {
  const sample = mutableSample();
  sample[1].visibility = "hidden";
  assert.throws(() => validateBeats(sample), /not player-visible/);
});

test("rejects duplicate beat identifiers", () => {
  const sample = mutableSample();
  sample[1].id = sample[0].id;
  assert.throws(() => validateBeats(sample), /Duplicate replay beat ID/);
});

test("rejects malformed and out-of-bounds board coordinates", () => {
  const sample = mutableSample();
  sample[2].board.tokens[0].x = 101;
  assert.throws(() => validateBeats(sample), /finite number from 0 to 100/);
});

test("rejects duplicate tokens and unknown objective owners", () => {
  const duplicate = mutableSample();
  duplicate[0].board.tokens[1].id = duplicate[0].board.tokens[0].id;
  assert.throws(() => validateBeats(duplicate), /Duplicate game token ID/);

  const invalidOwner = mutableSample();
  invalidOwner[0].board.objectives[0].owner = "unknown";
  assert.throws(() => validateBeats(invalidOwner), /Unknown owner/);
});

test("requires setup first and recap last", () => {
  const firstWrong = mutableSample();
  firstWrong[0].type = "board";
  assert.throws(() => validateBeats(firstWrong), /first replay beat must be a setup/);

  const lastWrong = mutableSample();
  lastWrong.at(-1).type = "score";
  assert.throws(() => validateBeats(lastWrong), /final replay beat must be a recap/);
});

test("rejects invalid score values", () => {
  const sample = mutableSample();
  sample[4].score.azure = 1.5;
  assert.throws(() => validateBeats(sample), /integer from 0 to 999/);
});


test("rejects unrecognized fields that could carry private match data", () => {
  const sample = mutableSample();
  sample[1].hiddenOpponentOrders = ["private-sample-field"];
  assert.throws(() => validateBeats(sample), /unsupported field: hiddenOpponentOrders/);
});
