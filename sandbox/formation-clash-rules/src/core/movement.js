export const MOVE_COSTS = Object.freeze({ disengage: 3, marchBonus: 1 });
function assertUnit(unit) {
  if (!unit || typeof unit !== "object" || Array.isArray(unit)) throw new TypeError("unit must be an object");
  if (typeof unit.type !== "string" || unit.type.length === 0) throw new TypeError("unit.type is required");
}
export function isMajorRoad(hex) {
  if (!hex || typeof hex !== "object" || Array.isArray(hex)) throw new TypeError("hex must be an object");
  return hex.terrain === "major-road";
}
export function marchBonus(unit, order, startHex) {
  assertUnit(unit);
  if (typeof order !== "string") throw new TypeError("order must be a string");
  return order === "maneuver" && isMajorRoad(startHex) && unit.formation === "march-column" ? MOVE_COSTS.marchBonus : 0;
}
export function canMoveAdjacent(unit, destinationAdjacentToEnemy) {
  assertUnit(unit);
  if (typeof destinationAdjacentToEnemy !== "boolean") throw new TypeError("adjacency flag must be boolean");
  return unit.type !== "artillery" || !destinationAdjacentToEnemy;
}
export function disengageCost(unit, disengaging) {
  assertUnit(unit);
  if (typeof disengaging !== "boolean") throw new TypeError("disengaging must be boolean");
  return unit.type === "artillery" && disengaging ? MOVE_COSTS.disengage : 0;
}
export function enterSkirmish(unit) {
  assertUnit(unit);
  if (unit.state === "broken") return false;
  unit.order = "skirmish";
  unit.skirmish = true;
  return true;
}
