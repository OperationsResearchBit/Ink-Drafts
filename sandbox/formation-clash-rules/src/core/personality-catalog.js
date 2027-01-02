import { createPersonality } from "./personality.js";

/**
 * Small fictional play-style catalogue for the disconnected Formation Clash
 * sandbox. Modifier values are provisional and require rules-owner approval.
 */

const CATALOG_RECORDS = Object.freeze([
  createPersonality({
    id: "curious-cartographer",
    name: "Curious Cartographer",
    description: "Enjoys exploring options and learning from each completed match.",
    traits: ["curious", "adaptable"],
    modifiers: [
      { key: "style_mastery", value: 1 },
    ],
  }),
  createPersonality({
    id: "patient-archivist",
    name: "Patient Archivist",
    description: "Values steady reflection, clear records and consistent progress.",
    traits: ["patient", "methodical"],
    modifiers: [
      { key: "match_score", value: 1 },
    ],
  }),
  createPersonality({
    id: "expressive-host",
    name: "Expressive Host",
    description: "Makes shared sessions welcoming and celebrates group achievements.",
    traits: ["expressive", "collaborative"],
    modifiers: [
      { key: "teamwork_score", value: 1 },
    ],
  }),
]);

function assertCatalogId(id) {
  if (typeof id !== "string" || !id.trim() || id !== id.trim()) {
    throw new TypeError("personality lookup id must be a non-empty trimmed string");
  }
}

/**
 * Build a read-only registry. The registry never exposes its backing Map or
 * mutable record collections; every record is recreated and frozen.
 */
export function createPersonalityCatalog(records = CATALOG_RECORDS) {
  if (!Array.isArray(records)) throw new TypeError("personality catalog must be an array");

  const byId = new Map();
  for (const source of records) {
    if (!source || typeof source !== "object" || Array.isArray(source)) {
      throw new TypeError("personality catalog entries must be objects");
    }
    const record = createPersonality({
      id: source.id,
      name: source.name,
      description: source.description,
      traits: source.traits,
      modifiers: source.modifiers,
    });
    if (byId.has(record.id)) throw new RangeError(`duplicate personality id: ${record.id}`);
    byId.set(record.id, record);
  }

  const ordered = Object.freeze([...byId.values()]);
  return Object.freeze({
    size: ordered.length,
    has(id) {
      assertCatalogId(id);
      return byId.has(id);
    },
    get(id) {
      assertCatalogId(id);
      return byId.get(id) ?? null;
    },
    list() {
      return ordered;
    },
  });
}

export const PERSONALITY_CATALOG = createPersonalityCatalog();
export const PERSONALITY_IDS = Object.freeze(PERSONALITY_CATALOG.list().map(({ id }) => id));

export function getPersonality(id) {
  return PERSONALITY_CATALOG.get(id);
}
