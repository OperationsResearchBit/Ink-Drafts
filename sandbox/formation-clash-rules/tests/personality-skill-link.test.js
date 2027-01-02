import test from "node:test";
import assert from "node:assert/strict";
import { PERSONALITY_TRAIT_SKILL_TAGS } from "../src/core/personality-skill-link.js";
import {
  EFFECTIVE_SKILL_RANK_CAP,
  SKILL_LOADOUT_LIMIT,
  SKILL_LOADOUT_PRESETS,
  getSkillLoadoutPreset,
  resolveSkillLoadout,
} from "../src/core/personality-skill-link.js";

test("trait-to-tag compatibility table is explicit and immutable", () => {
  assert.deepEqual(PERSONALITY_TRAIT_SKILL_TAGS.curious, ["creativity", "adaptability"]);
  assert.equal(Object.isFrozen(PERSONALITY_TRAIT_SKILL_TAGS), true);
  for (const tags of Object.values(PERSONALITY_TRAIT_SKILL_TAGS)) assert.equal(Object.isFrozen(tags), true);
});

test("named presets contain known unique cards within the loadout limit", () => {
  assert.equal(SKILL_LOADOUT_PRESETS.length, 3);
  for (const preset of SKILL_LOADOUT_PRESETS) {
    assert.ok(preset.cardIds.length <= SKILL_LOADOUT_LIMIT);
    assert.equal(new Set(preset.cardIds).size, preset.cardIds.length);
    assert.equal(Object.isFrozen(preset), true);
    assert.equal(Object.isFrozen(preset.cardIds), true);
    const resolved = resolveSkillLoadout({ personalityId: "curious-cartographer", presetId: preset.id });
    assert.equal(resolved.totalCards, preset.cardIds.length);
  }
});

test("unknown preset lookup returns null and malformed lookup IDs are rejected", () => {
  assert.equal(getSkillLoadoutPreset("missing"), null);
  assert.throws(() => getSkillLoadoutPreset(" padded "), TypeError);
});

test("no trait match leaves base rank unchanged and explains why", () => {
  const result = resolveSkillLoadout({
    personalityId: "expressive-host",
    cardIds: ["steady-gallery"],
  });
  const entry = result.entries[0];
  assert.equal(entry.baseRank, 2);
  assert.equal(entry.effectiveRank, 2);
  assert.equal(entry.rankAdjustment, 0);
  assert.equal(entry.matchedTraits.length, 0);
  assert.match(entry.explanation, /No personality trait matches/);
});

test("a single trait match applies one provisional affinity rank", () => {
  const result = resolveSkillLoadout({
    personalityId: "curious-cartographer",
    cardIds: ["second-draft"],
  });
  const entry = result.entries[0];
  assert.equal(entry.baseRank, 1);
  assert.equal(entry.effectiveRank, 2);
  assert.equal(entry.rankAdjustment, 1);
  assert.deepEqual(entry.matchedTraits.map(match => match.trait), ["adaptable"]);
  assert.match(entry.explanation, /adaptable/);
});

test("multiple matching traits are explained but do not stack rank bonuses", () => {
  const result = resolveSkillLoadout({
    personalityId: "patient-archivist",
    cardIds: ["margin-note"],
  });
  const entry = result.entries[0];
  assert.deepEqual(entry.matchedTraits.map(match => match.trait), ["patient", "methodical"]);
  assert.equal(entry.rankAdjustment, 1);
  assert.equal(entry.effectiveRank, 2);
});

test("effective affinity rank is capped at the declared maximum", () => {
  assert.equal(EFFECTIVE_SKILL_RANK_CAP, 3);
  const result = resolveSkillLoadout({
    personalityId: "patient-archivist",
    cardIds: ["steady-gallery"],
  });
  const entry = result.entries[0];
  assert.equal(entry.baseRank, 2);
  assert.equal(entry.effectiveRank, 3);
  assert.equal(entry.rankAdjustment, 1);
});

test("affinity rank is explicitly display-only and has no competitive power impact", () => {
  const result = resolveSkillLoadout({
    personalityId: "patient-archivist",
    cardIds: ["margin-note"],
  });
  assert.equal(result.entries[0].rankUse, "display_only");
  assert.equal(result.entries[0].competitivePowerImpact, false);
});

test("empty caller-supplied loadout is valid and immutable", () => {
  const result = resolveSkillLoadout({ personalityId: "curious-cartographer", cardIds: [] });
  assert.equal(result.totalCards, 0);
  assert.deepEqual(result.entries, []);
  assert.equal(Object.isFrozen(result), true);
  assert.equal(Object.isFrozen(result.entries), true);
});

test("unknown personality and card IDs are rejected", () => {
  assert.throws(() => resolveSkillLoadout({ personalityId: "missing", cardIds: [] }), /unknown personality/);
  assert.throws(() => resolveSkillLoadout({ personalityId: "curious-cartographer", cardIds: ["missing"] }), /unknown skill-card/);
});

test("duplicate cards and oversized loadouts are rejected", () => {
  assert.throws(() => resolveSkillLoadout({
    personalityId: "curious-cartographer",
    cardIds: ["margin-note", "margin-note"],
  }), /must be unique/);
  assert.throws(() => resolveSkillLoadout({
    personalityId: "curious-cartographer",
    cardIds: ["a", "b", "c", "d", "e", "f"],
  }), /more than/);
});

test("caller must supply exactly one preset or card list", () => {
  assert.throws(() => resolveSkillLoadout({ personalityId: "curious-cartographer" }), /exactly one/);
  assert.throws(() => resolveSkillLoadout({
    personalityId: "curious-cartographer",
    presetId: "open-sketch",
    cardIds: [],
  }), /exactly one/);
  assert.throws(() => resolveSkillLoadout(null), TypeError);
  assert.throws(() => resolveSkillLoadout({ personalityId: "curious-cartographer", cardIds: [], extra: true }), TypeError);
});

test("invalid request IDs and non-array card lists are rejected", () => {
  assert.throws(() => resolveSkillLoadout({ personalityId: " padded ", cardIds: [] }), TypeError);
  assert.throws(() => resolveSkillLoadout({ personalityId: "curious-cartographer", cardIds: "margin-note" }), TypeError);
});

test("resolution does not mutate personality or card catalogue records", () => {
  const before = resolveSkillLoadout({ personalityId: "curious-cartographer", cardIds: ["second-draft"] });
  assert.equal(Reflect.set(before.entries[0], "effectiveRank", 99), false);
  assert.equal(before.entries[0].effectiveRank, 2);
  const after = resolveSkillLoadout({ personalityId: "curious-cartographer", cardIds: ["second-draft"] });
  assert.equal(after.entries[0].effectiveRank, 2);
  assert.equal(after.entries[0].card.rank, 1);
});

test("resolved cards and match explanations are deeply immutable", () => {
  const result = resolveSkillLoadout({ personalityId: "patient-archivist", cardIds: ["margin-note"] });
  const entry = result.entries[0];
  assert.equal(Object.isFrozen(entry), true);
  assert.equal(Object.isFrozen(entry.matchedTraits), true);
  assert.equal(Object.isFrozen(entry.matchedTraits[0]), true);
  assert.equal(Object.isFrozen(entry.matchedTraits[0].skillTags), true);
  assert.equal(Object.isFrozen(entry.card), true);
});
