/* System: formations. Formation hit state, strength loss, and status markers. */

export const HIT_THRESHOLDS = Object.freeze({
  battleworn: 3,
  broken: 6,
});

export const STATUS_COLUMN_SHIFTS = Object.freeze({
  shaken: -1,
  disrupted: -2,
});

function requireNonNegativeInteger(value, name) {
  if (!Number.isInteger(value) || value < 0) {
    throw new TypeError(name + ' must be a non-negative integer');
  }
}

export function formationStateFromHits(hits) {
  requireNonNegativeInteger(hits, 'hits');
  if (hits >= HIT_THRESHOLDS.broken) return 'broken';
  if (hits >= HIT_THRESHOLDS.battleworn) return 'battleworn';
  return 'fresh';
}

function validateFormation(formation) {
  if (!formation || typeof formation !== 'object' || Array.isArray(formation)) {
    throw new TypeError('formation must be an object');
  }
  requireNonNegativeInteger(formation.hits, 'formation.hits');
  if (!Number.isFinite(formation.sp) || formation.sp < 0) {
    throw new TypeError('formation.sp must be a non-negative number');
  }
}

export function applyHitToFormation(formation) {
  validateFormation(formation);
  const before = formationStateFromHits(formation.hits);
  formation.hits += 1;
  const after = formationStateFromHits(formation.hits);

  // SP falls only once, on Fresh -> Battleworn. Becoming Broken does not
  // inflict a second SP loss.
  if (before === 'fresh' && after === 'battleworn') {
    formation.sp = Math.max(0, formation.sp - 1);
  }

  formation.state = after;
  return { before, after, hits: formation.hits, sp: formation.sp };
}

export function statusShift(formation, shifts = STATUS_COLUMN_SHIFTS) {
  if (!formation || typeof formation !== 'object' || Array.isArray(formation)) {
    throw new TypeError('formation must be an object');
  }
  if (formation.shaken !== undefined && typeof formation.shaken !== 'boolean') {
    throw new TypeError('formation.shaken must be a boolean when provided');
  }
  if (formation.disrupted !== undefined && typeof formation.disrupted !== 'boolean') {
    throw new TypeError('formation.disrupted must be a boolean when provided');
  }
  if (!shifts || !Number.isInteger(shifts.shaken) || !Number.isInteger(shifts.disrupted)) {
    throw new TypeError('status shifts must define integer shaken and disrupted values');
  }
  return (formation.shaken ? shifts.shaken : 0)
    + (formation.disrupted ? shifts.disrupted : 0);
}
