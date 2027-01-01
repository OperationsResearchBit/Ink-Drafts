import test from "node:test";
import assert from "node:assert/strict";
import { CARD_TYPES, createCard, canPlay, playCard } from "../src/core/tactics-cards.js";
import { TacticsDeck } from "../src/core/tactics-deck.js";
import { MORE_CARDS } from "../src/core/more-cards.js";
import { MORE_SKILLS } from "../src/core/more-skills.js";
import { SKILL_RANKS, createSkill, resolveSkillCheck } from "../src/core/skills.js";
import { ALL_CARDS, buildDeck, buildStrikeDeck, buildGuardDeck } from "../src/core/decks.js";

function cardById(id) {
  const card = ALL_CARDS.find(candidate => candidate.id === id);
  assert.ok(card, `expected card ${id}`);
  return { ...card, zone: "hand" };
}

test("card factory rejects invalid IDs, types, costs, and effects", () => {
  assert.throws(() => createCard({ id: " ", name: "Bad", type: CARD_TYPES.quick, effect() {} }), TypeError);
  assert.throws(() => createCard({ id: "bad", name: "Bad", type: "unknown", effect() {} }), RangeError);
  assert.throws(() => createCard({ id: "bad", name: "Bad", type: CARD_TYPES.quick, cost: -1, effect() {} }), RangeError);
  assert.throws(() => createCard({ id: "bad", name: "Bad", type: CARD_TYPES.quick, effect: null }), TypeError);
});

test("canPlay and playCard use the action resource and spend atomically", () => {
  const card = cardById("volley");
  const state = { resources: { action: 3 }, nextAttackBonus: 0 };
  assert.equal(canPlay(card, state), true);
  assert.equal(playCard(card, state), true);
  assert.equal(state.resources.action, 1);
  assert.equal(state.nextAttackBonus, 3);
  assert.equal(card.zone, "discard");

  const insufficient = cardById("volley");
  const noActions = { resources: { action: 1 }, marker: "unchanged" };
  assert.equal(canPlay(insufficient, noActions), false);
  assert.equal(playCard(insufficient, noActions), false);
  assert.deepEqual(noActions, { resources: { action: 1 }, marker: "unchanged" });
  assert.equal(insufficient.zone, "hand");

  const noResourcePool = cardById("command");
  assert.equal(playCard(noResourcePool, { drawBonus: 0 }), true);
});

test("failed, malformed, or asynchronous card effects leave state and card zone unchanged", () => {
  const failing = createCard({
    id: "failing",
    name: "Failing Card",
    type: CARD_TYPES.quick,
    cost: 1,
    effect: draft => {
      draft.resources.action = 0;
      draft.nested.value = 99;
      throw new Error("simulated effect failure");
    },
  });
  failing.zone = "hand";
  const state = { resources: { action: 2 }, nested: { value: 1 } };
  assert.equal(playCard(failing, state), false);
  assert.deepEqual(state, { resources: { action: 2 }, nested: { value: 1 } });
  assert.equal(failing.zone, "hand");

  const asyncCard = createCard({
    id: "async",
    name: "Async Card",
    type: CARD_TYPES.quick,
    cost: 0,
    effect: async draft => { draft.changed = true; },
  });
  asyncCard.zone = "hand";
  const unchanged = {};
  assert.equal(playCard(asyncCard, unchanged), false);
  assert.deepEqual(unchanged, {});
  assert.equal(asyncCard.zone, "hand");

  const nestedInvalid = createCard({
    id: "nested-invalid",
    name: "Nested Invalid",
    type: CARD_TYPES.quick,
    cost: 0,
    effect: draft => { draft.nested.amount = Number.NaN; },
  });
  nestedInvalid.zone = "hand";
  const nestedState = { nested: { amount: 1 } };
  assert.equal(playCard(nestedInvalid, nestedState), false);
  assert.deepEqual(nestedState, { nested: { amount: 1 } });

  const accessorState = {};
  Object.defineProperty(accessorState, "protected", {
    enumerable: true,
    configurable: true,
    get() { return 1; },
  });
  const accessorCard = cardById("command");
  assert.equal(playCard(accessorCard, accessorState), false);

  const fixedState = {};
  Object.defineProperty(fixedState, "fixed", {
    value: true,
    enumerable: true,
    writable: false,
    configurable: false,
  });
  const fixedCard = cardById("command");
  assert.equal(playCard(fixedCard, fixedState), false);

  const invalidPool = cardById("command");
  assert.equal(canPlay(invalidPool, { resources: { action: -1 } }), false);
});

test("Rally refunds its action cost and quick/passive cards enter the correct zones", () => {
  const deck = new TacticsDeck([cardById("rally"), cardById("entrench")]);
  const drawn = deck.draw(2);
  assert.equal(drawn.length, 2);
  const state = { resources: { action: 2 } };

  assert.equal(deck.play(0, state), true);
  assert.equal(state.resources.action, 2);
  assert.equal(deck.discardPile[0].id, "rally");
  assert.equal(deck.play(0, state), true);
  assert.equal(state.resources.action, 0);
  assert.equal(deck.field[0].id, "entrench");
  assert.deepEqual(deck.counts, { draw: 0, hand: 0, field: 1, discard: 1 });
});

