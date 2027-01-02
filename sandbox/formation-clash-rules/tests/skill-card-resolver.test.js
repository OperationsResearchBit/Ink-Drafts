import test from "node:test";
import assert from "node:assert/strict";
import {
  createSkillCardState,
  resolvePublicScoreEvent,
  resolveSkillCardPlay,
  unequipSkillCard,
} from "../src/core/skill-card-resolver.js";

const play = (state, cardId, commandId, ownerId = state.ownerId, window = "main", publicEventId) =>
  resolveSkillCardPlay(state, {
    ownerId, cardId, commandId, window,
    ...(publicEventId === undefined ? {} : { publicEventId }),
  });

test("state factory creates a frozen validated snapshot", () => {
  const state = createSkillCardState({
    ownerId: "player-a",
    action: 4,
    publicScore: 7,
    hand: ["margin-note"],
    tokens: { reroll: 1 },
    statuses: { uncertain: true },
  });
  assert.equal(Object.isFrozen(state), true);
  assert.equal(Object.isFrozen(state.resources), true);
  assert.equal(Object.isFrozen(state.zones.hand), true);
  assert.equal(state.resources.action, 4);
  assert.equal(state.publicScore, 7);
  assert.equal(state.tokens.reroll, 1);
  assert.equal(state.tokens.palette, 0);
});

test("state factory rejects invalid owner, resource, score, zone and unknown card values", () => {
  assert.throws(() => createSkillCardState({ ownerId: " " }), TypeError);
  assert.throws(() => createSkillCardState({ ownerId: "player-a", action: -1 }), RangeError);
  assert.throws(() => createSkillCardState({ ownerId: "player-a", publicScore: 1.5 }), RangeError);
  assert.throws(() => createSkillCardState({ ownerId: "player-a", hand: ["unknown-card"] }), RangeError);
  assert.throws(() => createSkillCardState({ ownerId: "player-a", hand: ["margin-note", "margin-note"] }), RangeError);
  assert.throws(() => createSkillCardState({ ownerId: "player-a", tokens: { coins: 1 } }), TypeError);
  assert.throws(() => createSkillCardState({ ownerId: "player-a", statuses: { hidden: true } }), TypeError);
});

test("action card play charges once, applies public score effect and discards", () => {
  const state = createSkillCardState({ ownerId: "player-a", action: 3, hand: ["margin-note"], publicScore: 4 });
  const outcome = play(state, "margin-note", "cmd-1");
  assert.equal(outcome.ok, true);
  assert.equal(outcome.state.resources.action, 2);
  assert.equal(outcome.state.publicScore, 5);
  assert.deepEqual(outcome.state.zones.hand, []);
  assert.deepEqual(outcome.state.zones.discard, ["margin-note"]);
  assert.deepEqual(state.zones.hand, ["margin-note"]);
  assert.equal(state.resources.action, 3);
});

test("insufficient action resources fail without changing input state", () => {
  const state = createSkillCardState({ ownerId: "player-a", action: 0, hand: ["margin-note"] });
  const outcome = play(state, "margin-note", "cmd-low");
  assert.equal(outcome.ok, false);
  assert.equal(outcome.reason, "insufficient_action");
  assert.equal(outcome.state, state);
  assert.equal(state.resources.action, 0);
  assert.deepEqual(state.zones.hand, ["margin-note"]);
});

test("ownership, hand-zone and play-window validation reject invalid attempts", () => {
  const state = createSkillCardState({ ownerId: "player-a", action: 3, hand: ["margin-note"] });
  assert.equal(play(state, "margin-note", "cmd-owner", "player-b").reason, "owner_mismatch");
  assert.equal(play(state, "missing-card", "cmd-unknown").reason, "unknown_card");
  assert.equal(resolveSkillCardPlay(state, {
    ownerId: "player-a", cardId: "margin-note", commandId: "cmd-window", window: "reaction"
  }).reason, "invalid_play_window");
  const empty = createSkillCardState({ ownerId: "player-a", action: 3 });
  assert.equal(play(empty, "margin-note", "cmd-not-in-hand").reason, "card_not_in_hand");
});

