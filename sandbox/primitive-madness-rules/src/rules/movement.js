/* System: movement. Provisional movement-cost rules and order transitions. */

// Values below were supplied without a printed-rulebook citation; keep them
// injectable and verify them before any production integration.
export const DEFAULT_MOVE_RULES = Object.freeze({
  artilleryDisengage: 3,
  marchColumnBonus: 1,
});

export function isMajorRoad(hex) {
  return Boolean(hex && hex.terrain === 'major-road');
}

export function marchColumnBonus(
  unit,
  order,
  startHex,
  rules = DEFAULT_MOVE_RULES,
) {
  if (!unit || typeof unit !== 'object') throw new TypeError('unit must be an object');
  if (!rules || !Number.isFinite(rules.marchColumnBonus) || rules.marchColumnBonus < 0) {
    throw new TypeError('rules.marchColumnBonus must be a non-negative number');
  }
  const allowed = order === 'maneuver'
    && isMajorRoad(startHex)
    && unit.formation === 'march-column';
  return allowed ? rules.marchColumnBonus : 0;
}

export function canArtilleryMoveAdjacent(unit, destinationAdjacentToEnemy) {
  if (!unit || typeof unit !== 'object' || typeof unit.type !== 'string') {
    throw new TypeError('unit.type must be a string');
  }
  if (typeof destinationAdjacentToEnemy !== 'boolean') {
    throw new TypeError('destinationAdjacentToEnemy must be a boolean');
  }
  return unit.type !== 'artillery' || !destinationAdjacentToEnemy;
}

export function disengageCost(
  unit,
  disengaging,
  rules = DEFAULT_MOVE_RULES,
) {
  if (!unit || typeof unit !== 'object' || typeof unit.type !== 'string') {
    throw new TypeError('unit.type must be a string');
  }
  if (typeof disengaging !== 'boolean') {
    throw new TypeError('disengaging must be a boolean');
  }
  if (!rules || !Number.isFinite(rules.artilleryDisengage) || rules.artilleryDisengage < 0) {
    throw new TypeError('rules.artilleryDisengage must be a non-negative number');
  }
  return unit.type === 'artillery' && disengaging
    ? rules.artilleryDisengage
    : 0;
}

// Skirmish Order can be entered during play, but a broken unit cannot enter it.
export function enterSkirmishOrder(unit) {
  if (!unit || typeof unit !== 'object') throw new TypeError('unit must be an object');
  if (unit.state === 'broken') return false;
  unit.order = 'skirmish';
  unit.skirmish = true;
  return true;
}
