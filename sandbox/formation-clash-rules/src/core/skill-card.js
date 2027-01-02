/**
 * Declarative fictional skill-card schema for the disconnected Formation Clash
 * sandbox. This module validates data only; it never executes effects.
 * All ranks, costs, amounts and lifecycle semantics are provisional.
 */

export const SKILL_CARD_CATEGORIES = Object.freeze({
  action: "action",
  passive: "passive",
  reaction: "reaction",
});

export const SKILL_CARD_TAGS = Object.freeze([
  "creativity",
  "focus",
  "collaboration",
  "adaptability",
  "reflection",
  "craft",
]);

export const SKILL_CARD_RANKS = Object.freeze([1, 2, 3]);

export const SKILL_CARD_TIMING = Object.freeze({
  action: Object.freeze({
    trigger: "on_play",
    duration: "instant",
    removal: "discard_after_resolution",
  }),
  passive: Object.freeze({
    trigger: "while_equipped",
    duration: "equipped",
    removal: "revert_on_unequip",
  }),
  reaction: Object.freeze({
    trigger: "before_public_score",
    duration: "next_event",
    removal: "discard_after_trigger",
  }),
});

const VALID_CATEGORIES = new Set(Object.values(SKILL_CARD_CATEGORIES));
const VALID_TAGS = new Set(SKILL_CARD_TAGS);
const VALID_RANKS = new Set(SKILL_CARD_RANKS);
const VALID_TOKENS = new Set(["reroll", "palette"]);
const VALID_STATUSES = new Set(["inspired", "uncertain", "celebrated"]);
const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function assertText(value, label, maxLength) {
  if (typeof value !== "string" || !value.trim() || value !== value.trim()) {
    throw new TypeError(`${label} must be a non-empty trimmed string`);
  }
  if (value.length > maxLength) throw new RangeError(`${label} is too long`);
}

function assertExactKeys(value, expected, label) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new TypeError(`${label} must be an object`);
  }
  const actual = Object.keys(value).sort();
  const wanted = [...expected].sort();
  if (actual.length !== wanted.length || actual.some((key, index) => key !== wanted[index])) {
    throw new TypeError(`${label} must contain exactly: ${wanted.join(", ")}`);
  }
}

function cloneTiming(timing, category) {
  assertExactKeys(timing, ["trigger", "duration", "removal"], "timing");
  const expected = SKILL_CARD_TIMING[category];
  if (!expected) throw new RangeError(`unknown skill-card category: ${category}`);
  for (const field of ["trigger", "duration", "removal"]) {
    if (timing[field] !== expected[field]) {
      throw new RangeError(`unsupported ${category} timing ${field}: ${timing[field]}`);
    }
  }
  return Object.freeze({
    trigger: expected.trigger,
    duration: expected.duration,
    removal: expected.removal,
  });
}

function cloneEffect(effect, index) {
  if (!effect || typeof effect !== "object" || Array.isArray(effect)) {
    throw new TypeError(`effects[${index}] must be an object`);
  }
  switch (effect.kind) {
    case "score_delta":
      assertExactKeys(effect, ["kind", "amount"], `effects[${index}]`);
      if (!Number.isInteger(effect.amount) || effect.amount < -2 || effect.amount > 2) {
        throw new RangeError(`effects[${index}].amount must be an integer from -2 to 2`);
      }
      return Object.freeze({ kind: effect.kind, amount: effect.amount });
    case "grant_token":
      assertExactKeys(effect, ["kind", "token", "amount"], `effects[${index}]`);
      if (!VALID_TOKENS.has(effect.token)) throw new RangeError(`unknown token: ${effect.token}`);
      if (!Number.isInteger(effect.amount) || effect.amount !== 1) {
        throw new RangeError(`effects[${index}].amount must equal 1`);
      }
      return Object.freeze({ kind: effect.kind, token: effect.token, amount: effect.amount });
    case "set_status":
      assertExactKeys(effect, ["kind", "status"], `effects[${index}]`);
      if (!VALID_STATUSES.has(effect.status)) throw new RangeError(`unknown status: ${effect.status}`);
      return Object.freeze({ kind: effect.kind, status: effect.status });
    case "clear_status":
      assertExactKeys(effect, ["kind", "status"], `effects[${index}]`);
      if (!VALID_STATUSES.has(effect.status)) throw new RangeError(`unknown status: ${effect.status}`);
      return Object.freeze({ kind: effect.kind, status: effect.status });
    default:
      throw new RangeError(`unknown skill-card effect kind: ${effect.kind}`);
  }
}

/**
 * Validate and freeze a skill-card descriptor. No effect is executed here.
 */
export function createSkillCard(input = {}) {
  assertExactKeys(input, [
    "id", "name", "description", "skillTags", "rank",
    "category", "cost", "timing", "effects",
  ], "skill card");

  if (typeof input.id !== "string" || !ID_PATTERN.test(input.id)) {
    throw new TypeError("skill-card id must be lowercase kebab-case");
  }
  if (input.id.length > 64) throw new RangeError("skill-card id is too long");
  assertText(input.name, "skill-card name", 48);
  assertText(input.description, "skill-card description", 180);
  if (!Array.isArray(input.skillTags)) throw new TypeError("skillTags must be an array");
  const tags = Array.from(input.skillTags, (tag, index) => {
    if (typeof tag !== "string" || !VALID_TAGS.has(tag)) {
      throw new RangeError(`unknown skill tag at index ${index}: ${tag}`);
    }
    return tag;
  });
  if (new Set(tags).size !== tags.length) throw new RangeError("skillTags must be unique");
  if (!VALID_RANKS.has(input.rank)) throw new RangeError("rank must be 1, 2 or 3");
  if (!VALID_CATEGORIES.has(input.category)) throw new RangeError(`unknown skill-card category: ${input.category}`);
  if (!Number.isInteger(input.cost) || input.cost < 0 || input.cost > 3) {
    throw new RangeError("cost must be an integer from 0 to 3");
  }
  if (!Array.isArray(input.effects) || input.effects.length < 1 || input.effects.length > 3) {
    throw new RangeError("effects must contain between one and three descriptors");
  }

  return Object.freeze({
    id: input.id,
    name: input.name,
    description: input.description,
    skillTags: Object.freeze(tags),
    rank: input.rank,
    category: input.category,
    cost: input.cost,
    timing: cloneTiming(input.timing, input.category),
    effects: Object.freeze(Array.from(input.effects, cloneEffect)),
  });
}
