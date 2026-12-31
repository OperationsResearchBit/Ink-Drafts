/* System: scenarios. Partial scenario registry and sandbox force assembly. */

// The supplied list contains four records, not the stated eight plus add-on.
// Do not invent the missing campaign scenarios.
export const SCENARIOS = Object.freeze({
  sunkenRoad: Object.freeze({
    name: 'The Sunken Road',
    boards: 'single-board back',
    type: 'historical',
  }),
  finalAssault: Object.freeze({
    name: 'The Final Assault',
    type: 'historical',
  }),
  sandbox: Object.freeze({
    name: 'To Hell with History!',
    type: 'sandbox',
  }),
  tournament: Object.freeze({
    name: 'Tournament',
    type: 'tournament',
  }),
});

export const DEFAULT_TOURNAMENT_RULES = Object.freeze({
  earlyEntryTurn: 1,
  normalEntryThroughTurn: 3,
  earlyMultiplier: 1.25,
  normalMultiplier: 1.0,
  lateMultiplier: 0.8,
});

export function divisionPurchaseCost(
  division,
  entryTurn,
  rules = DEFAULT_TOURNAMENT_RULES,
) {
  if (!division || typeof division !== 'object') {
    throw new TypeError('division must be an object');
  }
  if (!Number.isFinite(division.strength) || division.strength < 0) {
    throw new TypeError('division.strength must be a non-negative number');
  }
  if (!Number.isFinite(division.cohesion) || division.cohesion < 0) {
    throw new TypeError('division.cohesion must be a non-negative number');
  }
  if (!Number.isInteger(entryTurn) || entryTurn < 1) {
    throw new TypeError('entryTurn must be a positive integer');
  }
  if (!rules || !Number.isInteger(rules.earlyEntryTurn)
      || !Number.isInteger(rules.normalEntryThroughTurn)
      || !Number.isFinite(rules.earlyMultiplier)
      || !Number.isFinite(rules.normalMultiplier)
      || !Number.isFinite(rules.lateMultiplier)
      || rules.earlyMultiplier < 0
      || rules.normalMultiplier < 0
      || rules.lateMultiplier < 0) {
    throw new TypeError('invalid tournament timing rules');
  }

  const timingMultiplier = entryTurn <= rules.earlyEntryTurn
    ? rules.earlyMultiplier
    : entryTurn <= rules.normalEntryThroughTurn
      ? rules.normalMultiplier
      : rules.lateMultiplier;

  return Math.round(division.strength * division.cohesion * timingMultiplier);
}

export function buildSandboxForces(allDivisions) {
  if (!Array.isArray(allDivisions)) {
    throw new TypeError('allDivisions must be an array');
  }
  for (const division of allDivisions) {
    if (!division || !['union', 'csa'].includes(division.side)) {
      throw new TypeError('every sandbox division must have side "union" or "csa"');
    }
  }
  return {
    union: allDivisions.filter(division => division.side === 'union'),
    csa: allDivisions.filter(division => division.side === 'csa'),
  };
}
