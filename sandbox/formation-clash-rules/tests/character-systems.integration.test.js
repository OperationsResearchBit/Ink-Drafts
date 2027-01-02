import test from "node:test";
import assert from "node:assert/strict";
import { PERSONALITY_CATALOG } from "../src/core/personality-catalog.js";
import { SKILL_CARD_CATALOG } from "../src/core/skill-cards-catalog.js";
import { resolveSkillLoadout } from "../src/core/personality-skill-link.js";
import {
  createSkillCardState,
  resolvePublicScoreEvent,
  resolveSkillCardPlay,
  unequipSkillCard,
} from "../src/core/skill-card-resolver.js";

test("personality and card catalogues compose through a validated named loadout", () => {
  const loadout = resolveSkillLoadout({
    personalityId: "patient-archivist",
    presetId: "quiet-practice",
  });
  assert.equal(PERSONALITY_CATALOG.has(loadout.personalityId), true);
  assert.equal(loadout.totalCards, 2);
  for (const entry of loadout.entries) assert.equal(SKILL_CARD_CATALOG.has(entry.card.id), true);
});

test("affinity explanations are deterministic, capped and non-competitive", () => {
  const loadout = resolveSkillLoadout({
    personalityId: "patient-archivist",
    cardIds: ["steady-gallery", "margin-note"],
  });
  const passive = loadout.entries.find(entry => entry.card.id === "steady-gallery");
  assert.equal(passive.baseRank, 2);
  assert.equal(passive.effectiveRank, 3);
  assert.equal(passive.rankUse, "display_only");
  assert.equal(passive.competitivePowerImpact, false);
  assert.equal(passive.matchedTraits.length, 2);
});

test("resolved loadout cards can be played through the atomic action path", () => {
  const loadout = resolveSkillLoadout({
    personalityId: "patient-archivist",
    cardIds: ["margin-note"],
  });
  const state = createSkillCardState({
    ownerId: "player-a",
    action: 2,
    hand: loadout.entries.map(entry => entry.card.id),
    publicScore: 10,
  });
  const played = resolveSkillCardPlay(state, {
    ownerId: "player-a",
    cardId: loadout.entries[0].card.id,
    commandId: "integration-action-1",
  });
  assert.equal(played.ok, true);
  assert.equal(played.state.publicScore, 11);
  assert.equal(played.state.resources.action, 1);
  assert.deepEqual(played.state.zones.discard, ["margin-note"]);
});

test("resolved passive cards install and later restore public status", () => {
  const loadout = resolveSkillLoadout({
    personalityId: "patient-archivist",
    cardIds: ["steady-gallery"],
  });
  const state = createSkillCardState({
    ownerId: "player-a",
    action: 3,
    hand: loadout.entries.map(entry => entry.card.id),
    statuses: { inspired: false },
  });
  const equipped = resolveSkillCardPlay(state, {
    ownerId: "player-a",
    cardId: "steady-gallery",
    commandId: "integration-passive-play",
  });
  assert.equal(equipped.ok, true);
  assert.equal(equipped.state.statuses.inspired, true);
  const removed = unequipSkillCard(equipped.state, {
    ownerId: "player-a",
    cardId: "steady-gallery",
    commandId: "integration-passive-remove",
  });
  assert.equal(removed.ok, true);
  assert.equal(removed.state.statuses.inspired, false);
  assert.deepEqual(removed.state.zones.discard, ["steady-gallery"]);
});

test("resolved reaction cards trigger once at the next public score event", () => {
  const loadout = resolveSkillLoadout({
    personalityId: "curious-cartographer",
    cardIds: ["second-draft"],
  });
  const state = createSkillCardState({
    ownerId: "player-a",
    action: 2,
    hand: loadout.entries.map(entry => entry.card.id),
  });
  const armed = resolveSkillCardPlay(state, {
    ownerId: "player-a",
    cardId: "second-draft",
    commandId: "integration-reaction-arm",
    window: "before_public_score",
    publicEventId: "integration-score-event",
  });
  const otherEvent = resolvePublicScoreEvent(armed.state, { eventId: "different-score-event" });
  assert.equal(otherEvent.state.tokens.reroll, 0);
  assert.deepEqual(otherEvent.state.zones.field, ["second-draft"]);
  const event = resolvePublicScoreEvent(otherEvent.state, { eventId: "integration-score-event" });
  const replay = resolvePublicScoreEvent(event.state, { eventId: "integration-score-event" });
  assert.equal(event.state.tokens.reroll, 1);
  assert.deepEqual(event.state.zones.discard, ["second-draft"]);
  assert.equal(replay.duplicate, true);
  assert.equal(replay.state.tokens.reroll, 1);
});

