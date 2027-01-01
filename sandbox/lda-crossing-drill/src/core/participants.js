export const PARTICIPANT_IDS = Object.freeze([
  "P01", "P02", "P03", "P04", "P05",
  "P06", "P07", "P08", "P09",
]);

const allowedIds = new Set(PARTICIPANT_IDS);

export function createRoster(ids = PARTICIPANT_IDS) {
  if (!Array.isArray(ids)) {
    throw new TypeError("Participant IDs must be an array.");
  }

  if (ids.length !== PARTICIPANT_IDS.length) {
    throw new RangeError("The roster must contain exactly nine participants.");
  }

  const seen = new Set();

  for (const id of ids) {
    if (typeof id !== "string" || id.trim() !== id || id.length === 0) {
      throw new TypeError("Each participant ID must be a non-empty canonical string.");
    }
    if (!allowedIds.has(id)) {
      throw new RangeError(`Unknown participant ID: ${id}`);
    }
    if (seen.has(id)) {
      throw new RangeError(`Duplicate participant ID: ${id}`);
    }
    seen.add(id);
  }

  for (const id of PARTICIPANT_IDS) {
    if (!seen.has(id)) {
      throw new RangeError(`Missing participant ID: ${id}`);
    }
  }

  return Object.freeze([...ids]);
}

export function isParticipantId(value) {
  return typeof value === "string" && allowedIds.has(value);
}
