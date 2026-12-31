export const UNIT_TYPES = Object.freeze({
  infantry: Object.freeze({ id: "infantry", attack: 10, defense: 12, speed: 1, cost: Object.freeze({ food: 80, iron: 20, gold: 5 }) }),
  cavalry: Object.freeze({ id: "cavalry", attack: 14, defense: 8, speed: 3, cost: Object.freeze({ food: 120, iron: 30, gold: 10 }) }),
  artillery: Object.freeze({ id: "artillery", attack: 20, defense: 6, speed: 1, cost: Object.freeze({ food: 60, iron: 60, gold: 20 }) }),
});
function assertArmy(army) {
  if (!army || typeof army !== "object" || !army.units || typeof army.units !== "object") throw new TypeError("army must contain units");
  for (const [type, count] of Object.entries(army.units)) {
    if (!Object.hasOwn(UNIT_TYPES, type)) throw new RangeError(`unknown unit type: ${type}`);
    if (!Number.isSafeInteger(count) || count < 0) throw new RangeError(`invalid count for ${type}`);
  }
}
export function createArmy(ownerId, faction) {
  if (typeof ownerId !== "string" || !ownerId.trim() || typeof faction !== "string" || !faction.trim()) throw new TypeError("ownerId and faction are required");
  return { ownerId, faction, units: { infantry: 0, cavalry: 0, artillery: 0 } };
}
export function trainUnit(base, army, type, count = 1, spendFn) {
  if (!Object.hasOwn(UNIT_TYPES, type) || !Number.isSafeInteger(count) || count < 1 || typeof spendFn !== "function") return false;
  assertArmy(army);
  const current = army.units[type] ?? 0;
  if (current + count > Number.MAX_SAFE_INTEGER) return false;
  const cost = Object.fromEntries(Object.entries(UNIT_TYPES[type].cost).map(([r, n]) => [r, n * count]));
  if (Object.values(cost).some(n => !Number.isSafeInteger(n))) return false;
  if (!base || typeof base !== "object" || !base.resources || typeof base.resources !== "object") throw new TypeError("base must contain resources");
  const draft = { ...base, resources: { ...base.resources } };
  let paid = false;
  try { paid = spendFn(draft, cost) === true; } catch { return false; }
  if (!paid) return false;
  for (const [r, before] of Object.entries(base.resources)) {
    const after = draft.resources[r];
    if (typeof before !== "number" || !Number.isFinite(before) || before < 0 || typeof after !== "number" || !Number.isFinite(after) || after < 0 || after > before) return false;
  }
  for (const [r, amount] of Object.entries(cost)) if ((base.resources[r] ?? 0) - (draft.resources[r] ?? 0) < amount) return false;
  base.resources = draft.resources;
  army.units[type] = current + count;
  return true;
}
export function armyPower(army) {
  assertArmy(army);
  let attack = 0, defense = 0;
  for (const [type, count] of Object.entries(army.units)) {
    attack += UNIT_TYPES[type].attack * count;
    defense += UNIT_TYPES[type].defense * count;
  }
  return { attack, defense };
}
