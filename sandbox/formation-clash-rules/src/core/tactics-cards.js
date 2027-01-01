export const CARD_TYPES = Object.freeze({
  quick: "quick",
  passive: "passive",
  hidden: "hidden",
});

const VALID_CARD_TYPES = new Set(Object.values(CARD_TYPES));

function isPlainRecord(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

function assertStateRecord(state) {
  if (!isPlainRecord(state) || !Object.isExtensible(state)) {
    throw new TypeError("card state must be an extensible plain object");
  }
  if (Object.getOwnPropertySymbols(state).length > 0) {
    throw new TypeError("card state cannot contain symbol properties");
  }
  for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(state))) {
    if (!("value" in descriptor) || descriptor.writable !== true ||
        descriptor.configurable !== true || descriptor.enumerable !== true) {
      throw new TypeError(`card state property must be writable configurable enumerable data: ${key}`);
    }
  }
}

function clonePlain(value, seen = new WeakSet()) {
  if (value === null || typeof value === "string" || typeof value === "boolean") return value;
  if (typeof value === "number") {
    if (!Number.isFinite(value)) throw new RangeError("card state numbers must be finite");
    return value;
  }
  if (typeof value === "function") return value;
  if (typeof value !== "object") throw new TypeError("card state must contain plain data");
  if (seen.has(value)) throw new TypeError("card state cannot contain circular/shared object references");
  seen.add(value);
  if (Array.isArray(value)) return value.map(item => clonePlain(item, seen));
  if (!isPlainRecord(value)) throw new TypeError("card state must contain only plain objects and arrays");

  const copy = Object.create(Object.getPrototypeOf(value));
  for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(value))) {
    if (!("value" in descriptor)) throw new TypeError(`card state cannot contain accessors: ${key}`);
    Object.defineProperty(copy, key, {
      value: clonePlain(descriptor.value, seen),
      writable: true,
      enumerable: descriptor.enumerable,
      configurable: true,
    });
  }
  return copy;
}

function validateActionPool(state) {
  if (state.resources === undefined || state.resources === null) return true;
  if (!isPlainRecord(state.resources)) return false;
  const action = state.resources.action ?? 0;
  return Number.isSafeInteger(action) && action >= 0;
}

function validateDraft(draft) {
  if (!isPlainRecord(draft) || !validateActionPool(draft)) return false;
  try {
    clonePlain(draft);
    return true;
  } catch {
    return false;
  }
}

export function createCard({ id, name, type, cost = 0, description = "", effect }) {
  if (typeof id !== "string" || !id.trim() || id !== id.trim()) {
    throw new TypeError("card id must be a non-empty, trimmed string");
  }
  if (typeof name !== "string" || !name.trim()) throw new TypeError("card name is required");
  if (!VALID_CARD_TYPES.has(type)) throw new RangeError("invalid card type");
  if (!Number.isSafeInteger(cost) || cost < 0) throw new RangeError("card cost must be a non-negative safe integer");
  if (typeof description !== "string") throw new TypeError("card description must be a string");
  if (typeof effect !== "function") throw new TypeError("card effect must be a function");
  return { id, name, type, cost, description, effect, zone: "deck" };
}

export function canPlay(card, state) {
  if (!card || typeof card !== "object" || card.zone !== "hand") return false;
  if (!Number.isSafeInteger(card.cost) || card.cost < 0) return false;
  if (typeof card.effect !== "function" || !state || typeof state !== "object" || Array.isArray(state)) return false;
  if (!validateActionPool(state)) return false;
  if (!state.resources) return true;
  return (state.resources.action ?? 0) >= card.cost;
}

export function playCard(card, state) {
  if (!canPlay(card, state)) return false;
  try {
    assertStateRecord(state);
    const draft = clonePlain(state);
    const hasResourcePool = Boolean(draft.resources);
    if (hasResourcePool && card.cost > 0) {
      draft.resources.action = (draft.resources.action ?? 0) - card.cost;
    }

    const result = card.effect(draft);
    if (result && typeof result.then === "function") return false;
    if (!validateDraft(draft)) return false;

    const nextZone = card.type === CARD_TYPES.quick ? "discard" : "field";
    for (const key of Object.keys(state)) {
      if (!Object.hasOwn(draft, key)) delete state[key];
    }
    for (const [key, value] of Object.entries(draft)) state[key] = value;
    card.zone = nextZone;
    return true;
  } catch {
    return false;
  }
}
