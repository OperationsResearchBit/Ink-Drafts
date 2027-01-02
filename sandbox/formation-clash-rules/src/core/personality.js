/**
 * Fictional, non-tactical personality records for the disconnected Formation
 * Clash sandbox. Values and modifier policies are provisional design examples.
 */

export const PERSONALITY_TRAITS = Object.freeze([
  "curious",
  "expressive",
  "methodical",
  "collaborative",
  "adaptable",
  "patient",
]);

export const PERSONALITY_MODIFIER_POLICIES = Object.freeze({
  match_score: Object.freeze({ mode: "additive", min: 0, max: 2 }),
  teamwork_score: Object.freeze({ mode: "capped", min: 0, max: 2, combinedCap: 2 }),
  style_mastery: Object.freeze({ mode: "exclusive", min: 0, max: 2 }),
});

const VALID_TRAITS = new Set(PERSONALITY_TRAITS);
const VALID_MODIFIER_KEYS = new Set(Object.keys(PERSONALITY_MODIFIER_POLICIES));
const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function assertText(value, label, maxLength) {
  if (typeof value !== "string" || !value.trim() || value !== value.trim()) {
    throw new TypeError(`${label} must be a non-empty trimmed string`);
  }
  if (value.length > maxLength) throw new RangeError(`${label} is too long`);
}

function assertId(id, label = "personality id") {
  if (typeof id !== "string" || !ID_PATTERN.test(id)) {
    throw new TypeError(`${label} must be a lowercase kebab-case identifier`);
  }
}

function cloneModifier(modifier, index) {
  if (!modifier || typeof modifier !== "object" || Array.isArray(modifier)) {
    throw new TypeError(`modifiers[${index}] must be an object`);
  }
  const keys = Object.keys(modifier).sort();
  if (keys.join(",") !== "key,value") {
    throw new TypeError(`modifiers[${index}] must contain only key and value`);
  }
  const policy = PERSONALITY_MODIFIER_POLICIES[modifier.key];
  if (!policy) throw new RangeError(`unknown personality modifier: ${modifier.key}`);
  if (typeof modifier.value !== "number" || !Number.isFinite(modifier.value)) {
    throw new TypeError(`modifiers[${index}].value must be finite`);
  }
  if (modifier.value < policy.min || modifier.value > policy.max) {
    throw new RangeError(`modifiers[${index}].value is outside the allowed range`);
  }
  return Object.freeze({ key: modifier.key, value: modifier.value });
}

/**
 * Create an immutable fictional personality record.
 *
 * Numeric values are provisional examples, not approved balance rules.
 */
export function createPersonality(input = {}) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new TypeError("personality input must be an object");
  }
  const allowedKeys = new Set(["id", "name", "description", "traits", "modifiers"]);
  for (const key of Object.keys(input)) {
    if (!allowedKeys.has(key)) throw new TypeError(`unknown personality field: ${key}`);
  }
  const { id, name, description, traits = [], modifiers = [] } = input;
  assertId(id);
  assertText(name, "personality name", 48);
  assertText(description, "personality description", 180);
  if (!Array.isArray(traits)) throw new TypeError("traits must be an array");
  if (!Array.isArray(modifiers)) throw new TypeError("modifiers must be an array");

  const normalizedTraits = traits.map((trait, index) => {
    if (typeof trait !== "string" || !VALID_TRAITS.has(trait)) {
      throw new RangeError(`unknown personality trait at index ${index}: ${trait}`);
    }
    return trait;
  });
  if (new Set(normalizedTraits).size !== normalizedTraits.length) {
    throw new RangeError("personality traits must be unique");
  }

  const normalizedModifiers = modifiers.map(cloneModifier);
  const modifierKeys = normalizedModifiers.map(({ key }) => key);
  if (new Set(modifierKeys).size !== modifierKeys.length) {
    throw new RangeError("personality modifier keys must be unique per record");
  }

  return Object.freeze({
    id,
    name,
    description,
    traits: Object.freeze([...normalizedTraits]),
    modifiers: Object.freeze(normalizedModifiers),
  });
}

function readModifierEntries(groups) {
  if (!Array.isArray(groups)) throw new TypeError("modifier groups must be an array");
  return groups.flatMap((group, groupIndex) => {
    if (!Array.isArray(group)) throw new TypeError(`modifier group ${groupIndex} must be an array`);
    return group.map((modifier, index) => cloneModifier(modifier, index));
  });
}

/**
 * Combine modifier groups using the explicit policy table:
 * - match_score: sum, then cap at 3 (provisional).
 * - teamwork_score: sum, then cap at 2 (provisional).
 * - style_mastery: mutually exclusive; a second contribution is rejected.
 */
export function combinePersonalityModifiers(...groups) {
  const entries = readModifierEntries(groups);
  const totals = Object.create(null);
  const counts = Object.create(null);

  for (const { key, value } of entries) {
    const policy = PERSONALITY_MODIFIER_POLICIES[key];
    counts[key] = (counts[key] ?? 0) + 1;
    if (policy.mode === "exclusive" && counts[key] > 1) {
      throw new RangeError(`modifier ${key} is mutually exclusive`);
    }
    totals[key] = (totals[key] ?? 0) + value;
  }

  for (const [key, total] of Object.entries(totals)) {
    const policy = PERSONALITY_MODIFIER_POLICIES[key];
    if (!Number.isFinite(total)) throw new RangeError(`combined modifier ${key} overflowed`);
    if (policy.mode === "capped") totals[key] = Math.min(total, policy.combinedCap);
  }
  return Object.freeze({ ...totals });
}
