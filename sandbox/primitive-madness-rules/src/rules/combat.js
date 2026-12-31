/* System: combat. CRT lookup, weapon ranges, and column modifiers. */

import {
  STATUS_COLUMN_SHIFTS,
  formationStateFromHits,
  statusShift,
} from './formations.js';

export const CRT_MAX_COLUMN = 14; // Column 14 represents "14+".

export const WEAPONS = Object.freeze({
  rifled: Object.freeze({ range: 3, assaultColumnBonus: 0 }),
  smoothbore: Object.freeze({ range: 1, assaultColumnBonus: 1 }),
});

// The supplied shifts are provisional until checked against the printed rules.
export const DEFAULT_COMBAT_RULES = Object.freeze({
  statusColumnShifts: STATUS_COLUMN_SHIFTS,
});

function validateWeapon(weapon) {
  if (!Object.hasOwn(WEAPONS, weapon)) {
    throw new RangeError('unknown weapon: ' + String(weapon));
  }
  return WEAPONS[weapon];
}

function validateCrt(crt) {
  if (!Array.isArray(crt) || crt.length !== 6) {
    throw new TypeError('crt must contain exactly six die rows');
  }
  for (let rowIndex = 0; rowIndex < crt.length; rowIndex += 1) {
    const row = crt[rowIndex];
    if (!Array.isArray(row) || row.length !== CRT_MAX_COLUMN) {
      throw new TypeError('crt row ' + (rowIndex + 1) + ' must contain 14 columns');
    }
    if (row.some(value => !Number.isInteger(value) || value < 0)) {
      throw new TypeError('CRT hits must be non-negative integers');
    }
  }
}

export function canFire(weapon, hexDistance) {
  const profile = validateWeapon(weapon);
  if (!Number.isInteger(hexDistance) || hexDistance < 0) {
    throw new TypeError('hexDistance must be a non-negative integer');
  }
  return hexDistance <= profile.range;
}

export function shiftColumn(column, shifts) {
  if (!Number.isInteger(column) || column < 1 || column > CRT_MAX_COLUMN) {
    throw new RangeError('column must be an integer from 1 to 14');
  }
  if (!Number.isInteger(shifts)) {
    throw new TypeError('shifts must be an integer');
  }
  return Math.max(1, Math.min(CRT_MAX_COLUMN, column + shifts));
}

export function resolveCombat({
  crt,
  column,
  die,
  formation,
  assault = false,
  weapon = 'rifled',
  rules = DEFAULT_COMBAT_RULES,
} = {}) {
  validateCrt(crt);
  if (!Number.isInteger(die) || die < 1 || die > 6) {
    throw new RangeError('die must be an integer from 1 to 6');
  }
  if (!Number.isInteger(column) || column < 1 || column > CRT_MAX_COLUMN) {
    throw new RangeError('column must be an integer from 1 to 14');
  }
  if (typeof assault !== 'boolean') {
    throw new TypeError('assault must be a boolean');
  }

  const profile = validateWeapon(weapon);
  if (!formation || typeof formation !== 'object' || !Number.isInteger(formation.hits) || formation.hits < 0) {
    throw new TypeError('formation must contain a non-negative integer hits value');
  }
  if (!rules || typeof rules !== 'object') {
    throw new TypeError('rules must be an object');
  }

  const state = formationStateFromHits(formation.hits);
  const status = statusShift(formation, rules.statusColumnShifts ?? STATUS_COLUMN_SHIFTS);
  const assaultModifier = assault ? profile.assaultColumnBonus : 0;
  const conditionModifier = state === 'battleworn' ? -1 : 0;

  // Preserve the supplied rule order: clamp after status, then Assault,
  // then the Battleworn penalty. These operations are not interchangeable
  // at the CRT edges.
  let finalColumn = shiftColumn(column, status);
  if (assault) finalColumn = shiftColumn(finalColumn, assaultModifier);
  if (conditionModifier !== 0) finalColumn = shiftColumn(finalColumn, conditionModifier);

  if (state === 'broken') {
    return {
      hits: 0,
      broken: true,
      column: finalColumn,
      modifiers: { status, assault: assaultModifier, condition: conditionModifier },
    };
  }

  return {
    hits: crt[die - 1][finalColumn - 1],
    broken: false,
    column: finalColumn,
    modifiers: { status, assault: assaultModifier, condition: conditionModifier },
  };
}
