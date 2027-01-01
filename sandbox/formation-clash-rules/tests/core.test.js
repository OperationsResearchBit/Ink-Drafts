import test from "node:test";
import assert from "node:assert/strict";
import { HIT_THRESHOLDS, stateFromHits, applyHit } from "../src/core/formations.js";
import { canFire, shiftColumn, resolveCombat } from "../src/core/combat.js";
import { marchBonus, canMoveAdjacent, disengageCost, enterSkirmish } from "../src/core/movement.js";
import { createArmy, trainUnit, armyPower } from "../src/core/units.js";
import { createBase, tickBase, canAfford, spend } from "../src/core/resources.js";
import { resolveClash, seededRoll } from "../src/core/clash.js";
import { AllianceRegistry } from "../src/core/alliances.js";
import { drawEvent, scoreFactionWar } from "../src/core/events.js";
import { purchaseCost, buildSandboxForces } from "../src/core/scenarios.js";
import { serialize, deserialize, migrate, save, load } from "../src/core/save.js";

test("formation hit thresholds and one-time fresh-to-worn SP loss", () => {
  assert.deepEqual(HIT_THRESHOLDS, { worn: 3, broken: 6 });
  assert.equal(stateFromHits(0), "fresh");
  assert.equal(stateFromHits(3), "worn");
  assert.equal(stateFromHits(6), "broken");
  const formation = { hits: 2, sp: 3 };
  assert.deepEqual(applyHit(formation), { before: "fresh", after: "worn", hits: 3, sp: 2 });
  applyHit(formation);
  assert.equal(formation.sp, 2);
  assert.throws(() => stateFromHits(-1), RangeError);
  assert.throws(() => applyHit({ hits: 0, sp: -1 }), RangeError);
});

test("combat range, bounded columns, CRT rows, and broken formations", () => {
  assert.equal(canFire("rifled", 3), true);
  assert.equal(canFire("smoothbore", 2), false);
  assert.throws(() => canFire("laser", 1), RangeError);
  assert.equal(shiftColumn(1, -10), 1);
  assert.equal(shiftColumn(14, 10), 14);
  const crt = [Array.from({ length: 14 }, (_, i) => i), Array(14).fill(2)];
  const formation = { hits: 0, sp: 2, shaken: true };
  assert.deepEqual(resolveCombat({ crt, column: 4, die: 1, formation }), {
    hits: 2, broken: false, column: 3, state: "fresh",
  });
  assert.equal(resolveCombat({ crt, column: 4, die: 1, formation: { hits: 6, sp: 0 } }).broken, true);
  assert.throws(() => resolveCombat({ crt, column: 4, die: 3, formation }), RangeError);
});

test("movement helpers enforce artillery adjacency and broken skirmish state", () => {
  assert.equal(marchBonus({ type: "infantry", formation: "march-column" }, "maneuver", { terrain: "major-road" }), 1);
  assert.equal(marchBonus({ type: "infantry", formation: "line" }, "maneuver", { terrain: "major-road" }), 0);
  assert.equal(canMoveAdjacent({ type: "artillery" }, true), false);
  assert.equal(canMoveAdjacent({ type: "cavalry" }, true), true);
  assert.equal(disengageCost({ type: "artillery" }, true), 3);
  const unit = { type: "infantry", state: "broken" };
  assert.equal(enterSkirmish(unit), false);
  assert.equal(unit.order, undefined);
});

test("resource ticks cap at capacity and spending rejects invalid costs", () => {
  const base = createBase("p1", "alpha");
  tickBase(base, 1);
  assert.equal(base.resources.food, 501);
  base.resources.food = base.capacity.food;
  tickBase(base, 100);
  assert.equal(base.resources.food, base.capacity.food);
  assert.equal(canAfford(base, { food: 10 }), true);
  assert.equal(spend(base, { food: 10 }), true);
  assert.equal(base.resources.food, 1990);
  assert.equal(spend(base, { food: 999999 }), false);
  assert.throws(() => spend(base, { food: -1 }), RangeError);
  assert.throws(() => tickBase(base, -1), RangeError);
});

