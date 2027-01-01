import { armyPower } from "./units.js";

function assertParticipant(army, label) {
  if (!army || typeof army !== "object" || Array.isArray(army)) {
    throw new TypeError(`${label} must be an army object`);
  }
  if (typeof army.ownerId !== "string" || !army.ownerId.trim() || army.ownerId !== army.ownerId.trim()) {
    throw new TypeError(`${label}.ownerId must be a non-empty, trimmed string`);
  }
  if (typeof army.faction !== "string" || !army.faction.trim() || army.faction !== army.faction.trim()) {
    throw new TypeError(`${label}.faction must be a non-empty, trimmed string`);
  }
  armyPower(army);
}

export function resolveClash(attacker, defender, seedRoll = 0.5) {
  if (typeof seedRoll !== "number" || !Number.isFinite(seedRoll) || seedRoll < 0 || seedRoll > 1) {
    throw new RangeError("seedRoll must be in [0, 1]");
  }
  if (!attacker || !defender || attacker === defender) {
    throw new TypeError("attacker and defender must be distinct armies");
  }
  assertParticipant(attacker, "attacker");
  assertParticipant(defender, "defender");
  if (attacker.ownerId === defender.ownerId) {
    throw new RangeError("attacker and defender must have distinct owners");
  }
  if (attacker.units === defender.units) {
    throw new RangeError("attacker and defender must not share unit state");
  }

  const attackerPower = armyPower(attacker);
  const defenderPower = armyPower(defender);
  const attackerScore = attackerPower.attack * (0.75 + seedRoll * 0.5);
  const defenderScore = defenderPower.defense * (0.75 + (1 - seedRoll) * 0.5);
  const winner = attackerScore === defenderScore
    ? null
    : (attackerScore > defenderScore ? attacker.ownerId : defender.ownerId);
  const spread = Math.max(attackerScore, defenderScore) === 0
    ? 0
    : Math.min(1, Math.abs(attackerScore - defenderScore) / Math.max(attackerScore, defenderScore));

  if (winner !== null) {
    applyAttrition(attacker, attacker.ownerId === winner ? spread * 0.3 : spread * 0.6);
    applyAttrition(defender, defender.ownerId === winner ? spread * 0.3 : spread * 0.6);
  }
  return { winner, draw: winner === null, aScore: attackerScore, dScore: defenderScore, spread };
}

function applyAttrition(army, ratio) {
  for (const type of Object.keys(army.units)) {
    army.units[type] = Math.max(0, Math.round(army.units[type] * (1 - ratio)));
  }
}

export function seededRoll(seed) {
  if (!Number.isSafeInteger(seed)) throw new RangeError("seed must be a safe integer");
  let value = (seed >>> 0) + 0x6D2B79F5;
  value = Math.imul(value ^ (value >>> 15), value | 1);
  value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
  return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
}
