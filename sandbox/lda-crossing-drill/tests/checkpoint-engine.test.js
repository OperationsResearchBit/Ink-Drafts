import test from "node:test";
import assert from "node:assert/strict";
import { PARTICIPANT_IDS } from "../src/core/participants.js";
import { CHECKPOINT_IDS } from "../src/core/constants.js";
import {
  acknowledgeParticipant,
  beginCheckpoint,
  beginNextCheckpoint,
  createDrillState,
  getProgress,
  resetDrill,
} from "../src/core/checkpoint-engine.js";

function finishCheckpoint(state) {
  for (const id of PARTICIPANT_IDS) {
    state = acknowledgeParticipant(state, id);
  }
  return state;
}

test("a new exercise is ready and has no active checkpoint", () => {
  const state = createDrillState();
  assert.equal(state.status, "ready");
  assert.equal(state.currentCheckpoint, null);
  assert.equal(state.checkpointIndex, -1);
  assert.deepEqual(state.acknowledgements, []);
  assert.deepEqual(getProgress(state), {
    status: "ready",
    currentCheckpoint: null,
    completedCheckpointCount: 0,
    totalCheckpoints: 6,
    acknowledgedCount: 0,
    participantCount: 9,
    percentComplete: 0,
  });
  assert.equal(Object.isFrozen(state), true);
  assert.equal(Object.isFrozen(state.participants), true);
});

test("only the next opaque checkpoint can begin", () => {
  const state = createDrillState();
  assert.throws(() => beginCheckpoint(state, CHECKPOINT_IDS[1]), RangeError);
  assert.throws(() => beginCheckpoint(state, "unknown"), RangeError);
  assert.deepEqual(state, createDrillState());

  const active = beginNextCheckpoint(state);
  assert.equal(active.currentCheckpoint, CHECKPOINT_IDS[0]);
  assert.equal(active.status, "active");
  assert.deepEqual(state, createDrillState());
});

test("acknowledgements are unique, roster-bound and atomic on rejection", () => {
  const active = beginNextCheckpoint(createDrillState());
  const acknowledged = acknowledgeParticipant(active, PARTICIPANT_IDS[0]);
  assert.deepEqual(acknowledged.acknowledgements, [PARTICIPANT_IDS[0]]);
  assert.equal(acknowledged.status, "active");

  assert.throws(() => acknowledgeParticipant(acknowledged, PARTICIPANT_IDS[0]), RangeError);
  assert.throws(() => acknowledgeParticipant(acknowledged, "P10"), RangeError);
  assert.deepEqual(acknowledged.acknowledgements, [PARTICIPANT_IDS[0]]);
  assert.deepEqual(active.acknowledgements, []);
  assert.throws(() => acknowledgeParticipant(createDrillState(), PARTICIPANT_IDS[0]), RangeError);
});

test("a checkpoint completes only after all nine tokens acknowledge it", () => {
  let state = beginNextCheckpoint(createDrillState());
  state = finishCheckpoint(state);
  assert.equal(state.status, "checkpoint-complete");
  assert.deepEqual(state.completedCheckpoints, [CHECKPOINT_IDS[0]]);
  assert.equal(state.acknowledgements.length, 9);

  const next = beginNextCheckpoint(state);
  assert.equal(next.currentCheckpoint, CHECKPOINT_IDS[1]);
  assert.deepEqual(next.completedCheckpoints, [CHECKPOINT_IDS[0]]);
  assert.deepEqual(next.acknowledgements, []);
});

test("all checkpoints complete in order and cannot be restarted or skipped", () => {
  let state = createDrillState();

  for (let index = 0; index < CHECKPOINT_IDS.length; index += 1) {
    state = beginNextCheckpoint(state);
    assert.equal(state.currentCheckpoint, CHECKPOINT_IDS[index]);
    state = finishCheckpoint(state);
    assert.deepEqual(state.completedCheckpoints, CHECKPOINT_IDS.slice(0, index + 1));
  }

  assert.equal(state.status, "complete");
  assert.equal(getProgress(state).percentComplete, 100);
  assert.throws(() => beginNextCheckpoint(state), RangeError);
  assert.throws(() => beginCheckpoint(state, CHECKPOINT_IDS[0]), RangeError);
});

test("reset returns a fresh ready state without altering the completed state", () => {
  const active = beginNextCheckpoint(createDrillState());
  const completed = finishCheckpoint(active);
  const reset = resetDrill(completed);

  assert.equal(reset.status, "ready");
  assert.equal(reset.currentCheckpoint, null);
  assert.deepEqual(reset.acknowledgements, []);
  assert.deepEqual(reset.completedCheckpoints, []);
  assert.equal(completed.status, "checkpoint-complete");
});
