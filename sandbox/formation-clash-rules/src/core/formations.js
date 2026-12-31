export const HIT_THRESHOLDS = Object.freeze({ worn: 3, broken: 6 });
export const STATUS_SHIFTS = Object.freeze({ shaken: -1, disrupted: -2 });

function assertFormation(formation) {
  if (!formation || typeof formation !== "object" || Array.isArray(formation)) throw new TypeError("formation must be an object");
  if (!Number.isSafeInteger(formation.hits) || formation.hits < 0) throw new RangeError("formation.hits must be a non-negative safe integer");
  if (typeof formation.sp !== "number" || !Number.isFinite(formation.sp) || formation.sp < 0) throw new RangeError("formation.sp must be finite and non-negative");
  for (const key of ["shaken", "disrupted"]) if (formation[key] !== undefined && typeof formation[key] !== "boolean") throw new TypeError(`formation.${key} must be boolean`);
}

export function stateFromHits(hits) {
  if (!Number.isSafeInteger(hits) || hits < 0) throw new RangeError("hits must be a non-negative safe integer");
  if (hits >= HIT_THRESHOLDS.broken) return "broken";
  if (hits >= HIT_THRESHOLDS.worn) return "worn";
  return "fresh";
}

export function applyHit(formation) {
  assertFormation(formation);
  if (formation.hits === Number.MAX_SAFE_INTEGER) throw new RangeError("formation.hits cannot be incremented safely");
  const before = stateFromHits(formation.hits);
  const hits = formation.hits + 1;
  const after = stateFromHits(hits);
  const sp = before === "fresh" && after === "worn" ? Math.max(0, formation.sp - 1) : formation.sp;
  formation.hits = hits;
  formation.sp = sp;
  formation.state = after;
  return { before, after, hits, sp };
}

export function statusShift(formation) {
  assertFormation(formation);
  return (formation.shaken ? STATUS_SHIFTS.shaken : 0) + (formation.disrupted ? STATUS_SHIFTS.disrupted : 0);
}
