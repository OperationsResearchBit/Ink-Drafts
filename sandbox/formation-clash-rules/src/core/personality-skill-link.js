import { getPersonality } from "./personality-catalog.js";
import { getSkillCard } from "./skill-cards-catalog.js";

/**
 * Fictional personality-to-card affinity. Matching creates a small, explainable
 * rank variation for this sandbox only; it is not a real-world skill assessment.
 * The +1 adjustment and rank cap are provisional balance examples.
 */

export const PERSONALITY_TRAIT_SKILL_TAGS = Object.freeze({
  curious: Object.freeze(["creativity", "adaptability"]),
  expressive: Object.freeze(["creativity", "collaboration"]),
  methodical: Object.freeze(["focus", "reflection"]),
  collaborative: Object.freeze(["collaboration"]),
  adaptable: Object.freeze(["adaptability"]),
  patient: Object.freeze(["focus", "reflection"]),
});

export const SKILL_LOADOUT_LIMIT = 5;
export const EFFECTIVE_SKILL_RANK_CAP = 3;
export const TRAIT_MATCH_RANK_BONUS = 1;

const PRESET_RECORDS = [
  {
    id: "open-sketch",
    name: "Open Sketch",
    description: "A varied starter set for trying different creative options.",
    cardIds: ["margin-note", "second-draft", "fresh-perspective"],
  },
  {
    id: "shared-studio",
    name: "Shared Studio",
    description: "A group-oriented set with a public creative token option.",
    cardIds: ["shared-palette", "steady-gallery", "margin-note"],
  },
  {
    id: "quiet-practice",
    name: "Quiet Practice",
    description: "A compact set focused on reflection and steady expression.",
    cardIds: ["steady-gallery", "fresh-perspective"],
  },
];

function freezePreset(source) {
  return Object.freeze({
    id: source.id,
    name: source.name,
    description: source.description,
    cardIds: Object.freeze([...source.cardIds]),
  });
}

export const SKILL_LOADOUT_PRESETS = Object.freeze(PRESET_RECORDS.map(freezePreset));

function assertIdentifier(value, label) {
  if (typeof value !== "string" || !value.trim() || value !== value.trim()) {
    throw new TypeError(`${label} must be a non-empty trimmed string`);
  }
}

export function getSkillLoadoutPreset(id) {
  assertIdentifier(id, "loadout preset id");
  return SKILL_LOADOUT_PRESETS.find(preset => preset.id === id) ?? null;
}

function resolveCard(cardId, personality) {
  assertIdentifier(cardId, "skill-card id");
  const card = getSkillCard(cardId);
  if (!card) throw new RangeError(`unknown skill-card id: ${cardId}`);

  const matches = [];
  for (const trait of personality.traits) {
    const allowedTags = PERSONALITY_TRAIT_SKILL_TAGS[trait] ?? [];
    const matchedTags = card.skillTags.filter(tag => allowedTags.includes(tag));
    if (matchedTags.length) {
      matches.push(Object.freeze({
        trait,
        skillTags: Object.freeze(matchedTags),
      }));
    }
  }

  const rankAdjustment = matches.length ? TRAIT_MATCH_RANK_BONUS : 0;
  const effectiveRank = Math.min(EFFECTIVE_SKILL_RANK_CAP, card.rank + rankAdjustment);
  return Object.freeze({
    card,
    baseRank: card.rank,
    effectiveRank,
    rankAdjustment,
    rankUse: "display_only",
    competitivePowerImpact: false,
    matchedTraits: Object.freeze(matches),
    explanation: matches.length
      ? `+1 rank: ${matches.map(match => match.trait).join(", ")} matches ${card.skillTags.join(", ")}.`
      : "No personality trait matches this card's skill tags; base rank is unchanged.",
  });
}

/**
 * Resolve either a named preset or a caller-supplied card ID list.
 * Empty caller-supplied loadouts are valid. Duplicate/unknown IDs are rejected.
 */
export function resolveSkillLoadout(input = {}) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new TypeError("loadout request must be an object");
  }
  for (const key of Object.keys(input)) {
    if (!["personalityId", "presetId", "cardIds"].includes(key)) {
      throw new TypeError(`unknown loadout request field: ${key}`);
    }
  }
  const { personalityId, presetId, cardIds } = input;
  assertIdentifier(personalityId, "personality id");
  const personality = getPersonality(personalityId);
  if (!personality) throw new RangeError(`unknown personality id: ${personalityId}`);

  const hasPreset = presetId !== undefined;
  const hasCards = cardIds !== undefined;
  if (hasPreset === hasCards) {
    throw new TypeError("provide exactly one of presetId or cardIds");
  }

  let selectedIds;
  let resolvedPresetId = null;
  if (hasPreset) {
    assertIdentifier(presetId, "loadout preset id");
    const preset = getSkillLoadoutPreset(presetId);
    if (!preset) throw new RangeError(`unknown loadout preset: ${presetId}`);
    selectedIds = [...preset.cardIds];
    resolvedPresetId = preset.id;
  } else {
    if (!Array.isArray(cardIds)) throw new TypeError("cardIds must be an array");
    selectedIds = [...cardIds];
  }

  if (selectedIds.length > SKILL_LOADOUT_LIMIT) {
    throw new RangeError(`loadout cannot contain more than ${SKILL_LOADOUT_LIMIT} cards`);
  }
  if (new Set(selectedIds).size !== selectedIds.length) {
    throw new RangeError("loadout card IDs must be unique");
  }

  const entries = selectedIds.map(cardId => resolveCard(cardId, personality));
  return Object.freeze({
    personalityId: personality.id,
    presetId: resolvedPresetId,
    entries: Object.freeze(entries),
    totalCards: entries.length,
  });
}
