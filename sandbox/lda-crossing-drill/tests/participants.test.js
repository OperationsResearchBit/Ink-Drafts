import test from "node:test";
import assert from "node:assert/strict";
import { PARTICIPANT_IDS, createRoster, isParticipantId } from "../src/core/participants.js";

test("the canonical roster contains nine unique neutral participant IDs", () => {
  const roster = createRoster();
  assert.deepEqual(roster, PARTICIPANT_IDS);
  assert.equal(new Set(roster).size, 9);
  assert.ok(roster.every(isParticipantId));
  assert.equal(Object.isFrozen(roster), true);
});

test("roster validation accepts reordering without mutating caller input", () => {
  const input = [...PARTICIPANT_IDS].reverse();
  const before = [...input];
  const roster = createRoster(input);
  assert.deepEqual(roster, before);
  assert.deepEqual(input, before);
  assert.notEqual(roster, input);
});

test("roster rejects wrong size, duplicates, missing, unknown and malformed IDs", () => {
  assert.throws(() => createRoster(PARTICIPANT_IDS.slice(0, 8)), RangeError);
  assert.throws(() => createRoster([...PARTICIPANT_IDS.slice(0, 8), "P01"]), RangeError);
  assert.throws(() => createRoster([...PARTICIPANT_IDS.slice(0, 8), "P10"]), RangeError);
  assert.throws(() => createRoster([...PARTICIPANT_IDS.slice(0, 8), " P09"]), TypeError);
  assert.throws(() => createRoster(null), TypeError);
});
