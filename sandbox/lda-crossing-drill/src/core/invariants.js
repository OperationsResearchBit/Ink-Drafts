import { PARTICIPANT_IDS } from "./participants.js";
import { CHECKPOINT_IDS, DRILL_STATUSES } from "./constants.js";

function isPlainRecord(value) {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return false;
  }
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

function sameValues(left, right) {
  return Array.isArray(left)
    && left.length === right.length
    && left.every((value, index) => value === right[index]);
}

export function collectStateIssues(state) {
  const issues = [];

  if (!isPlainRecord(state)) {
    return ["state-not-a-record"];
  }

  if (!sameValues(state.participants, PARTICIPANT_IDS)) {
    issues.push("participant-roster-mismatch");
  }

  const index = state.checkpointIndex;
  const validIndex = Number.isInteger(index)
    && index >= -1
    && index < CHECKPOINT_IDS.length;

  if (!validIndex) {
    issues.push("checkpoint-index-invalid");
  }

  const expectedCurrent = validIndex && index >= 0
    ? CHECKPOINT_IDS[index]
    : null;

  if (state.currentCheckpoint !== expectedCurrent) {
    issues.push("current-checkpoint-mismatch");
  }

  if (!Array.isArray(state.acknowledgements)) {
    issues.push("acknowledgements-not-an-array");
  } else {
    const acknowledgements = state.acknowledgements;
    const seen = new Set();
    for (const id of acknowledgements) {
      if (!PARTICIPANT_IDS.includes(id)) {
        issues.push("acknowledgement-unknown-participant");
        break;
      }
      if (seen.has(id)) {
        issues.push("acknowledgement-duplicate");
        break;
      }
      seen.add(id);
    }
  }

  if (!Array.isArray(state.completedCheckpoints)) {
    issues.push("completed-checkpoints-not-an-array");
  } else if (validIndex) {
    const expectedCompletedCount = index < 0 ? 0 : index;
    const statusAllowsCurrentCompletion = state.status === "checkpoint-complete"
      || state.status === "complete";
    const expectedCount = statusAllowsCurrentCompletion
      ? expectedCompletedCount + 1
      : expectedCompletedCount;
    const expectedCompleted = CHECKPOINT_IDS.slice(0, expectedCount);

    if (!sameValues(state.completedCheckpoints, expectedCompleted)) {
      issues.push("completed-checkpoints-mismatch");
    }
  }

  if (!DRILL_STATUSES.includes(state.status)) {
    issues.push("status-invalid");
  }

  const acknowledgementCount = Array.isArray(state.acknowledgements)
    ? state.acknowledgements.length
    : -1;

  if (state.status === "ready") {
    if (index !== -1 || acknowledgementCount !== 0) {
      issues.push("ready-state-inconsistent");
    }
  } else if (state.status === "active") {
    if (index < 0 || acknowledgementCount < 0
      || acknowledgementCount >= PARTICIPANT_IDS.length) {
      issues.push("active-state-inconsistent");
    }
  } else if (state.status === "checkpoint-complete") {
    if (index < 0 || index >= CHECKPOINT_IDS.length - 1
      || acknowledgementCount !== PARTICIPANT_IDS.length) {
      issues.push("checkpoint-complete-state-inconsistent");
    }
  } else if (state.status === "complete") {
    if (index !== CHECKPOINT_IDS.length - 1
      || acknowledgementCount !== PARTICIPANT_IDS.length) {
      issues.push("complete-state-inconsistent");
    }
  }

  return issues;
}

export function assertValidDrillState(state) {
  const issues = collectStateIssues(state);
  if (issues.length > 0) {
    throw new RangeError(`Invalid drill state: ${issues.join(", ")}`);
  }
  return true;
}
