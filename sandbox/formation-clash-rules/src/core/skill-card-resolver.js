import { getSkillCard } from "./skill-cards-catalog.js";

const TOKEN_KEYS = Object.freeze(["reroll", "palette"]);
const STATUS_KEYS = Object.freeze(["inspired", "uncertain", "celebrated"]);
const STATE_KEYS = Object.freeze([
  "ownerId", "resources", "publicScore", "tokens", "statuses", "zones",
  "activePassives", "armedReactions", "processedCommandIds", "commandFingerprints", "processedEventIds",
]);

function isRecord(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

function exactKeys(value, keys, label, optional = []) {
  if (!isRecord(value)) throw new TypeError(`${label} must be a plain object`);
  const actual = Object.keys(value);
  const allowed = new Set([...keys, ...optional]);
  const missing = keys.filter(key => !Object.hasOwn(value, key));
  const unsupported = actual.filter(key => !allowed.has(key));
  if (missing.length) throw new TypeError(`${label} is missing required fields: ${missing.join(", ")}`);
  if (unsupported.length) throw new TypeError(`${label} contains unsupported field: ${unsupported.join(", ")}`);
}
function assertId(value, label) {
  if (typeof value !== "string" || !value.trim() || value !== value.trim()) {
    throw new TypeError(`${label} must be a non-empty trimmed string`);
  }
}

function assertNonNegativeSafeInteger(value, label) {
  if (!Number.isSafeInteger(value) || value < 0) {
    throw new RangeError(`${label} must be a non-negative safe integer`);
  }
}

function freezeTree(value) {
  if (!value || typeof value !== "object" || Object.isFrozen(value)) return value;
  for (const child of Object.values(value)) freezeTree(child);
  return Object.freeze(value);
}

function cloneState(state) {
  return {
    ownerId: state.ownerId,
    resources: { action: state.resources.action },
    publicScore: state.publicScore,
    tokens: { reroll: state.tokens.reroll, palette: state.tokens.palette },
    statuses: {
      inspired: state.statuses.inspired,
      uncertain: state.statuses.uncertain,
      celebrated: state.statuses.celebrated,
    },
    zones: {
      hand: [...state.zones.hand],
      field: [...state.zones.field],
      discard: [...state.zones.discard],
    },
    activePassives: state.activePassives.map(effect => ({ ...effect })),
    armedReactions: (state.armedReactions ?? []).map(reaction => ({ ...reaction })),
    processedCommandIds: [...state.processedCommandIds],
    commandFingerprints: { ...state.commandFingerprints },
    processedEventIds: [...state.processedEventIds],
  };
}

function assertUniqueStrings(values, label) {
  if (!Array.isArray(values)) throw new TypeError(`${label} must be an array`);
  for (const value of values) assertId(value, `${label} entry`);
  if (new Set(values).size !== values.length) throw new RangeError(`${label} must be unique`);
}

function validateState(state) {
  exactKeys(state, STATE_KEYS, "skill-card state");
  assertId(state.ownerId, "ownerId");
  exactKeys(state.resources, ["action"], "resources");
  assertNonNegativeSafeInteger(state.resources.action, "resources.action");
  if (!Number.isSafeInteger(state.publicScore)) throw new RangeError("publicScore must be a safe integer");
  exactKeys(state.tokens, TOKEN_KEYS, "tokens");
  for (const key of TOKEN_KEYS) assertNonNegativeSafeInteger(state.tokens[key], `tokens.${key}`);
  exactKeys(state.statuses, STATUS_KEYS, "statuses");
  for (const key of STATUS_KEYS) {
    if (typeof state.statuses[key] !== "boolean") throw new TypeError(`statuses.${key} must be boolean`);
  }
  exactKeys(state.zones, ["hand", "field", "discard"], "zones");
  const allIds = [];
  for (const zone of ["hand", "field", "discard"]) {
    assertUniqueStrings(state.zones[zone], `zones.${zone}`);
    for (const cardId of state.zones[zone]) {
      const card = getSkillCard(cardId);
      if (!card) throw new RangeError(`unknown card in ${zone}: ${cardId}`);
      if (zone === "field" && card.category === "action") {
        throw new RangeError("action cards cannot remain in the field");
      }
      allIds.push(cardId);
    }
  }
  if (new Set(allIds).size !== allIds.length) throw new RangeError("a physical card ID cannot occupy multiple zones");
  if (!Array.isArray(state.armedReactions)) throw new TypeError("armedReactions must be an array");
  const armedCardIds = [];
  for (const reaction of state.armedReactions) {
    exactKeys(reaction, ["cardId", "eventId"], "armed reaction");
    assertId(reaction.cardId, "armed reaction cardId");
    assertId(reaction.eventId, "armed reaction eventId");
    armedCardIds.push(reaction.cardId);
    const card = getSkillCard(reaction.cardId);
    if (!card || card.category !== "reaction" || !state.zones.field.includes(reaction.cardId)) {
      throw new RangeError("armed reaction must refer to a reaction card in the field");
    }
  }
  if (new Set(armedCardIds).size !== armedCardIds.length) throw new RangeError("a reaction card can only be armed once");
  assertUniqueStrings(state.processedCommandIds, "processedCommandIds");
  if (!isRecord(state.commandFingerprints)) throw new TypeError("commandFingerprints must be a plain object");
  const fingerprintIds = Object.keys(state.commandFingerprints);
  for (const id of fingerprintIds) {
    assertId(id, "command fingerprint ID");
    assertId(state.commandFingerprints[id], "command fingerprint");
  }
  if (fingerprintIds.length !== state.processedCommandIds.length ||
      state.processedCommandIds.some(id => !Object.hasOwn(state.commandFingerprints, id))) {
    throw new RangeError("command fingerprints must correspond one-to-one with processed command IDs");
  }
  assertUniqueStrings(state.processedEventIds, "processedEventIds");
  if (!Array.isArray(state.activePassives)) throw new TypeError("activePassives must be an array");
  const activeStatuses = new Set();
  for (const active of state.activePassives) {
    exactKeys(active, ["cardId", "status", "previousValue"], "active passive");
    assertId(active.cardId, "active passive cardId");
    if (!STATUS_KEYS.includes(active.status)) throw new RangeError("active passive status is invalid");
    if (typeof active.previousValue !== "boolean") throw new TypeError("active passive previousValue must be boolean");
    const card = getSkillCard(active.cardId);
    if (!card || card.category !== "passive" || !state.zones.field.includes(active.cardId)) {
      throw new RangeError("active passive must refer to a passive card in the field");
    }
    if (activeStatuses.has(active.status)) throw new RangeError("only one passive may own a status at a time");
    activeStatuses.add(active.status);
  }
  for (const cardId of state.zones.field) {
    const card = getSkillCard(cardId);
    if (card.category === "passive" && !state.activePassives.some(active => active.cardId === cardId)) {
      throw new RangeError("equipped passive is missing its active effect record");
    }
    if (card.category === "reaction" && !state.armedReactions.some(active => active.cardId === cardId)) {
      throw new RangeError("reaction card in field is missing its event binding");
    }
  }
  for (const active of state.activePassives) {
    if (!state.zones.field.includes(active.cardId)) {
      throw new RangeError("active passive card is not equipped");
    }
  }
}

function result(ok, state, reason = null, duplicate = false) {
  return Object.freeze({ ok, state, reason, duplicate });
}

function applyEffect(draft, effect) {
  if (effect.kind === "score_delta") {
    const next = draft.publicScore + effect.amount;
    if (!Number.isSafeInteger(next)) throw new RangeError("public score would overflow");
    draft.publicScore = next;
    return;
  }
  if (effect.kind === "grant_token") {
    const next = draft.tokens[effect.token] + effect.amount;
    if (!Number.isSafeInteger(next)) throw new RangeError("token count would overflow");
    draft.tokens[effect.token] = next;
    return;
  }
  if (effect.kind === "clear_status") {
    draft.statuses[effect.status] = false;
    return;
  }
  throw new RangeError(`effect ${effect.kind} is not valid in this resolution window`);
}

function appendCommand(draft, commandId, fingerprint) {
  draft.processedCommandIds.push(commandId);
  draft.commandFingerprints[commandId] = fingerprint;
}

function finalize(draft) {
  validateState(draft);
  return freezeTree(draft);
}

/**
 * Create a frozen, validated initial state for the disconnected card resolver.
 */
export function createSkillCardState({
  ownerId,
  action = 0,
  publicScore = 0,
  hand = [],
  tokens = {},
  statuses = {},
} = {}) {
  if (!isRecord(tokens) || Object.keys(tokens).some(key => !TOKEN_KEYS.includes(key))) {
    throw new TypeError("tokens may contain only reroll and palette");
  }
  if (!isRecord(statuses) || Object.keys(statuses).some(key => !STATUS_KEYS.includes(key))) {
    throw new TypeError("statuses may contain only inspired, uncertain and celebrated");
  }
  const state = {
    ownerId,
    resources: { action },
    publicScore,
    tokens: {
      reroll: tokens.reroll ?? 0,
      palette: tokens.palette ?? 0,
    },
    statuses: {
      inspired: statuses.inspired ?? false,
      uncertain: statuses.uncertain ?? false,
      celebrated: statuses.celebrated ?? false,
    },
    zones: { hand: [...hand], field: [], discard: [] },
    activePassives: [],
    armedReactions: [],
    processedCommandIds: [],
    commandFingerprints: {},
    processedEventIds: [],
  };
  validateState(state);
  return finalize(state);
}

/**
 * Play a declarative card from hand. The input snapshot is never mutated.
 * A repeated command ID returns the original state as a successful no-op.
 */
export function resolveSkillCardPlay(state, command = {}) {
  validateState(state);
  exactKeys(command, ["ownerId", "cardId", "commandId"], "play command", ["window", "publicEventId"]);
  const { ownerId, cardId, commandId, window = "main", publicEventId } = command;
  assertId(ownerId, "ownerId");
  assertId(cardId, "cardId");
  assertId(commandId, "commandId");
  if (ownerId !== state.ownerId) return result(false, state, "owner_mismatch");
  const playFingerprint = `play:${cardId}:${window}:${publicEventId ?? ""}`;
  if (state.processedCommandIds.includes(commandId)) {
    return state.commandFingerprints[commandId] === playFingerprint
      ? result(true, state, null, true)
      : result(false, state, "command_id_conflict");
  }
  const card = getSkillCard(cardId);
  if (!card) return result(false, state, "unknown_card");
  if (card.category === "reaction") {
    if (window !== "before_public_score" || typeof publicEventId !== "string" || !publicEventId.trim() || publicEventId !== publicEventId.trim()) return result(false, state, "invalid_play_window");
    if (state.processedEventIds.includes(publicEventId)) return result(false, state, "event_already_processed");
  } else if (window !== "main" || publicEventId !== undefined) {
    return result(false, state, "invalid_play_window");
  }
  if (!state.zones.hand.includes(cardId)) return result(false, state, "card_not_in_hand");
  if (state.resources.action < card.cost) return result(false, state, "insufficient_action");

  const draft = cloneState(state);
  draft.resources.action -= card.cost;
  draft.zones.hand = draft.zones.hand.filter(id => id !== cardId);

  try {
    if (card.category === "action") {
      for (const effect of card.effects) applyEffect(draft, effect);
      draft.zones.discard.push(cardId);
    } else if (card.category === "passive") {
      for (const effect of card.effects) {
        if (effect.kind !== "set_status") throw new RangeError("passive cards may only set reversible public statuses");
        if (draft.activePassives.some(active => active.status === effect.status)) {
          throw new RangeError(`status already controlled by an active passive: ${effect.status}`);
        }
        draft.activePassives.push({
          cardId,
          status: effect.status,
          previousValue: draft.statuses[effect.status],
        });
        draft.statuses[effect.status] = true;
      }
      draft.zones.field.push(cardId);
    } else if (card.category === "reaction") {
      for (const effect of card.effects) {
        if (!["score_delta", "grant_token"].includes(effect.kind)) {
          throw new RangeError("reaction cards may only adjust public score or grant a token");
        }
      }
      draft.armedReactions.push({ cardId, eventId: publicEventId });
      draft.zones.field.push(cardId);
    } else {
      throw new RangeError("unsupported card category");
    }
    appendCommand(draft, commandId, playFingerprint);
    return result(true, finalize(draft));
  } catch (error) {
    return result(false, state, error instanceof Error ? error.message : "effect_failed");
  }
}

/**
 * Resolve one public score event and consume every armed reaction exactly once.
 */
export function resolvePublicScoreEvent(state, command = {}) {
  validateState(state);
  exactKeys(command, ["eventId"], "public score event", ["scoreDelta"]);
  const { eventId, scoreDelta = 0 } = command;
  assertId(eventId, "eventId");
  if (!Number.isSafeInteger(scoreDelta)) throw new RangeError("scoreDelta must be a safe integer");
  if (state.processedEventIds.includes(eventId)) return result(true, state, null, true);

  const draft = cloneState(state);
  try {
    const reactions = draft.armedReactions.filter(reaction => reaction.eventId === eventId);
    for (const reaction of reactions) {
      const card = getSkillCard(reaction.cardId);
      for (const effect of card.effects) applyEffect(draft, effect);
      draft.zones.field = draft.zones.field.filter(id => id !== reaction.cardId);
      draft.zones.discard.push(reaction.cardId);
    }
    draft.armedReactions = draft.armedReactions.filter(reaction => reaction.eventId !== eventId);
    const nextScore = draft.publicScore + scoreDelta;
    if (!Number.isSafeInteger(nextScore)) throw new RangeError("score_overflow");
    draft.publicScore = nextScore;
    draft.processedEventIds.push(eventId);
    return result(true, finalize(draft));
  } catch (error) {
    return result(false, state, error instanceof Error ? error.message : "event_failed");
  }
}

/**
 * Remove a passive card and restore the public status value it replaced.
 */
export function unequipSkillCard(state, command = {}) {
  validateState(state);
  exactKeys(command, ["ownerId", "cardId", "commandId"], "unequip command");
  const { ownerId, cardId, commandId } = command;
  assertId(ownerId, "ownerId");
  assertId(cardId, "cardId");
  assertId(commandId, "commandId");
  if (ownerId !== state.ownerId) return result(false, state, "owner_mismatch");
  const unequipFingerprint = `unequip:${cardId}`;
  if (state.processedCommandIds.includes(commandId)) {
    return state.commandFingerprints[commandId] === unequipFingerprint
      ? result(true, state, null, true)
      : result(false, state, "command_id_conflict");
  }
  const card = getSkillCard(cardId);
  if (!card || card.category !== "passive") return result(false, state, "not_a_passive_card");
  if (!state.zones.field.includes(cardId)) return result(false, state, "passive_not_equipped");

  const draft = cloneState(state);
  const ownedEffects = draft.activePassives.filter(active => active.cardId === cardId);
  if (!ownedEffects.length) return result(false, state, "passive_effect_missing");
  for (const active of ownedEffects) draft.statuses[active.status] = active.previousValue;
  draft.activePassives = draft.activePassives.filter(active => active.cardId !== cardId);
  draft.zones.field = draft.zones.field.filter(id => id !== cardId);
  draft.zones.discard.push(cardId);
  appendCommand(draft, commandId, unequipFingerprint);
  return result(true, finalize(draft));
}
