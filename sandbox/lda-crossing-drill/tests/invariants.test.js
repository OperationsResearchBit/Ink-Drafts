import test from "node:test";
import assert from "node:assert/strict";
import { PARTICIPANT_IDS } from "../src/core/participants.js";
import { CHECKPOINT_IDS } from "../src/core/constants.js";
import { beginNextCheckpoint, createDrillState } from "../src/core/checkpoint-engine.js";
import { assertValidDrillState, collectStateIssues } from "../src/core/invariants.js";

test("the constructor produces a state accepted by the invariant checker", () => {
  assert.equal(assertValidDrillState(createDrillState()), true);
  assert.deepEqual(collectStateIssues(createDrillState()), []);
});

test("the invariant checker detects roster and checkpoint mismatches", () => {
  const state = createDrillState();
  const wrongRoster = { ...state, participants: PARTICIPANT_IDS.slice(1) };
  const wrongIndex = { ...state, checkpointIndex: 0 };
  const wrongCurrent = { ...state, currentCheckpoint: CHECKPOINT_IDS[0] };

  assert.ok(collectStateIssues(wrongRoster).includes("participant-roster-mismatch"));
  assert.ok(collectStateIssues(wrongIndex).includes("current-checkpoint-mismatch"));
  assert.ok(collectStateIssues(wrongCurrent).includes("current-checkpoint-mismatch"));
  assert.throws(() => assertValidDrillState(wrongRoster), RangeError);
});

test("the invariant checker detects duplicate and unknown acknowledgements", () => {
  const active = beginNextCheckpoint(createDrillState());
  const duplicate = {
    ...active,
    acknowledgements: [PARTICIPANT_IDS[0], PARTICIPANT_IDS[0]],
  };
  const unknown = {
    ...active,
    acknowledgements: ["P10"],
  };

  assert.ok(collectStateIssues(duplicate).includes("acknowledgement-duplicate"));
  assert.ok(collectStateIssues(unknown).includes("acknowledgement-unknown-participant"));
});

test("completion status must agree with acknowledgements and completed checkpoints", () => {
  const active = beginNextCheckpoint(createDrillState());
  const falseComplete = {
    ...active,
    status: "checkpoint-complete",
    completedCheckpoints: [CHECKPOINT_IDS[0]],
    acknowledgements: [],
  };
  const prematureComplete = {
    ...active,
    status: "complete",
    completedCheckpoints: [...CHECKPOINT_IDS],
    acknowledgements: [...PARTICIPANT_IDS],
  };

  assert.ok(collectStateIssues(falseComplete).includes("checkpoint-complete-state-inconsistent"));
  assert.ok(collectStateIssues(prematureComplete).includes("complete-state-inconsistent"));
});

test("invariant checking is pure and rejects non-record input", () => {
  const state = beginNextCheckpoint(createDrillState());
  const before = structuredClone(state);
  collectStateIssues(state);
  assert.deepEqual(state, before);
  assert.deepEqual(collectStateIssues(null), ["state-not-a-record"]);
});
