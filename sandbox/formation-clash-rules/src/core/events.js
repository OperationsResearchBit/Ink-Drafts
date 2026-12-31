export const SERVER_EVENTS = Object.freeze({
  factionWar: Object.freeze({ id: "faction-war", type: "faction-war", durationHours: 48 }),
  allianceDuel: Object.freeze({ id: "alliance-duel", type: "alliance-vs-alliance", durationHours: 24 }),
});
export const DEFAULT_EVENTS = Object.freeze({
  extraActivation: Object.freeze({ id: "extra-activation", type: "default", effect: state => { state.extraActivation = true; } }),
  fogOfWar: Object.freeze({ id: "fog-of-war", type: "strategic-option", effect: state => { state.fogOfWar = true; } }),
});
export function drawEvent(deck, state) {
  if (!Array.isArray(deck)) throw new TypeError("deck must be an array");
  if (!state || typeof state !== "object" || Array.isArray(state)) throw new TypeError("state must be an object");
  const card = deck.length ? deck.shift() : DEFAULT_EVENTS.extraActivation;
  if (!card || typeof card !== "object" || (card.effect !== undefined && typeof card.effect !== "function")) throw new TypeError("invalid event card");
  if (typeof card.effect === "function") card.effect(state);
  return card;
}
export function scoreFactionWar(results) {
  if (!Array.isArray(results)) throw new TypeError("results must be an array");
  const totals = { alpha: 0, beta: 0 };
  for (const r of results) {
    if (!r || typeof r !== "object" || !Object.hasOwn(totals, r.faction)) throw new RangeError("result faction must be alpha or beta");
    if (typeof r.points !== "number" || !Number.isFinite(r.points) || r.points < 0) throw new RangeError("points must be finite and non-negative");
    totals[r.faction] += r.points;
  }
  const winner = totals.alpha === totals.beta ? null : (totals.alpha > totals.beta ? "alpha" : "beta");
  return { totals, winner, draw: winner === null };
}
