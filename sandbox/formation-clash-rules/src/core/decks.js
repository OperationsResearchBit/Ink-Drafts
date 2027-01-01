import { TacticsDeck } from "./tactics-deck.js";
import { SAMPLE_CARDS } from "./example-cards.js";
import { MORE_CARDS } from "./more-cards.js";

export const ALL_CARDS = Object.freeze([...SAMPLE_CARDS, ...MORE_CARDS]);
const CARD_BY_ID = new Map(ALL_CARDS.map(card => [card.id, card]));

export function buildDeck(ids, copies = 1) {
  if (!Array.isArray(ids)) throw new TypeError("deck card IDs must be an array");
  if (!Number.isSafeInteger(copies) || copies < 1) {
    throw new RangeError("copies must be a positive safe integer");
  }

  const cards = [];
  for (const id of ids) {
    const base = CARD_BY_ID.get(id);
    if (!base) throw new RangeError(`unknown tactics card: ${id}`);
    for (let i = 0; i < copies; i += 1) {
      // Each physical copy owns its zone state; the effect function is stateless.
      cards.push({ ...base, zone: "deck" });
    }
  }
  return new TacticsDeck(cards);
}

export const STRIKE_DECK_IDS = Object.freeze([
  "quick-strike", "feint", "volley", "focus-fire", "flank",
  "sharpshooters", "ambush-fire",
]);

export const GUARD_DECK_IDS = Object.freeze([
  "shield-wall", "entrench", "overwatch", "countercharge",
  "discipline", "field-works", "rally",
]);

export function buildStrikeDeck() {
  return buildDeck(STRIKE_DECK_IDS);
}

export function buildGuardDeck() {
  return buildDeck(GUARD_DECK_IDS);
}
