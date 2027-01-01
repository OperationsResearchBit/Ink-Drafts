export const SERVER_EVENTS = Object.freeze({
  factionWar: Object.freeze({ id: "faction-war", type: "faction-war", durationHours: 48 }),
  allianceDuel: Object.freeze({ id: "alliance-duel", type: "alliance-vs-alliance", durationHours: 24 }),
});
export const DEFAULT_EVENTS = Object.freeze({
  extraActivation: Object.freeze({ id: "extra-activation", type: "default", effect: state => { state.extraActivation = true; } }),
  fogOfWar: Object.freeze({ id: "fog-of-war", type: "strategic-option", effect: state => { state.fogOfWar = true; } }),
});

function isRecord(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

function cloneData(value, seen = new WeakSet()) {
  if (value === null || typeof value === "string" || typeof value === "boolean") return value;
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value !== "object") throw new TypeError("event state must contain only JSON-safe data");
  if (seen.has(value)) throw new TypeError("event state cannot contain circular or shared references");
  seen.add(value);
  if (Array.isArray(value)) return value.map(item => cloneData(item, seen));
  if (!isRecord(value)) throw new TypeError("event state must contain only plain objects and arrays");
  const copy = {};
  for (const [key, item] of Object.entries(value)) copy[key] = cloneData(item, seen);
  return copy;
}

function commitDraft(target, draft) {
  for (const key of Object.keys(target)) {
    if (!Object.hasOwn(draft, key)) delete target[key];
  }
  for (const [key, value] of Object.entries(draft)) target[key] = value;
}

export function drawEvent(deck, state) {
  if (!Array.isArray(deck)) throw new TypeError("deck must be an array");
  if (!isRecord(state)) throw new TypeError("state must be an object");

  const fallback = deck.length === 0;
  const card = fallback ? DEFAULT_EVENTS.extraActivation : deck[0];
  if (!isRecord(card) || typeof card.id !== "string" || !card.id.trim()) {
    throw new TypeError("invalid event card");
  }
  if (card.effect !== undefined && typeof card.effect !== "function") {
    throw new TypeError("invalid event effect");
  }

  const draft = cloneData(state);
  if (typeof card.effect === "function") {
    const result = card.effect(draft);
    if (result && typeof result.then === "function") {
      throw new TypeError("event effects must be synchronous");
    }
  }
  const committedDraft = cloneData(draft);
  commitDraft(state, committedDraft);
  if (!fallback) deck.shift();
  return card;
}

export function scoreFactionWar(results) {
  if (!Array.isArray(results)) throw new TypeError("results must be an array");
  const totals = { alpha: 0, beta: 0 };
  for (const result of results) {
    if (!result || typeof result !== "object" || !Object.hasOwn(totals, result.faction)) {
      throw new RangeError("result faction must be alpha or beta");
    }
    if (typeof result.points !== "number" || !Number.isFinite(result.points) || result.points < 0) {
      throw new RangeError("points must be finite and non-negative");
    }
    const nextTotal = totals[result.faction] + result.points;
    if (!Number.isFinite(nextTotal)) throw new RangeError("faction score would overflow");
    totals[result.faction] = nextTotal;
  }
  const winner = totals.alpha === totals.beta ? null : (totals.alpha > totals.beta ? "alpha" : "beta");
  return { totals, winner, draw: winner === null };
}
