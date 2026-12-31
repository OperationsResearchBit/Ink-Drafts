const FACTIONS = new Set(["alpha", "beta"]);
export class AllianceRegistry {
  constructor() { this.alliances = new Map(); this.membership = new Map(); }
  create(id, name, faction) {
    if (typeof id !== "string" || !id.trim() || typeof name !== "string" || !name.trim()) throw new TypeError("alliance id and name are required");
    if (!FACTIONS.has(faction)) throw new RangeError("faction must be alpha or beta");
    if (this.alliances.has(id)) throw new RangeError(`duplicate alliance: ${id}`);
    const a = { id, name, faction, members: new Set(), score: 0 };
    this.alliances.set(id, a);
    return a;
  }
  join(allianceId, playerId) {
    const a = this.alliances.get(allianceId);
    if (!a || typeof playerId !== "string" || !playerId.trim()) return false;
    const old = this.membership.get(playerId);
    if (old && old !== allianceId) return false;
    a.members.add(playerId); this.membership.set(playerId, allianceId); return true;
  }
  pairDuels() {
    const sides = { alpha: [], beta: [] };
    for (const a of this.alliances.values()) sides[a.faction].push(a);
    return Array.from({ length: Math.min(sides.alpha.length, sides.beta.length) }, (_, i) => ({ alpha: sides.alpha[i], beta: sides.beta[i] }));
  }
  awardScore(allianceId, points) {
    const a = this.alliances.get(allianceId);
    if (!a) return false;
    if (typeof points !== "number" || !Number.isFinite(points) || points < 0) throw new RangeError("points must be finite and non-negative");
    a.score += points; return true;
  }
}
