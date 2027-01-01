import { validateBeats } from "./core/beat-schema.js";
import { createPlaybackController } from "./core/playback-controller.js";
import { SAMPLE_REPLAY_BEATS } from "./data/replay-beats.js";
import { MapViewport } from "./ui/map-viewport.js";
import { mountReplayHud } from "./ui/replay-hud.js";
import { mountStepControls } from "./ui/step-controls.js";

const beats = validateBeats(SAMPLE_REPLAY_BEATS);
const viewportRoot = document.querySelector("#board-viewport");
const board = document.querySelector("#board-surface");
const hudRoot = document.querySelector("#replay-hud");
const controlsRoot = document.querySelector("#playback-controls");

if (!viewportRoot || !board || !hudRoot || !controlsRoot) {
  throw new Error("The walkthrough page is missing a required application region.");
}

const controller = createPlaybackController(beats);
const viewport = new MapViewport(viewportRoot, board);

function renderBoard(beat) {
  const fragment = document.createDocumentFragment();

  for (const objective of beat.board.objectives) {
    const marker = document.createElement("div");
    marker.className = `objective-marker owner-${objective.owner}`;
    marker.style.left = `${objective.x}%`;
    marker.style.top = `${objective.y}%`;
    const label = document.createElement("span");
    label.className = "marker-label";
    label.textContent = objective.id.replace("o-", "");
    marker.append(label);
    fragment.append(marker);
  }

  for (const token of beat.board.tokens) {
    const marker = document.createElement("div");
    marker.className = `game-token team-${token.team}`;
    marker.style.left = `${token.x}%`;
    marker.style.top = `${token.y}%`;
    marker.textContent = token.id.replace("-", "").toUpperCase();
    fragment.append(marker);
  }

  board.replaceChildren(fragment);
  board.setAttribute("aria-label", `Sample board snapshot: ${beat.title}`);
}

const unsubscribeBoard = controller.subscribe((state) => renderBoard(state.currentBeat));
const hud = mountReplayHud(hudRoot, controller);
const controls = mountStepControls(controlsRoot, controller, viewport);

function cleanup() {
  unsubscribeBoard();
  hud.destroy();
  controls.destroy();
  viewport.destroy();
  controller.destroy();
}

window.addEventListener("pagehide", cleanup, { once: true });