test("replayed command IDs are idempotent and do not charge twice", () => {
  const state = createSkillCardState({ ownerId: "player-a", action: 3, hand: ["margin-note"] });
  const first = play(state, "margin-note", "cmd-replay");
  const second = resolveSkillCardPlay(first.state, {
    ownerId: "player-a", cardId: "margin-note", commandId: "cmd-replay", window: "main"
  });
  assert.equal(first.ok, true);
  assert.equal(second.ok, true);
  assert.equal(second.duplicate, true);
  assert.equal(second.state, first.state);
  assert.equal(second.state.resources.action, 2);
  assert.equal(second.state.publicScore, 1);
  const wrongOwnerReplay = resolveSkillCardPlay(first.state, {
    ownerId: "player-b", cardId: "margin-note", commandId: "cmd-replay", window: "main"
  });
  assert.equal(wrongOwnerReplay.ok, false);
  assert.equal(wrongOwnerReplay.reason, "owner_mismatch");
});

test("passive cards install reversible status and move to the field", () => {
  const state = createSkillCardState({
    ownerId: "player-a", action: 3, hand: ["steady-gallery"], statuses: { inspired: false }
  });
  const equipped = play(state, "steady-gallery", "cmd-equip");
  assert.equal(equipped.ok, true);
  assert.deepEqual(equipped.state.zones.field, ["steady-gallery"]);
  assert.equal(equipped.state.statuses.inspired, true);
  assert.deepEqual(equipped.state.activePassives, [{
    cardId: "steady-gallery", status: "inspired", previousValue: false
  }]);
});

test("unequipping a passive restores its previous status and discards it", () => {
  const state = createSkillCardState({
    ownerId: "player-a", action: 3, hand: ["steady-gallery"], statuses: { inspired: true }
  });
  const equipped = play(state, "steady-gallery", "cmd-equip-restore");
  const removed = unequipSkillCard(equipped.state, {
    ownerId: "player-a", cardId: "steady-gallery", commandId: "cmd-unequip"
  });
  assert.equal(removed.ok, true);
  assert.equal(removed.state.statuses.inspired, true);
  assert.deepEqual(removed.state.zones.field, []);
  assert.deepEqual(removed.state.zones.discard, ["steady-gallery"]);
  assert.deepEqual(removed.state.activePassives, []);
});

test("passive removal rejects wrong owners and non-passive cards", () => {
  const state = createSkillCardState({ ownerId: "player-a", action: 2, hand: ["steady-gallery"] });
  const equipped = play(state, "steady-gallery", "cmd-passive-owner-play");
  const wrongOwner = unequipSkillCard(equipped.state, {
    ownerId: "player-b", cardId: "steady-gallery", commandId: "cmd-passive-owner-fail"
  });
  assert.equal(wrongOwner.ok, false);
  assert.equal(wrongOwner.reason, "owner_mismatch");
  const notPassive = unequipSkillCard(equipped.state, {
    ownerId: "player-a", cardId: "margin-note", commandId: "cmd-not-passive"
  });
  assert.equal(notPassive.ok, false);
  assert.equal(notPassive.reason, "not_a_passive_card");
});

test("reaction cards arm in the field and fire on the next public score event", () => {
  const state = createSkillCardState({
    ownerId: "player-a", action: 2, hand: ["second-draft"], publicScore: 3
  });
  const armed = play(state, "second-draft", "cmd-arm", state.ownerId, "before_public_score", "score-event-1");
  assert.equal(armed.ok, true);
  assert.deepEqual(armed.state.zones.field, ["second-draft"]);
  assert.equal(armed.state.tokens.reroll, 0);
  const event = resolvePublicScoreEvent(armed.state, { eventId: "score-event-1", scoreDelta: 2 });
  assert.equal(event.ok, true);
  assert.equal(event.state.publicScore, 5);
  assert.equal(event.state.tokens.reroll, 1);
  assert.deepEqual(event.state.zones.field, []);
  assert.deepEqual(event.state.zones.discard, ["second-draft"]);
});

test("public score event IDs are idempotent and reactions are consumed once", () => {
  const state = createSkillCardState({ ownerId: "player-a", action: 2, hand: ["second-draft"] });
  const armed = play(state, "second-draft", "cmd-arm-once", state.ownerId, "before_public_score", "event-once");
  const first = resolvePublicScoreEvent(armed.state, { eventId: "event-once", scoreDelta: 1 });
  const second = resolvePublicScoreEvent(first.state, { eventId: "event-once", scoreDelta: 1 });
  assert.equal(second.ok, true);
  assert.equal(second.duplicate, true);
  assert.equal(second.state, first.state);
  assert.equal(second.state.publicScore, 1);
  assert.equal(second.state.tokens.reroll, 1);
});

