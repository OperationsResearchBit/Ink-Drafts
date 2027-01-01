import { createCard, CARD_TYPES } from "./tactics-cards.js";

// Small starter examples for the disconnected demo; all effects are provisional.
export const SAMPLE_CARDS = Object.freeze([
  createCard({
    id: "quick-strike",
    name: "Quick Strike",
    type: CARD_TYPES.quick,
    cost: 1,
    description: "The next attack receives a small attack bonus.",
    effect: state => {
      state.nextAttackBonus = (state.nextAttackBonus ?? 0) + 1;
    },
  }),
  createCard({
    id: "shield-wall",
    name: "Shield Wall",
    type: CARD_TYPES.passive,
    cost: 1,
    description: "Add a defensive bonus while this prototype card remains in play.",
    effect: state => {
      state.defenseBonus = (state.defenseBonus ?? 0) + 1;
    },
  }),
]);
