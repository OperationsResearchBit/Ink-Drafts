import { createCard, CARD_TYPES } from "./tactics-cards.js";

function addCounter(state, key, amount) {
  const current = state[key] ?? 0;
  if (typeof current !== "number" || !Number.isFinite(current)) {
    throw new RangeError(`${key} must be a finite number`);
  }
  const next = current + amount;
  if (!Number.isFinite(next)) throw new RangeError(`${key} would overflow`);
  state[key] = next;
}

function requireTarget(state) {
  if (typeof state.selectedTargetId !== "string" || !state.selectedTargetId.trim()) {
    throw new TypeError("select a target before playing Focus Fire");
  }
  return state.selectedTargetId;
}

export const MORE_CARDS = Object.freeze([
// QUICK — temporary effect flags are consumed by the future turn/combat resolver.
  createCard({
    id: "feint",
    name: "Feint",
    type: CARD_TYPES.quick,
    cost: 1,
    description: "Your next attack ignores the target defense bonus.",
    effect: state => { state.ignoreDefenseBonus = true; },
  }),
  createCard({
    id: "volley",
    name: "Volley",
    type: CARD_TYPES.quick,
    cost: 2,
    description: "Next attack gains +3.",
    effect: state => { addCounter(state, "nextAttackBonus", 3); },
  }),
  createCard({
    id: "rally",
    name: "Rally",
    type: CARD_TYPES.quick,
    cost: 1,
    description: "Refund 1 action. Net cost is zero.",
    effect: state => {
      if (state.resources) addCounter(state.resources, "action", 1);
    },
  }),
  createCard({
    id: "patch-up",
    name: "Patch Up",
    type: CARD_TYPES.quick,
    cost: 1,
    description: "Recover 2 health, up to max.",
    effect: state => {
      const maximum = state.maxHealth ?? 10;
      const health = state.health ?? 0;
      if (typeof maximum !== "number" || !Number.isFinite(maximum) || maximum < 0 ||
          typeof health !== "number" || !Number.isFinite(health) || health < 0) {
        throw new RangeError("health and maxHealth must be finite and non-negative");
      }
      state.health = Math.min(maximum, health + 2);
    },
  }),
  createCard({
    id: "reposition",
    name: "Reposition",
    type: CARD_TYPES.quick,
    cost: 1,
    description: "+1 movement this turn.",
    effect: state => { addCounter(state, "movementBonus", 1); },
  }),
  createCard({
    id: "command",
    name: "Command",
    type: CARD_TYPES.quick,
    cost: 0,
    description: "Draw 1 card.",
    effect: state => { addCounter(state, "drawBonus", 1); },
  }),
  createCard({
    id: "overwatch",
    name: "Overwatch",
    type: CARD_TYPES.quick,
    cost: 2,
    description: "+1 defense and +1 retaliation until your next turn.",
    effect: state => {
      addCounter(state, "defenseBonus", 1);
      addCounter(state, "retaliationDamage", 1);
      state.overwatchUntilNextTurn = true;
    },
  }),
  createCard({
    id: "focus-fire",
    name: "Focus Fire",
    type: CARD_TYPES.quick,
    cost: 2,
    description: "Mark the selected target: attacks against it get +2 this turn.",
    effect: state => {
      state.markedTargetId = requireTarget(state);
      addCounter(state, "markTargetBonus", 2);
    },
  }),

// PASSIVE — effects are applied as flags/counters; removal and expiry need resolver hooks.
  createCard({
    id: "entrench",
    name: "Entrench",
    type: CARD_TYPES.passive,
    cost: 2,
    description: "+2 defense while this card is in play.",
    effect: state => { addCounter(state, "defenseBonus", 2); },
  }),
  createCard({
    id: "sharpshooters",
    name: "Sharpshooters",
    type: CARD_TYPES.passive,
    cost: 3,
    description: "+2 accuracy while this card is in play.",
    effect: state => { addCounter(state, "accuracyBonus", 2); },
  }),
  createCard({
    id: "supply-line",
    name: "Supply Line",
    type: CARD_TYPES.passive,
    cost: 2,
    description: "+1 action at the start of each turn.",
    effect: state => { addCounter(state, "actionIncomeBonus", 1); },
  }),
  createCard({
    id: "discipline",
    name: "Discipline",
    type: CARD_TYPES.passive,
    cost: 1,
    description: "Immune to shaken.",
    effect: state => { state.immuneShaken = true; },
  }),
  createCard({
    id: "field-works",
    name: "Field Works",
    type: CARD_TYPES.passive,
    cost: 3,
    description: "+3 defense, but -1 movement.",
    effect: state => {
      addCounter(state, "defenseBonus", 3);
      addCounter(state, "movementBonus", -1);
    },
  }),
  createCard({
    id: "scout-screen",
    name: "Scout Screen",
    type: CARD_TYPES.passive,
    cost: 2,
    description: "Enemy attacks suffer -1 accuracy while this card is in play.",
    effect: state => { addCounter(state, "enemyAttackPenalty", 1); },
  }),

// HIDDEN — trigger flags are placeholders until the combat/zone event system consumes them.
  createCard({
    id: "countercharge",
    name: "Countercharge",
    type: CARD_TYPES.hidden,
    cost: 1,
    description: "When attacked, deal +2 retaliation damage, then discard.",
    effect: state => { addCounter(state, "retaliationDamage", 2); },
  }),
  createCard({
    id: "smoke-screen",
    name: "Smoke Screen",
    type: CARD_TYPES.hidden,
    cost: 1,
    description: "Opponent's next attack suffers -2, then discard.",
    effect: state => { addCounter(state, "enemyAttackPenalty", 2); },
  }),
  createCard({
    id: "reserve-line",
    name: "Reserve Line",
    type: CARD_TYPES.hidden,
    cost: 2,
    description: "The first time you would break this turn, prevent it once.",
    effect: state => { state.preventBreakOnce = true; },
  }),
  createCard({
    id: "flank",
    name: "Flank",
    type: CARD_TYPES.hidden,
    cost: 2,
    description: "Next attack gains +2 and ignores terrain penalties.",
    effect: state => {
      addCounter(state, "nextAttackBonus", 2);
      state.ignoreTerrain = true;
    },
  }),
  createCard({
    id: "ambush-fire",
    name: "Ambush Fire",
    type: CARD_TYPES.hidden,
    cost: 1,
    description: "When an enemy enters your zone, deal 2 damage, then discard.",
    effect: state => { addCounter(state, "zoneTrapDamage", 2); },
  }),
]);
