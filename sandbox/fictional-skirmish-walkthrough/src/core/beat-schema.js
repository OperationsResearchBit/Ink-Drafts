export const BEAT_TYPES = Object.freeze([
  "setup",
  "board",
  "objective",
  "score",
  "recap",
]);

const TEAM_IDS = new Set(["azure", "amber"]);
const OBJECTIVE_OWNERS = new Set(["neutral", "azure", "amber", "contested"]);
const ID_PATTERN = /^[a-z0-9][a-z0-9-]{0,31}$/;

function assertRecord(value, label) {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    throw new TypeError(`${label} must be an object.`);
  }
}

function assertKeys(value, allowed, label) {
  for (const key of Object.keys(value)) {
    if (!allowed.includes(key)) throw new TypeError(`${label} contains an unsupported field: ${key}.`);
  }
}

function assertText(value, label, maxLength) {
  if (typeof value !== "string" || value.trim().length === 0 || value.length > maxLength) {
    throw new TypeError(`${label} must be a non-empty string of at most ${maxLength} characters.`);
  }
  return value.trim();
}

function assertId(value, label) {
  if (typeof value !== "string" || !ID_PATTERN.test(value)) {
    throw new TypeError(`${label} must be a lowercase stable ID.`);
  }
  return value;
}

function assertCoordinate(value, label) {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0 || value > 100) {
    throw new TypeError(`${label} must be a finite number from 0 to 100.`);
  }
  return value;
}

function validateBoard(board) {
  assertRecord(board, "beat.board");
  assertKeys(board, ["tokens", "objectives"], "beat.board");
  if (!Array.isArray(board.tokens) || board.tokens.length < 2 || board.tokens.length > 12) {
    throw new TypeError("beat.board.tokens must contain between 2 and 12 game tokens.");
  }
  if (!Array.isArray(board.objectives) || board.objectives.length < 1 || board.objectives.length > 4) {
    throw new TypeError("beat.board.objectives must contain between 1 and 4 objective markers.");
  }

  const tokenIds = new Set();
  const tokens = board.tokens.map((token, index) => {
    assertRecord(token, `beat.board.tokens[${index}]`);
    assertKeys(token, ["id", "team", "x", "y"], `beat.board.tokens[${index}]`);
    const id = assertId(token.id, `beat.board.tokens[${index}].id`);
    if (tokenIds.has(id)) throw new TypeError(`Duplicate game token ID: ${id}.`);
    tokenIds.add(id);
    if (!TEAM_IDS.has(token.team)) throw new TypeError(`Unknown game team for token ${id}.`);
    return Object.freeze({
      id,
      team: token.team,
      x: assertCoordinate(token.x, `${id}.x`),
      y: assertCoordinate(token.y, `${id}.y`),
    });
  });

  const objectiveIds = new Set();
  const objectives = board.objectives.map((objective, index) => {
    assertRecord(objective, `beat.board.objectives[${index}]`);
    assertKeys(objective, ["id", "owner", "x", "y"], `beat.board.objectives[${index}]`);
    const id = assertId(objective.id, `beat.board.objectives[${index}].id`);
    if (objectiveIds.has(id)) throw new TypeError(`Duplicate objective ID: ${id}.`);
    objectiveIds.add(id);
    if (!OBJECTIVE_OWNERS.has(objective.owner)) {
      throw new TypeError(`Unknown owner for objective ${id}.`);
    }
    return Object.freeze({
      id,
      owner: objective.owner,
      x: assertCoordinate(objective.x, `${id}.x`),
      y: assertCoordinate(objective.y, `${id}.y`),
    });
  });

  return Object.freeze({ tokens: Object.freeze(tokens), objectives: Object.freeze(objectives) });
}

function validateBeat(beat, index) {
  assertRecord(beat, `beats[${index}]`);
  assertKeys(beat, ["id", "type", "turn", "visibility", "title", "summary", "board", "score"], `beats[${index}]`);
  const id = assertId(beat.id, `beats[${index}].id`);
  if (!BEAT_TYPES.includes(beat.type)) throw new TypeError(`Unknown beat type for ${id}.`);
  if (beat.visibility !== "public") {
    throw new TypeError(`Beat ${id} is not player-visible; only public replay data is accepted.`);
  }
  if (!Number.isInteger(beat.turn) || beat.turn < 1 || beat.turn > 99) {
    throw new TypeError(`Beat ${id} has an invalid turn number.`);
  }

  const normalized = {
    id,
    type: beat.type,
    turn: beat.turn,
    visibility: "public",
    title: assertText(beat.title, `${id}.title`, 72),
    summary: assertText(beat.summary, `${id}.summary`, 180),
    board: validateBoard(beat.board),
  };

  if (beat.score !== undefined) {
    assertRecord(beat.score, `${id}.score`);
    assertKeys(beat.score, ["azure", "amber"], `${id}.score`);
    for (const team of TEAM_IDS) {
      if (!Number.isInteger(beat.score[team]) || beat.score[team] < 0 || beat.score[team] > 999) {
        throw new TypeError(`${id}.score.${team} must be an integer from 0 to 999.`);
      }
    }
    normalized.score = Object.freeze({ azure: beat.score.azure, amber: beat.score.amber });
  }

  return Object.freeze(normalized);
}

export function validateBeats(beats) {
  if (!Array.isArray(beats) || beats.length < 2 || beats.length > 24) {
    throw new TypeError("A replay must contain between 2 and 24 beats.");
  }

  const ids = new Set();
  const validated = beats.map((beat, index) => {
    const normalized = validateBeat(beat, index);
    if (ids.has(normalized.id)) throw new TypeError(`Duplicate replay beat ID: ${normalized.id}.`);
    ids.add(normalized.id);
    return normalized;
  });

  if (validated[0].type !== "setup") {
    throw new TypeError("The first replay beat must be a setup beat.");
  }
  if (validated.at(-1).type !== "recap") {
    throw new TypeError("The final replay beat must be a recap beat.");
  }

  return Object.freeze(validated);
}
