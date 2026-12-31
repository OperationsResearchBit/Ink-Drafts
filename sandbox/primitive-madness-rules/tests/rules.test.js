import test from 'node:test';
import assert from 'node:assert/strict';

import {
  HIT_THRESHOLDS,
  applyHitToFormation,
  formationStateFromHits,
  statusShift,
} from '../src/rules/formations.js';
import {
  canFire,
  resolveCombat,
  shiftColumn,
} from '../src/rules/combat.js';
import {
  canArtilleryMoveAdjacent,
  DEFAULT_MOVE_RULES,
  disengageCost,
  enterSkirmishOrder,
  isMajorRoad,
  marchColumnBonus,
} from '../src/rules/movement.js';
import {
  buildSandboxForces,
  divisionPurchaseCost,
  SCENARIOS,
} from '../src/rules/scenarios.js';
import { DEFAULT_EVENTS, drawEvent } from '../src/rules/events.js';
import * as rulesEntry from '../src/rules/index.js';

test('formation thresholds map hits to fresh, battleworn, and broken', () => {
  assert.deepEqual(HIT_THRESHOLDS, { battleworn: 3, broken: 6 });
  assert.equal(formationStateFromHits(0), 'fresh');
  assert.equal(formationStateFromHits(2), 'fresh');
  assert.equal(formationStateFromHits(3), 'battleworn');
  assert.equal(formationStateFromHits(5), 'battleworn');
  assert.equal(formationStateFromHits(6), 'broken');
  assert.throws(() => formationStateFromHits(-1), /non-negative integer/);
});

test('SP decreases exactly once when a formation first becomes battleworn', () => {
  const formation = { hits: 2, sp: 4 };
  const first = applyHitToFormation(formation);
  assert.deepEqual(first, { before: 'fresh', after: 'battleworn', hits: 3, sp: 3 });

  applyHitToFormation(formation);
  applyHitToFormation(formation);
  applyHitToFormation(formation);
  const broken = applyHitToFormation(formation);
  assert.equal(broken.after, 'broken');
  assert.equal(formation.sp, 3);

  const alreadyBroken = { hits: 6, sp: 2 };
  applyHitToFormation(alreadyBroken);
  assert.equal(alreadyBroken.sp, 2);
  assert.equal(alreadyBroken.state, 'broken');
});

test('status markers shift CRT columns without changing SP', () => {
  const formation = { shaken: true, disrupted: true, sp: 5 };
  assert.equal(statusShift(formation), -3);
  assert.equal(statusShift(formation, { shaken: -2, disrupted: -3 }), -5);
  assert.equal(formation.sp, 5);
  assert.equal(statusShift({}), 0);
  assert.throws(() => statusShift({}, { shaken: 0 }), /integer shaken and disrupted/);
  assert.throws(() => statusShift({ shaken: 1 }), /shaken must be a boolean/);
});

test('CRT resolution applies status, assault, and battleworn modifiers sequentially', () => {
  const crt = Array.from({ length: 6 }, (_, dieRow) =>
    Array.from({ length: 14 }, (_, column) => dieRow * 100 + column));

  const result = resolveCombat({
    crt,
    column: 5,
    die: 2,
    formation: { hits: 3, shaken: true },
    assault: true,
    weapon: 'smoothbore',
  });
  // shaken -1 + smoothbore assault +1 + battleworn -1 = -1
  assert.equal(result.column, 4);
  assert.equal(result.hits, 103);
  assert.equal(result.broken, false);
  assert.deepEqual(result.modifiers, { status: -1, assault: 1, condition: -1 });
});

test('broken formations resolve zero hits and remain marked broken', () => {
  const crt = Array.from({ length: 6 }, () => Array(14).fill(4));
  const result = resolveCombat({
    crt,
    column: 1,
    die: 6,
    formation: { hits: 6, disrupted: true },
  });
  assert.deepEqual(result, {
    hits: 0,
    broken: true,
    column: 1,
    modifiers: { status: -2, assault: 0, condition: 0 },
  });
});

test('CRT inputs and weapon profiles are validated', () => {
  const crt = Array.from({ length: 6 }, () => Array(14).fill(2));
  assert.equal(canFire('rifled', 3), true);
  assert.equal(canFire('rifled', 4), false);
  assert.equal(canFire('smoothbore', 1), true);
  assert.equal(canFire('smoothbore', 2), false);
  assert.throws(() => canFire('musket', 1), /unknown weapon/);
  assert.throws(() => shiftColumn(1, 0.5), /integer/);
  assert.equal(shiftColumn(1, -5), 1);
  assert.equal(shiftColumn(14, 5), 14);
  assert.throws(() => resolveCombat({ crt, column: 1, die: 0, formation: { hits: 0 } }), /die/);
  assert.throws(() => resolveCombat({ crt: [[1]], column: 1, die: 1, formation: { hits: 0 } }), /six die rows/);
  assert.throws(() => resolveCombat({ crt, column: 1, die: 1, formation: { hits: 0 }, weapon: 'unknown' }), /unknown weapon/);
});

