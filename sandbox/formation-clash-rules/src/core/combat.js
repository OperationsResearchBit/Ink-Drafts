import { stateFromHits, statusShift } from "./formations.js";
export const MAX_COLUMN = 14;
export const WEAPONS = Object.freeze({
  rifled: Object.freeze({ range: 3, assaultBonus: 0 }),
  smoothbore: Object.freeze({ range: 1, assaultBonus: 1 }),
});
function weaponDef(weapon) {
  if (!Object.hasOwn(WEAPONS, weapon)) throw new RangeError(`unknown weapon: ${weapon}`);
  return WEAPONS[weapon];
}
export function canFire(weapon, distance) {
  const def = weaponDef(weapon);
  if (typeof distance !== "number" || !Number.isFinite(distance) || distance < 0) throw new RangeError("distance must be finite and non-negative");
  return distance <= def.range;
}
export function shiftColumn(column, shifts) {
  if (!Number.isInteger(column) || column < 1 || column > MAX_COLUMN) throw new RangeError("column must be an integer from 1 to 14");
  if (!Number.isInteger(shifts)) throw new RangeError("shifts must be an integer");
  return Math.max(1, Math.min(MAX_COLUMN, column + shifts));
}
export function resolveCombat({ crt, column, die, formation, assault = false, weapon = "rifled" }) {
  const def = weaponDef(weapon);
  if (!Array.isArray(crt) || crt.length === 0) throw new TypeError("crt must be a non-empty array");
  if (!Number.isInteger(die) || die < 1 || die > crt.length) throw new RangeError("die must select a CRT row");
  if (typeof assault !== "boolean") throw new TypeError("assault must be boolean");
  let col = shiftColumn(column, statusShift(formation));
  if (assault) col = shiftColumn(col, def.assaultBonus);
  const state = stateFromHits(formation.hits);
  if (state === "worn") col = shiftColumn(col, -1);
  if (state === "broken") return { hits: 0, broken: true, column: col, state };
  const row = crt[die - 1];
  if (!Array.isArray(row) || row.length < MAX_COLUMN) throw new TypeError(`CRT row ${die} must contain at least ${MAX_COLUMN} columns`);
  const hits = row[col - 1];
  if (typeof hits !== "number" || !Number.isFinite(hits) || hits < 0) throw new TypeError("CRT results must be finite and non-negative");
  return { hits, broken: false, column: col, state };
}
