import { RESOURCE_TYPES } from "./resources.js";
import { UNIT_TYPES } from "./units.js";

const SAVE_VERSION = 1;
const SAVE_KEY = "game-save";
const UNIT_TYPE_IDS = Object.freeze(Object.keys(UNIT_TYPES));

function availableStorage() {
  try {
    return typeof localStorage === "undefined" ? null : localStorage;
  } catch {
    return null;
  }
}

function isRecord(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

function assertId(value, name) {
  if (typeof value !== "string" || !value.trim() || value !== value.trim()) {
    throw new TypeError(`${name} must be a non-empty, trimmed string`);
  }
}

function assertResourceMap(value, name) {
  if (!isRecord(value)) throw new TypeError(`${name} must be an object`);
  for (const resource of RESOURCE_TYPES) {
    const amount = value[resource];
    if (typeof amount !== "number" || !Number.isFinite(amount) || amount < 0) {
      throw new RangeError(`${name}.${resource} must be finite and non-negative`);
    }
  }
  for (const resource of Object.keys(value)) {
    if (!RESOURCE_TYPES.includes(resource)) throw new RangeError(`unknown resource in ${name}: ${resource}`);
  }
}

function assertGameState(data) {
  assertId(data.faction, "faction");
  if (!isRecord(data.base)) throw new TypeError("base must be an object");
  if (!isRecord(data.army)) throw new TypeError("army must be an object");

  const { base, army } = data;
  assertId(base.ownerId, "base.ownerId");
  assertId(base.faction, "base.faction");
  if (!Number.isSafeInteger(base.level) || base.level < 1) {
    throw new RangeError("base.level must be a positive safe integer");
  }
  assertResourceMap(base.resources, "base.resources");
  assertResourceMap(base.capacity, "base.capacity");
  for (const resource of RESOURCE_TYPES) {
    if (base.resources[resource] > base.capacity[resource]) {
      throw new RangeError(`base.resources.${resource} exceeds capacity`);
    }
  }
  if (!isRecord(base.buildings)) throw new TypeError("base.buildings must be an object");

  assertId(army.ownerId, "army.ownerId");
  assertId(army.faction, "army.faction");
  if (!isRecord(army.units)) throw new TypeError("army.units must be an object");
  for (const type of UNIT_TYPE_IDS) {
    const count = army.units[type];
    if (!Number.isSafeInteger(count) || count < 0) {
      throw new RangeError(`army.units.${type} must be a non-negative safe integer`);
    }
  }
  for (const type of Object.keys(army.units)) {
    if (!UNIT_TYPE_IDS.includes(type)) throw new RangeError(`unknown unit type: ${type}`);
  }

  if (data.faction !== base.faction || base.faction !== army.faction) {
    throw new RangeError("save faction, base faction and army faction must match");
  }
  if (base.ownerId !== army.ownerId) {
    throw new RangeError("base and army owner IDs must match");
  }
  if (data.allianceId !== null && data.allianceId !== undefined) {
    assertId(data.allianceId, "allianceId");
  }
  if (data.events !== undefined && !isRecord(data.events)) {
    throw new TypeError("events must be an object");
  }
}

function assertSaveV1(data) {
  if (!isRecord(data)) throw new TypeError("save payload must be an object");
  if (data.version !== SAVE_VERSION) throw new RangeError("unsupported save version");
  assertGameState(data);
}

export function serialize(state) {
  if (!isRecord(state)) throw new TypeError("state must be an object");
  const payload = {
    version: SAVE_VERSION,
    faction: state.faction,
    base: state.base,
    army: state.army,
    allianceId: state.allianceId ?? null,
    events: state.events ?? {},
  };
  assertSaveV1(payload);
  return JSON.stringify(payload);
}

export function deserialize(json) {
  if (typeof json !== "string") throw new TypeError("save data must be a JSON string");
  return migrate(JSON.parse(json));
}

export function migrate(data) {
  if (!isRecord(data)) throw new TypeError("save payload must be an object");
  if (!Number.isSafeInteger(data.version) || data.version < 0 || data.version > SAVE_VERSION) {
    throw new RangeError("unsupported save version");
  }

  // Version 0 differed only by omitting the optional alliance/event containers.
  // Preserve all required domain data and initialize those containers explicitly.
  const migrated = data.version === 0
    ? { ...data, version: SAVE_VERSION, allianceId: data.allianceId ?? null, events: data.events ?? {} }
    : data;

  assertSaveV1(migrated);
  return migrated;
}

export function save(state, storage = availableStorage()) {
  try {
    if (!storage || typeof storage.setItem !== "function") return false;
    storage.setItem(SAVE_KEY, serialize(state));
    return true;
  } catch {
    return false;
  }
}

export function load(storage = availableStorage()) {
  try {
    if (!storage || typeof storage.getItem !== "function") return null;
    const raw = storage.getItem(SAVE_KEY);
    return raw ? deserialize(raw) : null;
  } catch {
    return null;
  }
}
