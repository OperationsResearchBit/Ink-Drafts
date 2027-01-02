import { createSkillCard, SKILL_CARD_TIMING } from "./skill-card.js";

/**
 * Small fictional card catalogue. Costs, ranks, effect values and timing
 * semantics are provisional design examples, not approved game rules.
 */

const SAMPLE_CARDS = Object.freeze([
  createSkillCard({
    id: "margin-note",
    name: "Margin Note",
    description: "Add a small public score mark when played.",
    skillTags: ["reflection", "craft"],
    rank: 1,
    category: "action",
    cost: 1,
    timing: SKILL_CARD_TIMING.action,
    effects: [{ kind: "score_delta", amount: 1 }],
  }),
  createSkillCard({
    id: "shared-palette",
    name: "Shared Palette",
    description: "Gain one palette token for a later creative choice.",
    skillTags: ["collaboration", "creativity"],
    rank: 2,
    category: "action",
    cost: 2,
    timing: SKILL_CARD_TIMING.action,
    effects: [{ kind: "grant_token", token: "palette", amount: 1 }],
  }),
  createSkillCard({
    id: "second-draft",
    name: "Second Draft",
    description: "Keep one reroll token ready for the next public score event.",
    skillTags: ["adaptability", "reflection"],
    rank: 1,
    category: "reaction",
    cost: 1,
    timing: SKILL_CARD_TIMING.reaction,
    effects: [{ kind: "grant_token", token: "reroll", amount: 1 }],
  }),
  createSkillCard({
    id: "steady-gallery",
    name: "Steady Gallery",
    description: "While equipped, maintain the inspired status.",
    skillTags: ["focus", "reflection"],
    rank: 2,
    category: "passive",
    cost: 2,
    timing: SKILL_CARD_TIMING.passive,
    effects: [{ kind: "set_status", status: "inspired" }],
  }),
  createSkillCard({
    id: "fresh-perspective",
    name: "Fresh Perspective",
    description: "Clear the uncertain status when played.",
    skillTags: ["adaptability", "creativity"],
    rank: 1,
    category: "action",
    cost: 1,
    timing: SKILL_CARD_TIMING.action,
    effects: [{ kind: "clear_status", status: "uncertain" }],
  }),
]);

function assertCardId(id) {
  if (typeof id !== "string" || !id.trim() || id !== id.trim()) {
    throw new TypeError("skill-card lookup id must be a non-empty trimmed string");
  }
}

export function createSkillCardCatalog(records = SAMPLE_CARDS) {
  if (!Array.isArray(records)) throw new TypeError("skill-card catalog must be an array");
  const byId = new Map();
  for (const source of records) {
    const card = createSkillCard(source);
    if (byId.has(card.id)) throw new RangeError(`duplicate skill-card id: ${card.id}`);
    byId.set(card.id, card);
  }
  const ordered = Object.freeze([...byId.values()]);
  return Object.freeze({
    size: ordered.length,
    has(id) {
      assertCardId(id);
      return byId.has(id);
    },
    get(id) {
      assertCardId(id);
      return byId.get(id) ?? null;
    },
    list() {
      return ordered;
    },
  });
}

export const SKILL_CARD_CATALOG = createSkillCardCatalog();
export const SKILL_CARD_IDS = Object.freeze(SKILL_CARD_CATALOG.list().map(({ id }) => id));

export function getSkillCard(id) {
  return SKILL_CARD_CATALOG.get(id);
}