test('road march bonus applies only to maneuvering march columns on a major road', () => {
  const unit = { formation: 'march-column' };
  const road = { terrain: 'major-road' };
  assert.equal(isMajorRoad(road), true);
  assert.equal(marchColumnBonus(unit, 'maneuver', road), 1);
  assert.equal(marchColumnBonus(unit, 'assault', road), 0);
  assert.equal(marchColumnBonus({ formation: 'line' }, 'maneuver', road), 0);
  assert.equal(marchColumnBonus(unit, 'maneuver', { terrain: 'minor-road' }), 0);
  assert.equal(marchColumnBonus(unit, 'maneuver', road, { marchColumnBonus: 2 }), 2);
});

test('artillery adjacency and disengagement rules are validated and applied', () => {
  assert.equal(canArtilleryMoveAdjacent({ type: 'artillery' }, false), true);
  assert.equal(canArtilleryMoveAdjacent({ type: 'artillery' }, true), false);
  assert.equal(canArtilleryMoveAdjacent({ type: 'infantry' }, true), true);
  assert.equal(disengageCost({ type: 'artillery' }, true), 3);
  assert.equal(disengageCost({ type: 'infantry' }, true), 0);
  assert.equal(disengageCost({ type: 'artillery' }, false), 0);
  assert.equal(disengageCost({ type: 'artillery' }, true, { ...DEFAULT_MOVE_RULES, artilleryDisengage: 4 }), 4);
});

test('broken units cannot enter Skirmish Order', () => {
  const broken = { state: 'broken', order: 'maneuver' };
  assert.equal(enterSkirmishOrder(broken), false);
  assert.equal(broken.order, 'maneuver');

  const fresh = { state: 'fresh' };
  assert.equal(enterSkirmishOrder(fresh), true);
  assert.equal(fresh.order, 'skirmish');
  assert.equal(fresh.skirmish, true);
});

test('scenario registry is explicitly partial and tournament costs validate inputs', () => {
  assert.equal(Object.keys(SCENARIOS).length, 4);
  assert.equal(SCENARIOS.sunkenRoad.name, 'The Sunken Road');
  assert.equal(divisionPurchaseCost({ strength: 100, cohesion: 1 }, 1), 125);
  assert.equal(divisionPurchaseCost({ strength: 100, cohesion: 1 }, 2), 100);
  assert.equal(divisionPurchaseCost({ strength: 100, cohesion: 1 }, 4), 80);
  assert.throws(() => divisionPurchaseCost({ strength: -1, cohesion: 1 }, 1), /strength/);
  assert.throws(() => divisionPurchaseCost({ strength: 1, cohesion: 1 }, 0), /entryTurn/);
});

test('sandbox force builder rejects unknown sides instead of silently dropping them', () => {
  const forces = buildSandboxForces([
    { side: 'union', id: 1 },
    { side: 'csa', id: 2 },
  ]);
  assert.equal(forces.union.length, 1);
  assert.equal(forces.csa.length, 1);
  assert.throws(() => buildSandboxForces([{ side: 'other' }]), /union.*csa/);
});

test('drawing an event from an empty deck applies the default event effect', () => {
  const state = {};
  const card = drawEvent([], state);
  assert.equal(card, DEFAULT_EVENTS.stealAMarch);
  assert.equal(state.extraActivation, true);
});

test('drawn event effects run and the deck consumes the selected card', () => {
  const state = {};
  const card = { id: 'fog', effect: target => { target.fogOfWar = true; } };
  const deck = [card];
  assert.equal(drawEvent(deck, state), card);
  assert.equal(deck.length, 0);
  assert.equal(state.fogOfWar, true);
  assert.equal(drawEvent([], state).id, 'steal-a-march');
  assert.throws(() => drawEvent([], null), /state must be an object/);
});

test('CRT column modifiers clamp sequentially in the printed rule order', () => {
  const crt = Array.from({ length: 6 }, (_, row) =>
    Array.from({ length: 14 }, (_, column) => row * 100 + column));
  const result = resolveCombat({
    crt,
    column: 1,
    die: 1,
    formation: { hits: 0, shaken: true },
    assault: true,
    weapon: 'smoothbore',
  });
  // Status first: clamp(1 - 1) = 1; Assault next: 1 + 1 = 2.
  // A single combined shift would incorrectly remain at column 1.
  assert.equal(result.column, 2);
  assert.equal(result.hits, 1);
});

test('rules entry point exports each requested rules module', () => {
  for (const name of ['applyHitToFormation', 'resolveCombat', 'marchColumnBonus', 'divisionPurchaseCost', 'drawEvent']) {
    assert.equal(typeof rulesEntry[name], 'function');
  }
});