test("insufficient resources after loadout resolution leave the original state untouched", () => {
  const loadout = resolveSkillLoadout({
    personalityId: "expressive-host",
    cardIds: ["shared-palette"],
  });
  const state = createSkillCardState({
    ownerId: "player-a",
    action: 1,
    hand: loadout.entries.map(entry => entry.card.id),
  });
  const failed = resolveSkillCardPlay(state, {
    ownerId: "player-a",
    cardId: "shared-palette",
    commandId: "integration-insufficient",
  });
  assert.equal(failed.ok, false);
  assert.equal(failed.state, state);
  assert.equal(state.resources.action, 1);
  assert.deepEqual(state.zones.hand, ["shared-palette"]);
});

test("unknown personalities/cards and duplicate loadout entries are rejected end to end", () => {
  assert.throws(() => resolveSkillLoadout({ personalityId: "unknown", cardIds: [] }), /unknown personality/);
  assert.throws(() => resolveSkillLoadout({ personalityId: "patient-archivist", cardIds: ["unknown"] }), /unknown skill-card/);
  assert.throws(() => resolveSkillLoadout({
    personalityId: "patient-archivist",
    cardIds: ["margin-note", "margin-note"],
  }), /unique/);
});

test("no-match loadouts preserve base rank and never alter card definitions", () => {
  const before = SKILL_CARD_CATALOG.get("steady-gallery");
  const loadout = resolveSkillLoadout({
    personalityId: "expressive-host",
    cardIds: ["steady-gallery"],
  });
  assert.equal(loadout.entries[0].rankAdjustment, 0);
  assert.equal(loadout.entries[0].effectiveRank, before.rank);
  assert.equal(SKILL_CARD_CATALOG.get("steady-gallery").rank, before.rank);
});

test("failed public-score overflow after a resolved reaction is atomic", () => {
  const loadout = resolveSkillLoadout({
    personalityId: "curious-cartographer",
    cardIds: ["second-draft"],
  });
  const state = createSkillCardState({
    ownerId: "player-a",
    action: 2,
    hand: loadout.entries.map(entry => entry.card.id),
    publicScore: Number.MAX_SAFE_INTEGER,
  });
  const armed = resolveSkillCardPlay(state, {
    ownerId: "player-a",
    cardId: "second-draft",
    commandId: "integration-overflow-arm",
    window: "before_public_score",
    publicEventId: "integration-overflow-event",
  });
  const failed = resolvePublicScoreEvent(armed.state, {
    eventId: "integration-overflow-event",
    scoreDelta: 1,
  });
  assert.equal(failed.ok, false);
  assert.equal(failed.state, armed.state);
  assert.deepEqual(failed.state.zones.field, ["second-draft"]);
});

test("catalogue and resolved loadout records remain immutable across play", () => {
  const loadout = resolveSkillLoadout({
    personalityId: "patient-archivist",
    cardIds: ["margin-note"],
  });
  const state = createSkillCardState({
    ownerId: "player-a",
    action: 1,
    hand: ["margin-note"],
  });
  const outcome = resolveSkillCardPlay(state, {
    ownerId: "player-a",
    cardId: "margin-note",
    commandId: "integration-immutable",
  });
  assert.equal(outcome.ok, true);
  assert.equal(Object.isFrozen(loadout), true);
  assert.equal(Object.isFrozen(loadout.entries[0]), true);
  assert.equal(Object.isFrozen(PERSONALITY_CATALOG.list()), true);
  assert.equal(Object.isFrozen(SKILL_CARD_CATALOG.list()), true);
});
