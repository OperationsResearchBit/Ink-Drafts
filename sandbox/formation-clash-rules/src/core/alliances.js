const FACTIONS = new Set(["alpha", "beta"]);

function assertCanonicalId(value, label) {
  if (typeof value !== "string" || !value.trim() || value !== value.trim()) {
    throw new TypeError(`${label} must be a non-empty, trimmed string`);
  }
}

export class AllianceRegistry {
  constructor() {
    this.alliances = new Map();
    this.membership = new Map();
  }

  create(id, name, faction) {
    assertCanonicalId(id, "alliance id");
    assertCanonicalId(name, "alliance name");
    if (!FACTIONS.has(faction)) throw new RangeError("faction must be alpha or beta");
    if (this.alliances.has(id)) throw new RangeError(`duplicate alliance: ${id}`);
    const alliance = { id, name, faction, members: new Set(), score: 0 };
    this.alliances.set(id, alliance);
    return alliance;
  }

  join(allianceId, playerId) {
    const alliance = this.alliances.get(allianceId);
    if (!alliance || typeof playerId !== "string" || !playerId.trim() || playerId !== playerId.trim()) {
      return false;
    }
    const existingAlliance = this.membership.get(playerId);
    if (existingAlliance && existingAlliance !== allianceId) return false;
    alliance.members.add(playerId);
    this.membership.set(playerId, allianceId);
    return true;
  }

  pairDuels() {
    const sides = { alpha: [], beta: [] };
    for (const alliance of this.alliances.values()) sides[alliance.faction].push(alliance);
    return Array.from(
      { length: Math.min(sides.alpha.length, sides.beta.length) },
      (_, index) => ({ alpha: sides.alpha[index], beta: sides.beta[index] }),
    );
  }

  awardScore(allianceId, points) {
    const alliance = this.alliances.get(allianceId);
    if (!alliance) return false;
    if (typeof points !== "number" || !Number.isFinite(points) || points < 0) {
      throw new RangeError("points must be finite and non-negative");
    }
    const nextScore = alliance.score + points;
    if (!Number.isFinite(nextScore)) throw new RangeError("alliance score would overflow");
    alliance.score = nextScore;
    return true;
  }
}
