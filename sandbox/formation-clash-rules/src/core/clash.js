import { armyPower } from "./units.js";
export function resolveClash(attacker, defender, seedRoll = 0.5) {
  if (typeof seedRoll !== "number" || !Number.isFinite(seedRoll) || seedRoll < 0 || seedRoll > 1) throw new RangeError("seedRoll must be in [0, 1]");
  if (!attacker || !defender || attacker === defender) throw new TypeError("attacker and defender must be distinct armies");
  const a = armyPower(attacker), d = armyPower(defender);
  const aScore = a.attack * (0.75 + seedRoll * 0.5);
  const dScore = d.defense * (0.75 + (1 - seedRoll) * 0.5);
  const winner = aScore === dScore ? null : (aScore > dScore ? attacker.ownerId : defender.ownerId);
  const spread = Math.max(aScore, dScore) === 0 ? 0 : Math.min(1, Math.abs(aScore - dScore) / Math.max(aScore, dScore));
  if (winner !== null) {
    applyAttrition(attacker, attacker.ownerId === winner ? spread * 0.3 : spread * 0.6);
    applyAttrition(defender, defender.ownerId === winner ? spread * 0.3 : spread * 0.6);
  }
  return { winner, draw: winner === null, aScore, dScore, spread };
}
function applyAttrition(army, ratio) {
  for (const type of Object.keys(army.units)) army.units[type] = Math.max(0, Math.round(army.units[type] * (1 - ratio)));
}
export function seededRoll(seed) {
  if (!Number.isSafeInteger(seed)) throw new RangeError("seed must be a safe integer");
  let t = (seed >>> 0) + 0x6D2B79F5;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