test("Focus Fire requires a selected target and commits target plus bonus together", () => {
  const card = cardById("focus-fire");
  const state = { resources: { action: 3 }, markTargetBonus: 0 };
  assert.equal(playCard(card, state), false);
  assert.deepEqual(state, { resources: { action: 3 }, markTargetBonus: 0 });
  assert.equal(card.zone, "hand");

  const validCard = cardById("focus-fire");
  const validState = { resources: { action: 3 }, selectedTargetId: "unit-7", markTargetBonus: 0 };
  assert.equal(playCard(validCard, validState), true);
  assert.equal(validState.resources.action, 1);
  assert.equal(validState.markedTargetId, "unit-7");
  assert.equal(validState.markTargetBonus, 2);
});

test("all expanded card effects produce their documented provisional state flags", () => {
  const state = {
    resources: { action: 100 },
    health: 5,
    maxHealth: 10,
    selectedTargetId: "target-1",
  };
  for (const source of MORE_CARDS) {
    const card = { ...source, zone: "hand" };
    assert.equal(playCard(card, state), true, `card failed: ${card.id}`);
    assert.equal(
      card.zone,
      card.type === CARD_TYPES.quick ? "discard" : "field",
      `unexpected zone for ${card.id}`,
    );
  }
  assert.equal(state.ignoreDefenseBonus, true);
  assert.equal(state.nextAttackBonus, 5);
  assert.equal(state.health, 7);
  assert.equal(state.movementBonus, 0);
  assert.equal(state.drawBonus, 1);
  assert.equal(state.defenseBonus, 6);
  assert.equal(state.retaliationDamage, 3);
  assert.equal(state.overwatchUntilNextTurn, true);
  assert.equal(state.markedTargetId, "target-1");
  assert.equal(state.markTargetBonus, 2);
  assert.equal(state.accuracyBonus, 2);
  assert.equal(state.actionIncomeBonus, 1);
  assert.equal(state.immuneShaken, true);
  assert.equal(state.enemyAttackPenalty, 3);
  assert.equal(state.preventBreakOnce, true);
  assert.equal(state.ignoreTerrain, true);
  assert.equal(state.zoneTrapDamage, 2);
});

test("deck builders reject unknown IDs and give each physical copy independent zone state", () => {
  const deck = buildDeck(["feint"], 2);
  assert.equal(deck.counts.draw, 2);
  assert.throws(() => buildDeck(["not-a-card"]), RangeError);
  assert.throws(() => buildDeck(["feint"], 0), RangeError);

  const drawn = deck.draw(2);
  assert.equal(drawn[0] === drawn[1], false);
  assert.equal(drawn[0].zone, "hand");
  assert.equal(drawn[1].zone, "hand");
  assert.equal(deck.discard(0), true);
  assert.equal(deck.hand[0].zone, "hand");
  assert.equal(deck.discardPile[0].zone, "discard");
  assert.equal(buildStrikeDeck().counts.draw, 7);
  assert.equal(buildGuardDeck().counts.draw, 7);
});

test("deck shuffle is deterministic with injected randomness and validates rolls", () => {
  const ids = ["feint", "volley", "rally", "command"];
  const first = buildDeck(ids);
  const second = buildDeck(ids);
  const rolls = [0.2, 0.7, 0.1];
  let index = 0;
  first.shuffle(() => rolls[index++]);
  index = 0;
  second.shuffle(() => rolls[index++]);
  assert.deepEqual(first.drawPile.map(card => card.id), second.drawPile.map(card => card.id));
  assert.throws(() => buildDeck(ids).shuffle(() => 1), RangeError);

  const atomicShuffle = buildDeck(ids);
  const original = atomicShuffle.drawPile.map(card => card.id);
  let calls = 0;
  assert.throws(() => atomicShuffle.shuffle(() => {
    calls += 1;
    return calls === 1 ? 0.25 : Number.NaN;
  }), RangeError);
  assert.deepEqual(atomicShuffle.drawPile.map(card => card.id), original);
});

test("expanded skill catalog validates and contested checks use injected rolls", () => {
  assert.equal(MORE_SKILLS.length, 12);
  const marksmanship = MORE_SKILLS.find(skill => skill.id === "marksmanship");
  const scouting = MORE_SKILLS.find(skill => skill.id === "scouting");
  const result = resolveSkillCheck(marksmanship, scouting, 0.8, 0.2);
  assert.equal(result.success, true);
  assert.ok(Math.abs(result.margin - 0.6) < 1e-9);
  assert.throws(() => createSkill({
    id: "invalid",
    name: "Invalid",
    characteristic: "luck",
    rank: SKILL_RANKS.trained,
  }), RangeError);
  assert.throws(() => resolveSkillCheck(marksmanship, scouting, 1.1, 0.2), RangeError);

  const equalRanks = createSkill({
    id: "equal",
    name: "Equal",
    characteristic: "willpower",
    rank: SKILL_RANKS.trained,
  });
  const tie = resolveSkillCheck(equalRanks, equalRanks, 0.5, 0.5);
  assert.equal(tie.tied, true);
  assert.equal(tie.success, false);
});