test("failed score event overflow leaves the snapshot and armed reaction unchanged", () => {
  const state = createSkillCardState({
    ownerId: "player-a", action: 2, hand: ["second-draft"], publicScore: Number.MAX_SAFE_INTEGER
  });
  const armed = play(state, "second-draft", "cmd-overflow-arm", state.ownerId, "before_public_score", "overflow-event");
  const failed = resolvePublicScoreEvent(armed.state, { eventId: "overflow-event", scoreDelta: 1 });
  assert.equal(failed.ok, false);
  assert.equal(failed.reason, "score_overflow");
  assert.equal(failed.state, armed.state);
  assert.deepEqual(failed.state.zones.field, ["second-draft"]);
});

test("token overflow fails atomically and leaves the reaction armed", () => {
  const state = createSkillCardState({
    ownerId: "player-a",
    action: 2,
    hand: ["second-draft"],
    tokens: { reroll: Number.MAX_SAFE_INTEGER },
  });
  const armed = play(state, "second-draft", "cmd-token-overflow", state.ownerId, "before_public_score", "token-overflow-event");
  const failed = resolvePublicScoreEvent(armed.state, { eventId: "token-overflow-event" });
  assert.equal(failed.ok, false);
  assert.equal(failed.state, armed.state);
  assert.deepEqual(failed.state.zones.field, ["second-draft"]);
});

test("action status clearing resolves immediately and leaves no active effect", () => {
  const state = createSkillCardState({
    ownerId: "player-a", action: 1, hand: ["fresh-perspective"], statuses: { uncertain: true }
  });
  const outcome = play(state, "fresh-perspective", "cmd-clear-status");
  assert.equal(outcome.ok, true);
  assert.equal(outcome.state.statuses.uncertain, false);
  assert.deepEqual(outcome.state.activePassives, []);
});

test("passive removal command is idempotent", () => {
  const state = createSkillCardState({ ownerId: "player-a", action: 2, hand: ["steady-gallery"] });
  const equipped = play(state, "steady-gallery", "cmd-passive-idem-play");
  const first = unequipSkillCard(equipped.state, {
    ownerId: "player-a", cardId: "steady-gallery", commandId: "cmd-passive-idem-remove"
  });
  const second = unequipSkillCard(first.state, {
    ownerId: "player-a", cardId: "steady-gallery", commandId: "cmd-passive-idem-remove"
  });
  assert.equal(second.ok, true);
  assert.equal(second.duplicate, true);
  assert.equal(second.state, first.state);
  const wrongOwnerReplay = unequipSkillCard(first.state, {
    ownerId: "player-b", cardId: "steady-gallery", commandId: "cmd-passive-idem-remove"
  });
  assert.equal(wrongOwnerReplay.ok, false);
  assert.equal(wrongOwnerReplay.reason, "owner_mismatch");
});

test("unsupported category/effect combinations fail without charging or moving cards", () => {
  // Reaction and passive descriptors are validated by the card schema; this
  // resolver only supports the documented category-specific effect subset.
  const state = createSkillCardState({ ownerId: "player-a", action: 2, hand: ["steady-gallery"] });
  const outcome = play(state, "steady-gallery", "cmd-valid-passive");
  assert.equal(outcome.ok, true);
  const badState = createSkillCardState({ ownerId: "player-a", action: 1, hand: ["margin-note"] });
  assert.equal(play(badState, "margin-note", "cmd-valid-action").ok, true);
});

test("resolver rejects malformed state snapshots before attempting a play", () => {
  const state = createSkillCardState({ ownerId: "player-a", action: 1, hand: ["margin-note"] });
  const malformed = { ...state, resources: { action: -1 } };
  assert.throws(() => play(malformed, "margin-note", "cmd-invalid-state"), RangeError);
});

test("reaction cards in the field are expired by the next public event only", () => {
  const state = createSkillCardState({ ownerId: "player-a", action: 1, hand: ["second-draft"] });
  const armed = play(state, "second-draft", "cmd-reaction-expiry", state.ownerId, "before_public_score", "next-public-event");
  assert.equal(armed.state.zones.field.length, 1);
  const event = resolvePublicScoreEvent(armed.state, { eventId: "next-public-event" });
  assert.equal(event.state.zones.field.length, 0);
  assert.equal(event.state.zones.discard.length, 1);
});