test("training is atomic and army power validates unit counts", () => {
  const base = createBase("p1", "alpha");
  const army = createArmy("p1", "alpha");
  const before = { ...base.resources };
  assert.equal(trainUnit(base, army, "infantry", 1, spend), true);
  assert.equal(army.units.infantry, 1);
  assert.equal(base.resources.food, before.food - 80);
  const afterSuccess = { ...base.resources };
  assert.equal(trainUnit(base, army, "cavalry", 1, () => false), false);
  assert.deepEqual(base.resources, afterSuccess);
  assert.equal(trainUnit(base, army, "infantry", 0.5, spend), false);
  assert.deepEqual(armyPower(army), { attack: 10, defense: 12 });
  assert.throws(() => armyPower({ units: { infantry: -2 } }), RangeError);
  assert.equal(trainUnit(base, army, "unknown", 1, spend), false);
});

test("clash draws do not cause attrition and seeded rolls are repeatable", () => {
  const emptyA = createArmy("a", "alpha");
  const emptyB = createArmy("b", "beta");
  const draw = resolveClash(emptyA, emptyB, 0.5);
  assert.equal(draw.winner, null);
  assert.equal(draw.draw, true);
  assert.deepEqual(emptyA.units, { infantry: 0, cavalry: 0, artillery: 0 });
  assert.equal(seededRoll(42), seededRoll(42));
  assert.ok(seededRoll(42) >= 0 && seededRoll(42) < 1);
  const attacker = createArmy("a", "alpha");
  const defender = createArmy("b", "beta");
  attacker.units.infantry = 4;
  const result = resolveClash(attacker, defender, 0.5);
  assert.equal(result.winner, "a");
  assert.ok(attacker.units.infantry <= 4);

  const duplicateOwner = createArmy("a", "beta");
  assert.throws(() => resolveClash(attacker, duplicateOwner, 0.5), RangeError);
  const sharedState = createArmy("c", "beta");
  const alias = { ...sharedState, ownerId: "d" };
  assert.throws(() => resolveClash(sharedState, alias, 0.5), RangeError);
  assert.throws(() => resolveClash({ ...attacker, ownerId: " " }, defender), TypeError);
  assert.throws(() => seededRoll(1.2), RangeError);
});

test("alliances validate uniqueness, canonical IDs, membership, and score overflow", () => {
  const registry = new AllianceRegistry();
  registry.create("a1", "Alpha One", "alpha");
  registry.create("b1", "Beta One", "beta");
  assert.throws(() => registry.create("a1", "Duplicate", "alpha"), RangeError);
  assert.throws(() => registry.create(" x ", "Bad ID", "alpha"), TypeError);
  assert.throws(() => registry.create("x", "Bad", "gamma"), RangeError);
  assert.equal(registry.join("a1", "player"), true);
  assert.equal(registry.join("b1", "player"), false);
  assert.equal(registry.join("a1", " player "), false);
  assert.equal(registry.pairDuels().length, 1);
  assert.equal(registry.awardScore("a1", 5), true);
  assert.throws(() => registry.awardScore("a1", -1), RangeError);

  const overflow = new AllianceRegistry();
  overflow.create("large", "Large Score", "alpha");
  assert.equal(overflow.awardScore("large", Number.MAX_VALUE), true);
  assert.throws(() => overflow.awardScore("large", Number.MAX_VALUE), RangeError);
  assert.equal(overflow.alliances.get("large").score, Number.MAX_VALUE);
});

