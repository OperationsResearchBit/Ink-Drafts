import { PLAYBACK_SPEEDS } from "../core/playback-controller.js";

function makeButton(label, action) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "control-button";
  button.textContent = label;
  button.addEventListener("click", action);
  return button;
}

export function mountStepControls(root, controller, viewport) {
  if (!root || typeof root.replaceChildren !== "function" || !controller || !viewport) {
    throw new TypeError("Playback controls require a DOM root, controller and viewport.");
  }

  const panel = document.createElement("section");
  panel.className = "controls-card";
  panel.setAttribute("aria-label", "Replay controls");
  panel.tabIndex = 0;
  panel.setAttribute("aria-keyshortcuts", "ArrowLeft ArrowRight Space Home End");

  const transport = document.createElement("div");
  transport.className = "transport-controls";
  transport.setAttribute("role", "group");
  transport.setAttribute("aria-label", "Replay navigation");

  const previous = makeButton("Previous", () => controller.previous());
  previous.setAttribute("aria-label", "Previous replay beat");
  const play = makeButton("Play", () => {
    if (controller.getState().playing) controller.pause();
    else controller.play();
  });
  play.setAttribute("aria-label", "Play replay");
  const next = makeButton("Next", () => controller.next());
  next.setAttribute("aria-label", "Next replay beat");
  const replay = makeButton("Replay", () => {
    controller.replay();
    controller.play();
  });
  replay.setAttribute("aria-label", "Replay from the beginning");
  transport.append(previous, play, next, replay);

  const settings = document.createElement("div");
  settings.className = "view-controls";
  settings.setAttribute("role", "group");
  settings.setAttribute("aria-label", "Playback speed and board view");

  const speedLabel = document.createElement("label");
  speedLabel.htmlFor = "playback-speed";
  speedLabel.textContent = "Speed";
  const speed = document.createElement("select");
  speed.id = "playback-speed";
  for (const value of PLAYBACK_SPEEDS) {
    const option = document.createElement("option");
    option.value = String(value);
    option.textContent = `${value}×`;
    speed.append(option);
  }
  speed.value = "1";
  speed.addEventListener("change", () => controller.setSpeed(Number(speed.value)));

  const zoomOut = makeButton("Zoom −", () => viewport.zoomBy(1 / 1.2));
  zoomOut.setAttribute("aria-label", "Zoom board out");
  const zoomIn = makeButton("Zoom +", () => viewport.zoomBy(1.2));
  zoomIn.setAttribute("aria-label", "Zoom board in");
  const resetView = makeButton("Reset view", () => viewport.reset());
  const fullscreen = makeButton("Fullscreen", () => { void viewport.toggleFullscreen(); });
  settings.append(speedLabel, speed, zoomOut, zoomIn, resetView, fullscreen);

  const help = document.createElement("p");
  help.className = "keyboard-help";
  help.textContent = "Keyboard: ← / → step · Space play or pause · Home / End jump. Focus this panel first.";

  panel.append(transport, settings, help);
  root.replaceChildren(panel);

  function onKeyDown(event) {
    const target = event.target;
    if (target instanceof Element && target.closest("button, select, input, textarea, [contenteditable='true']")) return;
    if (event.altKey || event.ctrlKey || event.metaKey) return;

    const state = controller.getState();
    switch (event.key) {
      case "ArrowLeft":
        event.preventDefault();
        controller.previous();
        break;
      case "ArrowRight":
        event.preventDefault();
        controller.next();
        break;
      case " ":
        event.preventDefault();
        if (state.playing) controller.pause();
        else controller.play();
        break;
      case "Home":
        event.preventDefault();
        controller.goTo(0);
        break;
      case "End":
        event.preventDefault();
        controller.goTo(state.total - 1);
        break;
      default:
        break;
    }
  }

  panel.addEventListener("keydown", onKeyDown);
  const unsubscribe = controller.subscribe((state) => {
    previous.disabled = state.index === 0;
    next.disabled = state.index === state.total - 1;
    play.textContent = state.playing ? "Pause" : "Play";
    play.setAttribute("aria-label", state.playing ? "Pause replay" : "Play replay");
    speed.value = String(state.speed);
    panel.dataset.playing = String(state.playing);
    panel.dataset.reducedMotion = String(globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false);
  });

  return Object.freeze({
    destroy() {
      unsubscribe();
      panel.removeEventListener("keydown", onKeyDown);
      root.replaceChildren();
    },
  });
}
