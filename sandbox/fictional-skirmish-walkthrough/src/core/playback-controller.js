import { validateBeats } from "./beat-schema.js";

export const PLAYBACK_SPEEDS = Object.freeze([0.75, 1, 1.5, 2]);

export function createPlaybackController(rawBeats, options = {}) {
  const beats = validateBeats(rawBeats);
  const intervalMs = options.intervalMs ?? 1800;
  const setIntervalFn = options.setIntervalFn ?? globalThis.setInterval;
  const clearIntervalFn = options.clearIntervalFn ?? globalThis.clearInterval;

  if (!Number.isFinite(intervalMs) || intervalMs < 100) {
    throw new RangeError("intervalMs must be a finite number of at least 100.");
  }
  if (typeof setIntervalFn !== "function" || typeof clearIntervalFn !== "function") {
    throw new TypeError("A valid interval scheduler is required.");
  }

  let index = 0;
  let speed = 1;
  let playing = false;
  let finished = false;
  let timer = null;
  let destroyed = false;
  const listeners = new Set();

  function assertActive() {
    if (destroyed) throw new Error("The playback controller has been destroyed.");
  }

  function snapshot() {
    return Object.freeze({
      index,
      total: beats.length,
      speed,
      playing,
      finished,
      currentBeat: beats[index],
    });
  }

  function publish() {
    const state = snapshot();
    for (const listener of listeners) listener(state);
  }

  function clearTimer() {
    if (timer !== null) {
      clearIntervalFn(timer);
      timer = null;
    }
  }

  function stopPlayback() {
    clearTimer();
    playing = false;
  }

  function advance() {
    if (!playing || destroyed) return;
    if (index >= beats.length - 1) {
      stopPlayback();
      finished = true;
      publish();
      return;
    }
    index += 1;
    if (index === beats.length - 1) {
      stopPlayback();
      finished = true;
    }
    publish();
  }

  function schedule() {
    clearTimer();
    timer = setIntervalFn(advance, Math.max(100, Math.round(intervalMs / speed)));
  }

  function goTo(nextIndex) {
    assertActive();
    if (!Number.isInteger(nextIndex) || nextIndex < 0 || nextIndex >= beats.length) {
      throw new RangeError("Replay index is outside the available beats.");
    }
    stopPlayback();
    index = nextIndex;
    finished = index === beats.length - 1;
    publish();
    return snapshot();
  }

  return Object.freeze({
    getState() {
      return snapshot();
    },
    subscribe(listener) {
      assertActive();
      if (typeof listener !== "function") throw new TypeError("listener must be a function.");
      listeners.add(listener);
      listener(snapshot());
      return () => listeners.delete(listener);
    },
    previous() {
      assertActive();
      return goTo(Math.max(0, index - 1));
    },
    next() {
      assertActive();
      return goTo(Math.min(beats.length - 1, index + 1));
    },
    goTo,
    play() {
      assertActive();
      if (playing) return snapshot();
      if (index === beats.length - 1) {
        index = 0;
        finished = false;
      }
      playing = true;
      schedule();
      publish();
      return snapshot();
    },
    pause() {
      assertActive();
      if (!playing) return snapshot();
      stopPlayback();
      publish();
      return snapshot();
    },
    replay() {
      assertActive();
      stopPlayback();
      index = 0;
      finished = false;
      publish();
      return snapshot();
    },
    setSpeed(nextSpeed) {
      assertActive();
      if (!PLAYBACK_SPEEDS.includes(nextSpeed)) {
        throw new RangeError(`Speed must be one of: ${PLAYBACK_SPEEDS.join(", ")}.`);
      }
      if (speed === nextSpeed) return snapshot();
      speed = nextSpeed;
      if (playing) schedule();
      publish();
      return snapshot();
    },
    destroy() {
      if (destroyed) return;
      stopPlayback();
      destroyed = true;
      listeners.clear();
    },
  });
}
