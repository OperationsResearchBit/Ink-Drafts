export function mountReplayHud(root, controller) {
  if (!root || typeof root.replaceChildren !== "function" || !controller) {
    throw new TypeError("Replay HUD requires a DOM root and playback controller.");
  }

  const panel = document.createElement("section");
  panel.className = "replay-card";
  panel.setAttribute("aria-labelledby", "replay-beat-title");

  const eyebrow = document.createElement("p");
  eyebrow.className = "eyebrow";
  eyebrow.textContent = "PUBLIC MATCH REPLAY";

  const heading = document.createElement("h2");
  heading.id = "replay-beat-title";

  const summary = document.createElement("p");
  summary.className = "beat-summary";

  const progress = document.createElement("progress");
  progress.max = 100;
  progress.value = 0;
  progress.setAttribute("aria-label", "Replay progress");

  const position = document.createElement("p");
  position.className = "beat-position";

  const score = document.createElement("p");
  score.className = "score-line";
  score.hidden = true;

  const announcement = document.createElement("p");
  announcement.className = "visually-hidden";
  announcement.setAttribute("role", "status");
  announcement.setAttribute("aria-live", "polite");
  announcement.setAttribute("aria-atomic", "true");

  panel.append(eyebrow, heading, summary, progress, position, score, announcement);
  root.replaceChildren(panel);

  let previousIndex = -1;
  const unsubscribe = controller.subscribe((state) => {
    const beat = state.currentBeat;
    heading.textContent = beat.title;
    summary.textContent = beat.summary;
    progress.value = Math.round(((state.index + 1) / state.total) * 100);
    position.textContent = `Replay beat ${state.index + 1} of ${state.total} · Round ${beat.turn}`;
    score.hidden = !beat.score;
    score.textContent = beat.score
      ? `Score · Azure ${beat.score.azure} — Amber ${beat.score.amber}`
      : "";
    if (state.index !== previousIndex) {
      announcement.textContent = `Beat ${state.index + 1} of ${state.total}: ${beat.title}`;
      previousIndex = state.index;
    }
  });

  return Object.freeze({
    destroy() {
      unsubscribe();
      root.replaceChildren();
    },
  });
}