test("event fallback applies its effect and failed events do not consume cards or mutate state", () => {
  const state = {};
  const deck = [];
  assert.equal(drawEvent(deck, state).id, "extra-activation");
  assert.equal(state.extraActivation, true);

  const protectedState = { nested: { value: 1 }, keep: true };
  const failingDeck = [{
    id: "failing-event",
    effect: draft => {
      draft.nested.value = 99;
      draft.added = true;
      throw new Error("event failed");
    },
  }];
  assert.throws(() => drawEvent(failingDeck, protectedState), /event failed/);
  assert.equal(failingDeck.length, 1);
  assert.deepEqual(protectedState, { nested: { value: 1 }, keep: true });

  const malformedDeck = [{ id: "malformed", effect: "not-a-function" }];
  assert.throws(() => drawEvent(malformedDeck, protectedState), TypeError);
  assert.equal(malformedDeck.length, 1);

  assert.deepEqual(scoreFactionWar([{ faction: "alpha", points: 2 }, { faction: "beta", points: 2 }]), {
    totals: { alpha: 2, beta: 2 }, winner: null, draw: true,
  });
  assert.throws(() => scoreFactionWar([{ faction: "gamma", points: 1 }]), RangeError);
  assert.throws(() => scoreFactionWar([{ faction: "alpha", points: -1 }]), RangeError);
  assert.throws(() => scoreFactionWar([
    { faction: "alpha", points: Number.MAX_VALUE },
    { faction: "alpha", points: Number.MAX_VALUE },
  ]), RangeError);
});

test("scenario costs and force grouping validate their inputs", () => {
  assert.equal(purchaseCost({ strength: 10, cohesion: 10 }, 1), 125);
  const forces = buildSandboxForces([{ side: "alpha", id: 1 }, { side: "beta", id: 2 }]);
  assert.equal(forces.alpha.length, 1);
  assert.equal(forces.beta.length, 1);
  assert.throws(() => buildSandboxForces([{ side: "gamma" }]), RangeError);
  assert.throws(() => purchaseCost({ strength: -1, cohesion: 2 }, 1), RangeError);
});

function validSaveState() {
  return {
    faction: "alpha",
    base: {
      ownerId: "p1",
      faction: "alpha",
      level: 1,
      resources: { food: 500, wood: 500, iron: 200, gold: 50 },
      capacity: { food: 2000, wood: 2000, iron: 1000, gold: 500 },
      buildings: {},
    },
    army: {
      ownerId: "p1",
      faction: "alpha",
      units: { infantry: 1, cavalry: 0, artillery: 0 },
    },
    allianceId: null,
    events: {},
  };
}

test("save schema validates nested state, migrations, serialization, and storage failures", () => {
  const state = validSaveState();
  const roundTrip = deserialize(serialize(state));
  assert.equal(roundTrip.version, 1);
  assert.equal(roundTrip.base.ownerId, "p1");
  assert.equal(roundTrip.army.units.infantry, 1);

  const legacy = validSaveState();
  delete legacy.allianceId;
  delete legacy.events;
  const migrated = migrate({ ...legacy, version: 0 });
  assert.equal(migrated.version, 1);
  assert.equal(migrated.allianceId, null);
  assert.deepEqual(migrated.events, {});

  assert.throws(() => migrate({ version: 0, faction: "alpha" }), TypeError);
  assert.throws(() => migrate({ ...validSaveState(), version: 99 }), RangeError);

  const malformedUnits = validSaveState();
  malformedUnits.army.units.infantry = -1;
  assert.throws(() => serialize(malformedUnits), RangeError);

  const mismatchedOwners = validSaveState();
  mismatchedOwners.army.ownerId = "another-player";
  assert.throws(() => serialize(mismatchedOwners), RangeError);

  const overCapacity = validSaveState();
  overCapacity.base.resources.food = 3000;
  assert.throws(() => serialize(overCapacity), RangeError);

  const malformedNestedSave = JSON.stringify({
    ...validSaveState(),
    version: 1,
    army: { ownerId: "p1", faction: "alpha", units: [] },
  });
  assert.throws(() => deserialize(malformedNestedSave), TypeError);
  assert.throws(() => deserialize("{"), SyntaxError);
});
