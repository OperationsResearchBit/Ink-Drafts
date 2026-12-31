const SAVE_VERSION = 1;
const SAVE_KEY = "game-save";
function availableStorage() { try { return typeof localStorage === "undefined" ? null : localStorage; } catch { return null; } }
export function serialize(state) {
  if (!state || typeof state !== "object" || Array.isArray(state)) throw new TypeError("state must be an object");
  return JSON.stringify({ version: SAVE_VERSION, faction: state.faction, base: state.base, army: state.army, allianceId: state.allianceId ?? null, events: state.events ?? {} });
}
export function deserialize(json) {
  if (typeof json !== "string") throw new TypeError("save data must be a JSON string");
  return migrate(JSON.parse(json));
}
export function migrate(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) throw new TypeError("save payload must be an object");
  if (!Number.isSafeInteger(data.version) || data.version < 0 || data.version > SAVE_VERSION) throw new RangeError("unsupported save version");
  return data.version === SAVE_VERSION ? data : { ...data, version: SAVE_VERSION };
}
export function save(state, storage = availableStorage()) {
  try { if (!storage || typeof storage.setItem !== "function") return false; storage.setItem(SAVE_KEY, serialize(state)); return true; } catch { return false; }
}
export function load(storage = availableStorage()) {
  try { if (!storage || typeof storage.getItem !== "function") return null; const raw = storage.getItem(SAVE_KEY); return raw ? deserialize(raw) : null; } catch { return null; }
}
