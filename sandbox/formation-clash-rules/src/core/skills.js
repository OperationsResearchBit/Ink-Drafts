export const SKILL_RANKS = Object.freeze({
  untrained: "untrained",
  trained: "trained",
  expert: "expert",
});

export const SKILL_RANK_BONUS = Object.freeze({
  untrained: 0,
  trained: 1,
  expert: 2,
});

export const SKILL_CHARACTERISTICS = Object.freeze([
  "fellowship",
  "toughness",
  "willpower",
  "perception",
  "intelligence",
  "agility",
  "strength",
]);

const VALID_RANKS = new Set(Object.values(SKILL_RANKS));
const VALID_CHARACTERISTICS = new Set(SKILL_CHARACTERISTICS);

export function createSkill({ id, name, characteristic, rank = SKILL_RANKS.untrained }) {
  if (typeof id !== "string" || !id.trim() || id !== id.trim()) {
    throw new TypeError("skill id must be a non-empty, trimmed string");
  }
  if (typeof name !== "string" || !name.trim()) throw new TypeError("skill name is required");
  if (!VALID_CHARACTERISTICS.has(characteristic)) {
    throw new RangeError(`unknown skill characteristic: ${characteristic}`);
  }
  if (!VALID_RANKS.has(rank)) throw new RangeError(`unknown skill rank: ${rank}`);
  return Object.freeze({ id, name, characteristic, rank });
}

function assertSkill(skill, label) {
  if (!skill || typeof skill !== "object" || Array.isArray(skill)) {
    throw new TypeError(`${label} must be a skill object`);
  }
  if (typeof skill.id !== "string" || !skill.id.trim() || skill.id !== skill.id.trim()) {
    throw new TypeError(`${label}.id is invalid`);
  }
  if (!VALID_CHARACTERISTICS.has(skill.characteristic)) {
    throw new RangeError(`${label}.characteristic is invalid`);
  }
  if (!VALID_RANKS.has(skill.rank)) throw new RangeError(`${label}.rank is invalid`);
}

function assertRoll(value, name) {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0 || value > 1) {
    throw new RangeError(`${name} must be between 0 and 1`);
  }
}

/**
 * Resolve a contested skill check from injected normalized rolls.
 *
 * This is a placeholder comparison helper, not an approved tabletop rule:
 * rank bonuses and tie-loss behavior must be reviewed against the selected
 * ruleset before a production game uses it.
 */
export function resolveSkillCheck(actingSkill, opposingSkill, actingRoll, opposingRoll) {
  assertSkill(actingSkill, "actingSkill");
  assertSkill(opposingSkill, "opposingSkill");
  assertRoll(actingRoll, "actingRoll");
  assertRoll(opposingRoll, "opposingRoll");

  const actingTotal = actingRoll + SKILL_RANK_BONUS[actingSkill.rank];
  const opposingTotal = opposingRoll + SKILL_RANK_BONUS[opposingSkill.rank];
  const margin = actingTotal - opposingTotal;
  return {
    success: margin > 0,
    actingTotal,
    opposingTotal,
    margin,
    tied: margin === 0,
  };
}
