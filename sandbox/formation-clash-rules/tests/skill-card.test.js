import test from "node:test";
import assert from "node:assert/strict";
import {
  SKILL_CARD_CATEGORIES,
  SKILL_CARD_RANKS,
  SKILL_CARD_TAGS,
  SKILL_CARD_TIMING,
  createSkillCard,
} from "../src/core/skill-card.js";
import {
  SKILL_CARD_CATALOG,
  SKILL_CARD_IDS,
  createSkillCardCatalog,
  getSkillCard,
} from "../src/core/skill-cards-catalog.js";

const base = (overrides = {}) => createSkillCard({
  id: "margin-note",
  name: "Margin Note",
  description: "Add a small public score mark when played.",
  skillTags: ["reflection", "craft"],
  rank: 1,
  category: "action",
  cost: 1,
  timing: SKILL_CARD_TIMING.action,
  effects: [{ kind: "score_delta", amount: 1 }],
  ...overrides,
});

test("skill-card factory creates immutable declarative records", () => {
  const card = base();
  assert.equal(card.id, "margin-note");
  assert.equal(Object.isFrozen(card), true);
  assert.equal(Object.isFrozen(card.skillTags), true);
  assert.equal(Object.isFrozen(card.timing), true);
  assert.equal(Object.isFrozen(card.effects), true);
  assert.equal(Object.isFrozen(card.effects[0]), true);
});

test("schema rejects unknown fields and malformed root values", () => {
  assert.throws(() => createSkillCard(null), TypeError);
  assert.throws(() => base({ extra: true }), TypeError);
  assert.throws(() => base({ id: "Bad ID" }), TypeError);
  assert.throws(() => base({ id: "bad--id" }), TypeError);
  assert.throws(() => base({ id: "a".repeat(65) }), RangeError);
  assert.throws(() => base({ name: " padded " }), TypeError);
  assert.throws(() => base({ description: "" }), TypeError);
});

test("skill tags are bounded, unique and required as an array", () => {
  assert.ok(SKILL_CARD_TAGS.includes("collaboration"));
  assert.throws(() => base({ skillTags: ["scouting"] }), RangeError);
  assert.throws(() => base({ skillTags: ["focus", "focus"] }), RangeError);
  assert.throws(() => base({ skillTags: "focus" }), TypeError);
  const sparseTags = [];
  sparseTags.length = 1;
  assert.throws(() => base({ skillTags: sparseTags }), RangeError);
});

test("rank is bounded to the declared provisional ranks", () => {
  assert.deepEqual(SKILL_CARD_RANKS, [1, 2, 3]);
  for (const rank of [0, 4, 1.5, "1", NaN]) {
    assert.throws(() => base({ rank }), RangeError);
  }
});

test("category is restricted to action, passive and reaction", () => {
  assert.deepEqual(Object.values(SKILL_CARD_CATEGORIES), ["action", "passive", "reaction"]);
  assert.throws(() => base({ category: "hidden" }), RangeError);
});

test("cost must be an integer from zero through three", () => {
  for (const cost of [-1, 4, 1.5, "1", Infinity]) {
    assert.throws(() => base({ cost }), RangeError);
  }
});

test("action timing requires instant resolution and discard semantics", () => {
  const card = base();
  assert.deepEqual(card.timing, {
    trigger: "on_play",
    duration: "instant",
    removal: "discard_after_resolution",
  });
  assert.throws(() => base({ timing: { trigger: "on_play", duration: "next_turn", removal: "discard_after_resolution" } }), RangeError);
});

test("passive timing requires equipped duration and revert-on-unequip semantics", () => {
  const card = base({
    category: "passive",
    timing: SKILL_CARD_TIMING.passive,
    effects: [{ kind: "set_status", status: "inspired" }],
  });
  assert.equal(card.timing.duration, "equipped");
  assert.equal(card.timing.removal, "revert_on_unequip");
  assert.throws(() => base({ category: "passive" }), RangeError);
});

test("reaction timing requires a public score event and one-shot removal", () => {
  const card = base({
    category: "reaction",
    timing: SKILL_CARD_TIMING.reaction,
    effects: [{ kind: "grant_token", token: "reroll", amount: 1 }],
  });
  assert.equal(card.timing.trigger, "before_public_score");
  assert.equal(card.timing.duration, "next_event");
  assert.equal(card.timing.removal, "discard_after_trigger");
});

test("score descriptors require bounded integer amounts", () => {
  for (const amount of [-3, 3, 0.5, NaN, Infinity]) {
    assert.throws(() => base({ effects: [{ kind: "score_delta", amount }] }), RangeError);
  }
  assert.deepEqual(base({ effects: [{ kind: "score_delta", amount: -2 }] }).effects[0], {
    kind: "score_delta", amount: -2
  });
});

test("token descriptors accept only one reroll or palette token", () => {
  assert.throws(() => base({ effects: [{ kind: "grant_token", token: "supply", amount: 1 }] }), RangeError);
  assert.throws(() => base({ effects: [{ kind: "grant_token", token: "reroll", amount: 2 }] }), RangeError);
  assert.deepEqual(base({ effects: [{ kind: "grant_token", token: "palette", amount: 1 }] }).effects[0], {
    kind: "grant_token", token: "palette", amount: 1
  });
});

test("status descriptors accept only public fictional status labels", () => {
  assert.throws(() => base({ effects: [{ kind: "set_status", status: "wounded" }] }), RangeError);
  assert.throws(() => base({ effects: [{ kind: "clear_status", status: "hidden-enemy" }] }), RangeError);
  assert.throws(() => base({ effects: [{ kind: "set_status", status: "inspired", extra: true }] }), TypeError);
});

test("unknown effect kinds and malformed effect arrays are rejected", () => {
  assert.throws(() => base({ effects: [{ kind: "attack_bonus", amount: 1 }] }), RangeError);
  assert.throws(() => base({ effects: [] }), RangeError);
  const sparseEffects = [];
  sparseEffects.length = 1;
  assert.throws(() => base({ effects: sparseEffects }), TypeError);
  assert.throws(() => base({ effects: [{ kind: "score_delta", amount: 1 }, { kind: "score_delta", amount: 1 }, { kind: "score_delta", amount: 1 }, { kind: "score_delta", amount: 1 }] }), RangeError);
});

test("catalogue contains distinct fictional cards with explicit lifecycle metadata", () => {
  assert.equal(SKILL_CARD_CATALOG.size, 5);
  assert.equal(new Set(SKILL_CARD_IDS).size, 5);
  for (const card of SKILL_CARD_CATALOG.list()) {
    assert.ok(["action", "passive", "reaction"].includes(card.category));
    assert.ok(card.timing.trigger && card.timing.duration && card.timing.removal);
  }
});

test("catalogue rejects duplicates and protects its records and list", () => {
  const card = base();
  assert.throws(() => createSkillCardCatalog([card, card]), /duplicate skill-card id/);
  assert.throws(() => createSkillCardCatalog({}), TypeError);
  const listed = SKILL_CARD_CATALOG.list();
  assert.equal(Object.isFrozen(listed), true);
  assert.equal(Object.isFrozen(listed[0].effects[0]), true);
  assert.throws(() => listed.push(card), TypeError);
  assert.equal(Reflect.set(listed[0], "name", "Changed"), false);
  assert.notEqual(listed[0].name, "Changed");
  assert.notEqual(listed[0].name, "Changed");
  assert.equal(getSkillCard("margin-note").name, "Margin Note");
  assert.equal(getSkillCard("missing"), null);
});
