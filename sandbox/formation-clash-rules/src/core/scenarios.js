export const SCENARIOS = Object.freeze({
  historical: Object.freeze({ id: "historical", type: "historical" }),
  compact: Object.freeze({ id: "compact", type: "historical", boards: "single" }),
  sandbox: Object.freeze({ id: "sandbox", type: "sandbox" }),
  tournament: Object.freeze({ id: "tournament", type: "tournament" }),
});
export function purchaseCost(division, entryTurn) {
  if (!division || typeof division !== "object") throw new TypeError("division must be an object");
  for (const key of ["strength", "cohesion"]) if (typeof division[key] !== "number" || !Number.isFinite(division[key]) || division[key] < 0) throw new RangeError(`division.${key} must be non-negative`);
  if (!Number.isSafeInteger(entryTurn) || entryTurn < 1) throw new RangeError("entryTurn must be a positive safe integer");
  const factor = entryTurn <= 1 ? 1.25 : entryTurn <= 3 ? 1 : 0.8;
  return Math.round(division.strength * division.cohesion * factor);
}
export function buildSandboxForces(allDivisions) {
  if (!Array.isArray(allDivisions)) throw new TypeError("allDivisions must be an array");
  const forces = { alpha: [], beta: [] };
  for (const d of allDivisions) {
    if (!d || typeof d !== "object" || !["alpha", "beta"].includes(d.side)) throw new RangeError("division side must be alpha or beta");
    forces[d.side].push(d);
  }
  return forces;
}
