export const RESOURCE_TYPES = Object.freeze(["food", "wood", "iron", "gold"]);
export const BASE_RATES = Object.freeze({ food: 1.0, wood: 1.2, iron: 0.6, gold: 0.3 });
function assertBase(base) {
  if (!base || typeof base !== "object" || !base.resources || !base.capacity) throw new TypeError("base must contain resources and capacity");
  if (typeof base.level !== "number" || !Number.isFinite(base.level) || base.level < 1) throw new RangeError("base.level must be at least 1");
  for (const r of RESOURCE_TYPES) {
    const v = base.resources[r], cap = base.capacity[r];
    if (typeof v !== "number" || !Number.isFinite(v) || v < 0 || typeof cap !== "number" || !Number.isFinite(cap) || cap < 0 || v > cap) throw new RangeError(`invalid resource/capacity: ${r}`);
  }
}
function costEntries(cost) {
  if (!cost || typeof cost !== "object" || Array.isArray(cost)) throw new TypeError("cost must be an object");
  const entries = Object.entries(cost);
  for (const [r, n] of entries) {
    if (!RESOURCE_TYPES.includes(r)) throw new RangeError(`unknown resource: ${r}`);
    if (typeof n !== "number" || !Number.isFinite(n) || n < 0) throw new RangeError(`invalid cost for ${r}`);
  }
  return entries;
}
export function createBase(ownerId, faction) {
  if (typeof ownerId !== "string" || !ownerId.trim() || typeof faction !== "string" || !faction.trim()) throw new TypeError("ownerId and faction are required");
  return { ownerId, faction, level: 1, resources: { food: 500, wood: 500, iron: 200, gold: 50 }, capacity: { food: 2000, wood: 2000, iron: 1000, gold: 500 }, buildings: {} };
}
export function tickBase(base, seconds) {
  assertBase(base);
  if (typeof seconds !== "number" || !Number.isFinite(seconds) || seconds < 0) throw new RangeError("seconds must be finite and non-negative");
  for (const r of RESOURCE_TYPES) base.resources[r] = Math.min(base.capacity[r], base.resources[r] + BASE_RATES[r] * base.level * seconds);
  return base;
}
export function canAfford(base, cost) {
  assertBase(base);
  return costEntries(cost).every(([r, n]) => base.resources[r] >= n);
}
export function spend(base, cost) {
  const entries = costEntries(cost);
  if (!canAfford(base, cost)) return false;
  for (const [r, n] of entries) base.resources[r] -= n;
  return true;
}
