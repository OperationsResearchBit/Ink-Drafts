import { PARTICIPANT_IDS, createRoster } from "./participants.js";
import { CHECKPOINT_IDS } from "./constants.js";
import { assertValidDrillState } from "./invariants.js";

function freezeState(value) {
  const participants = Object.freeze([...value.participants]);
  const acknowledgements = Object.freeze([...value.acknowledgements]);
  const completedCheckpoints = Object.freeze([...value.completedCheckpoints]);

  return Object.freeze({
    participants,
    checkpointIndex: value.checkpointIndex,
    currentCheckpoint: value.currentCheckpoint,
    acknowledgements,
    completedCheckpoints,
    status: value.status,
  });
}

export function createDrillState(participantIds = PARTICIPANT_IDS) {
  createRoster(participantIds);
  return freezeState({
    participants: PARTICIPANT_IDS,
    checkpointIndex: -1,
    currentCheckpoint: null,
    acknowledgements: [],
    completedCheckpoints: [],
    status: "ready",
  });
}

export function beginCheckpoint(state, checkpointId) {
  assertValidDrillState(state);

  if (state.status !== "ready" && state.status !== "checkpoint-complete") {
    throw new RangeError("The current checkpoint must be completed before starting another.");
  }

  const nextIndex = state.checkpointIndex + 1;
  const expectedCheckpoint = CHECKPOINT_IDS[nextIndex];

  if (checkpointId !== expectedCheckpoint) {
    throw new RangeError("Only the next checkpoint in the fixed sequence may be started.");
  }

  if (expectedCheckpoint === undefined) {
    throw new RangeError("The exercise is already complete.");
  }

  const nextState = freezeState({
    ...state,
    checkpointIndex: nextIndex,
    currentCheckpoint: expectedCheckpoint,
    acknowledgements: [],
    status: "active",
  });

  assertValidDrillState(nextState);
  return nextState;
}

export function beginNextCheckpoint(state) {
  assertValidDrillState(state);
  const expectedCheckpoint = CHECKPOINT_IDS[state.checkpointIndex + 1];
  return beginCheckpoint(state, expectedCheckpoint);
}

export function acknowledgeParticipant(state, participantId) {
  assertValidDrillState(state);

  if (state.status !== "active") {
    throw new RangeError("A participant can acknowledge only an active checkpoint.");
  }

  if (!state.participants.includes(participantId)) {
    throw new RangeError("Unknown participant ID.");
  }

  if (state.acknowledgements.includes(participantId)) {
    throw new RangeError("This participant has already acknowledged the checkpoint.");
  }

  const acknowledgements = [...state.acknowledgements, participantId];
  const allAcknowledged = acknowledgements.length === PARTICIPANT_IDS.length;
  const isFinalCheckpoint = state.checkpointIndex === CHECKPOINT_IDS.length - 1;

  const nextState = freezeState({
    ...state,
    acknowledgements,
    completedCheckpoints: allAcknowledged
      ? [...state.completedCheckpoints, state.currentCheckpoint]
      : state.completedCheckpoints,
    status: allAcknowledged
      ? (isFinalCheckpoint ? "complete" : "checkpoint-complete")
      : "active",
  });

  assertValidDrillState(nextState);
  return nextState;
}

export function resetDrill(state) {
  assertValidDrillState(state);
  return createDrillState(state.participants);
}

export function getProgress(state) {
  assertValidDrillState(state);
  return Object.freeze({
    status: state.status,
    currentCheckpoint: state.currentCheckpoint,
    completedCheckpointCount: state.completedCheckpoints.length,
    totalCheckpoints: CHECKPOINT_IDS.length,
    acknowledgedCount: state.acknowledgements.length,
    participantCount: state.participants.length,
    percentComplete: Math.round(
      (state.completedCheckpoints.length / CHECKPOINT_IDS.length) * 100,
    ),
  });
}