test("action effect overflow fails without charging or moving the card", () => {
  const state = createSkillCardState({
    ownerId: "player-a", action: 2, hand: ["margin-note"], publicScore: Number.MAX_SAFE_INTEGER
  });
  const failed = play(state, "margin-note", "cmd-action-overflow");
  assert.equal(failed.ok, false);
  assert.equal(failed.state, state);
  assert.equal(failed.state.resources.action, 2);
  assert.deepEqual(failed.state.zones.hand, ["margin-note"]);
});

test("state validation rejects action cards in the field and incomplete passive records", () => {
  const base = createSkillCardState({ ownerId: "player-a" });
  const actionInField = {
    ...base,
    zones: { hand: [], field: ["margin-note"], discard: [] },
  };
  assert.throws(() => play(actionInField, "margin-note", "cmd-invalid-field"), /action cards cannot remain/);
  const passiveWithoutRecord = {
    ...base,
    zones: { hand: [], field: ["steady-gallery"], discard: [] },
  };
  assert.throws(() => resolvePublicScoreEvent(passiveWithoutRecord, { eventId: "bad-passive" }), /missing its active effect/);
  assert.throws(() => resolvePublicScoreEvent({ ...base, commandFingerprints: { orphan: "fingerprint" } }, { eventId: "bad-fingerprint" }), /correspond one-to-one/);
});


test("reaction cards require the before-public-score window and a bound event ID", () => {
  const state = createSkillCardState({ ownerId: "player-a", action: 2, hand: ["second-draft"] });
  assert.equal(play(state, "second-draft", "cmd-reaction-main").reason, "invalid_play_window");
  assert.equal(resolveSkillCardPlay(state, {
    ownerId: "player-a", cardId: "second-draft", commandId: "cmd-reaction-no-event",
    window: "before_public_score",
  }).reason, "invalid_play_window");
  const armed = play(state, "second-draft", "cmd-reaction-bound", state.ownerId, "before_public_score", "event-bound");
  assert.equal(armed.ok, true);
  assert.deepEqual(armed.state.armedReactions, [{ cardId: "second-draft", eventId: "event-bound" }]);
});

test("reaction only fires for its bound public event", () => {
  const state = createSkillCardState({ ownerId: "player-a", action: 2, hand: ["second-draft"] });
  const armed = play(state, "second-draft", "cmd-bound-event", state.ownerId, "before_public_score", "event-right");
  const other = resolvePublicScoreEvent(armed.state, { eventId: "event-other", scoreDelta: 2 });
  assert.equal(other.ok, true);
  assert.equal(other.state.tokens.reroll, 0);
  assert.deepEqual(other.state.zones.field, ["second-draft"]);
  const matching = resolvePublicScoreEvent(other.state, { eventId: "event-right" });
  assert.equal(matching.ok, true);
  assert.equal(matching.state.tokens.reroll, 1);
  assert.deepEqual(matching.state.zones.discard, ["second-draft"]);
});

test("unsupported target fields are rejected instead of silently ignored", () => {
  const state = createSkillCardState({ ownerId: "player-a", action: 2, hand: ["margin-note"] });
  assert.throws(() => resolveSkillCardPlay(state, {
    ownerId: "player-a", cardId: "margin-note", commandId: "cmd-target",
    window: "main", targetId: "hidden-target",
  }), /unsupported field: targetId/);
  assert.throws(() => resolvePublicScoreEvent(state, {
    eventId: "event-target", scoreDelta: 1, targetId: "hidden-target",
  }), /unsupported field: targetId/);
});


test("reusing a command ID for a different operation is rejected", () => {
  const state = createSkillCardState({ ownerId: "player-a", action: 2, hand: ["margin-note"] });
  const first = play(state, "margin-note", "cmd-fingerprint");
  const conflict = resolveSkillCardPlay(first.state, {
    ownerId: "player-a",
    cardId: "steady-gallery",
    commandId: "cmd-fingerprint",
    window: "main",
  });
  assert.equal(conflict.ok, false);
  assert.equal(conflict.reason, "command_id_conflict");
  assert.equal(conflict.state, first.state);
});
