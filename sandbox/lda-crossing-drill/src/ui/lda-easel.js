import { PARTICIPANT_IDS } from "../core/participants.js";
import { CHECKPOINT_IDS } from "../core/constants.js";
import {
  acknowledgeParticipant,
  beginNextCheckpoint,
  createDrillState,
  getProgress,
  resetDrill,
} from "../core/checkpoint-engine.js";

export function mountDrillTracker(root) {
  if (!root || typeof root.replaceChildren !== "function") {
    throw new TypeError("A DOM root element is required.");
  }

  let state = createDrillState();

  const panel = document.createElement("section");
  panel.className = "drill-panel";

  const heading = document.createElement("h1");
  heading.textContent = "LDA checkpoint tracker";

  const note = document.createElement("p");
  note.className = "scope-note";
  note.textContent = "Abstract status exercise — participant tokens and generic checkpoints only.";

  const status = document.createElement("p");
  status.className = "status";
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");

  const progress = document.createElement("progress");
  progress.max = 100;
  progress.value = 0;
  progress.setAttribute("aria-label", "Completed checkpoint progress");

  const progressText = document.createElement("p");
  progressText.className = "progress-text";

  const canvas = document.createElement("canvas");
  canvas.width = 820;
  canvas.height = 116;
  canvas.className = "participant-strip";
  canvas.setAttribute("aria-hidden", "true");

  const listHeading = document.createElement("h2");
  listHeading.textContent = "Participants";

  const participantList = document.createElement("ol");
  participantList.className = "participant-list";

  const controls = document.createElement("div");
  controls.className = "controls";

  const startButton = document.createElement("button");
  startButton.type = "button";
  startButton.className = "primary";
  startButton.textContent = "Begin next checkpoint";

  const resetButton = document.createElement("button");
  resetButton.type = "button";
  resetButton.textContent = "Reset exercise";

  controls.append(startButton, resetButton);
  panel.append(
    heading,
    note,
    status,
    progress,
    progressText,
    canvas,
    listHeading,
    participantList,
    controls,
  );
  root.replaceChildren(panel);

  function drawParticipants() {
    const context = canvas.getContext("2d");
    if (!context) return;

    context.clearRect(0, 0, canvas.width, canvas.height);
    context.font = "13px system-ui, sans-serif";
    context.textAlign = "center";
    context.textBaseline = "middle";

    PARTICIPANT_IDS.forEach((id, index) => {
      const x = 46 + index * 91;
      const acknowledged = state.acknowledgements.includes(id);

      context.beginPath();
      context.arc(x, 38, 16, 0, Math.PI * 2);
      context.fillStyle = acknowledged ? "#256b52" : "#53627a";
      context.fill();

      context.fillStyle = "#ffffff";
      context.fillText(String(index + 1), x, 38);

      context.fillStyle = "#283246";
      context.fillText(id, x, 78);
    });
  }

  function render() {
    const summary = getProgress(state);
    const nextCheckpoint = CHECKPOINT_IDS[state.checkpointIndex + 1] ?? null;

    status.textContent = state.status === "ready"
      ? "Ready — begin the first checkpoint."
      : state.status === "active"
        ? `${state.currentCheckpoint}: ${summary.acknowledgedCount} of 9 acknowledgements.`
        : state.status === "checkpoint-complete"
          ? `${state.currentCheckpoint} complete — all participants acknowledged.`
          : "Exercise complete — all checkpoints and participants accounted for.";

    progress.value = summary.percentComplete;
    progressText.textContent = `${summary.completedCheckpointCount} of ${summary.totalCheckpoints} checkpoints completed`;

    startButton.disabled = nextCheckpoint === null
      || (state.status !== "ready" && state.status !== "checkpoint-complete");
    startButton.textContent = nextCheckpoint
      ? `Begin ${nextCheckpoint}`
      : "All checkpoints complete";

    participantList.replaceChildren();
    for (const id of PARTICIPANT_IDS) {
      const item = document.createElement("li");
      const label = document.createElement("span");
      label.textContent = id;

      const acknowledged = state.acknowledgements.includes(id);
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = acknowledged ? "Acknowledged" : "Acknowledge";
      button.disabled = state.status !== "active" || acknowledged;
      button.setAttribute("aria-label", `${acknowledged ? "Acknowledged" : "Acknowledge"} participant ${id}`);
      button.addEventListener("click", () => {
        try {
          state = acknowledgeParticipant(state, id);
          render();
        } catch (error) {
          status.textContent = error.message;
        }
      });

      item.append(label, button);
      participantList.append(item);
    }

    drawParticipants();
  }

  startButton.addEventListener("click", () => {
    try {
      state = beginNextCheckpoint(state);
      render();
    } catch (error) {
      status.textContent = error.message;
    }
  });

  resetButton.addEventListener("click", () => {
    state = resetDrill(state);
    render();
  });

  render();

  return Object.freeze({
    getState: () => state,
    destroy: () => root.replaceChildren(),
  });
}
