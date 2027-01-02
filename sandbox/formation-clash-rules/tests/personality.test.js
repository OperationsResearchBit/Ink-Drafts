import test from "node:test";
import assert from "node:assert/strict";
import {
  PERSONALITY_MODIFIER_POLICIES,
  PERSONALITY_TRAITS,
  combinePersonalityModifiers,
  createPersonality,
} from "../src/core/personality.js";
import {
  PERSONALITY_CATALOG,
  PERSONALITY_IDS,
  createPersonalityCatalog,
  getPersonality,
} from "../src/core/personality-catalog.js";

const sample = (overrides = {}) => createPersonality({
  id: "steady-curator",
  name: "Steady Curator",
  description: "Keeps a thoughtful record of each completed game.",
  traits: ["patient", "methodical"],
  modifiers: [{ key: "match_score", value: 1 }],
  ...overrides,
});

test("personality factory creates a normalized immutable record", () => {
  const record = sample();
  assert.equal(record.id, "steady-curator");
  assert.deepEqual(record.traits, ["patient", "methodical"]);
  assert.equal(Object.isFrozen(record), true);
  assert.equal(Object.isFrozen(record.traits), true);
  assert.equal(Object.isFrozen(record.modifiers), true);
  assert.equal(Object.isFrozen(record.modifiers[0]), true);
});

test("personality identifiers require lowercase kebab-case", () => {
  for (const id of ["", " Steady", "Steady", "two words", "two--words", "-leading", "trailing-"]) {
    assert.throws(() => sample({ id }), TypeError);
  }
});

test("names and descriptions are required, trimmed and bounded", () => {
  assert.throws(() => sample({ name: "" }), TypeError);
  assert.throws(() => sample({ name: " padded " }), TypeError);
  assert.throws(() => sample({ name: "x".repeat(49) }), RangeError);
  assert.throws(() => sample({ description: " " }), TypeError);
  assert.throws(() => sample({ description: "x".repeat(181) }), RangeError);
  assert.throws(() => createPersonality(null), TypeError);
  assert.throws(() => createPersonality({ id: "quiet-observer", name: "Quiet", description: "A quiet style.", extra: true }), TypeError);
});

test("optional traits and modifiers default to frozen empty arrays", () => {
  const record = createPersonality({
    id: "quiet-observer",
    name: "Quiet Observer",
    description: "Prefers to learn before choosing a style.",
  });
  assert.deepEqual(record.traits, []);
  assert.deepEqual(record.modifiers, []);
  assert.equal(Object.isFrozen(record.traits), true);
  assert.equal(Object.isFrozen(record.modifiers), true);
});

test("trait vocabulary is bounded and rejects unknown or duplicate traits", () => {
  assert.ok(PERSONALITY_TRAITS.includes("curious"));
  assert.throws(() => sample({ traits: ["scouting"] }), RangeError);
  assert.throws(() => sample({ traits: ["patient", "patient"] }), RangeError);
  assert.throws(() => sample({ traits: "patient" }), TypeError);
});

test("modifier vocabulary rejects unknown keys and malformed records", () => {
  assert.deepEqual(Object.keys(PERSONALITY_MODIFIER_POLICIES).sort(), [
    "match_score", "style_mastery", "teamwork_score"
  ]);
  assert.throws(() => sample({ modifiers: [{ key: "attack", value: 1 }] }), RangeError);
  assert.throws(() => sample({ modifiers: [{ key: "match_score", value: 1, note: "extra" }] }), TypeError);
  assert.throws(() => sample({ modifiers: [{ key: "match_score" }] }), TypeError);
  assert.throws(() => sample({ modifiers: [{ key: "match_score", value: 1 }, { key: "match_score", value: 1 }] }), RangeError);
});

test("modifier values must be finite and within the key-specific bounds", () => {
  for (const value of [NaN, Infinity, -Infinity, "1"]) {
    assert.throws(() => sample({ modifiers: [{ key: "match_score", value }] }));
  }
  assert.throws(() => sample({ modifiers: [{ key: "match_score", value: -0.01 }] }), RangeError);
  assert.throws(() => sample({ modifiers: [{ key: "match_score", value: 2.01 }] }), RangeError);
});

test("additive score modifiers sum without a shared cap", () => {
  assert.deepEqual(
    combinePersonalityModifiers(
      [{ key: "match_score", value: 1.5 }],
      [{ key: "match_score", value: 2 }]
    ),
    { match_score: 3.5 }
  );
});

test("capped teamwork modifiers stop at the provisional combined cap", () => {
  assert.deepEqual(
    combinePersonalityModifiers(
      [{ key: "teamwork_score", value: 1.5 }],
      [{ key: "teamwork_score", value: 1.5 }]
    ),
    { teamwork_score: 2 }
  );
});

test("exclusive style mastery rejects a second contribution", () => {
  assert.deepEqual(
    combinePersonalityModifiers([{ key: "style_mastery", value: 1 }]),
    { style_mastery: 1 }
  );
  assert.throws(
    () => combinePersonalityModifiers(
      [{ key: "style_mastery", value: 1 }],
      [{ key: "style_mastery", value: 0.5 }]
    ),
    /mutually exclusive/
  );
});

test("modifier combination validates every supplied group", () => {
  assert.throws(() => combinePersonalityModifiers("not-an-array"), TypeError);
  assert.throws(() => combinePersonalityModifiers([null]), TypeError);
  assert.throws(() => combinePersonalityModifiers([{ key: "unknown", value: 1 }]), RangeError);
});

test("catalogue exposes three distinct fictional play styles", () => {
  assert.equal(PERSONALITY_CATALOG.size, 3);
  assert.deepEqual(PERSONALITY_IDS, [
    "curious-cartographer",
    "patient-archivist",
    "expressive-host",
  ]);
  assert.ok(PERSONALITY_IDS.every(id => PERSONALITY_CATALOG.has(id)));
});

test("catalogue lookup returns immutable records and null for unknown ids", () => {
  const record = getPersonality("patient-archivist");
  assert.equal(record.name, "Patient Archivist");
  assert.equal(Object.isFrozen(record), true);
  assert.equal(PERSONALITY_CATALOG.get("missing-personality"), null);
  assert.equal(PERSONALITY_CATALOG.has("missing-personality"), false);
  assert.throws(() => PERSONALITY_CATALOG.get(" padded "), TypeError);
});

test("catalogue rejects duplicate ids and invalid source records", () => {
  const record = sample();
  assert.throws(() => createPersonalityCatalog([record, record]), /duplicate personality id/);
  assert.throws(() => createPersonalityCatalog([null]), TypeError);
  assert.throws(() => createPersonalityCatalog({}), TypeError);
});

test("catalogue snapshots input and does not expose mutable backing collections", () => {
  const input = [{
    id: "quiet-observer",
    name: "Quiet Observer",
    description: "Prefers to learn before choosing a style.",
    traits: ["patient"],
    modifiers: [],
  }];
  const catalog = createPersonalityCatalog(input);
  input[0].traits.push("curious");
  const listed = catalog.list();
  assert.deepEqual(listed[0].traits, ["patient"]);
  assert.equal(Object.isFrozen(listed), true);
  assert.throws(() => listed.push(sample()), TypeError);
  assert.equal(Reflect.set(listed[0], "name", "Changed"), false);
  assert.equal(listed[0].name, "Quiet Observer");
  assert.equal(listed[0].name, "Quiet Observer");
  assert.equal(catalog.get("quiet-observer").name, "Quiet Observer");
});
