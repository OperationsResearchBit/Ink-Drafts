import test from "node:test";
import assert from "node:assert/strict";
import { SAMPLE_REPLAY_BEATS } from "../src/data/replay-beats.js";
import { createPlaybackController } from "../src/core/playback-controller.js";

class FakeScheduler {
  constructor() { this.nextId = 1; this.jobs = new Map(); this.cleared = []; }
  setInterval = (callback, delay) => {
    const id = this.nextId++;
    this.jobs.set(id, { callback, delay });
    return id;
  };
  clearInterval = (id) => {
    this.cleared.push(id);
    this.jobs.delete(id);
  };
  tick() {
    const current = [...this.jobs.values()];
    for (const job of current) job.callback();
  }
}

function makeController() {
  const scheduler = new FakeScheduler();
  const controller = createPlaybackController(SAMPLE_REPLAY_BEATS, {
    intervalMs: 1200,
    setIntervalFn: scheduler.setInterval,
    clearIntervalFn: scheduler.clearInterval,
  });
  return { controller, scheduler };
}

test("steps through replay beats and clamps at both ends", () => {
  const { controller } = makeController();
  assert.equal(controller.getState().index, 0);
  controller.previous();
  assert.equal(controller.getState().index, 0);
  controller.next();
  assert.equal(controller.getState().index, 1);
  controller.goTo(5);
  assert.equal(controller.getState().finished, true);
  controller.next();
  assert.equal(controller.getState().index, 5);
  controller.destroy();
});

test("rejects invalid jump indexes without changing state", () => {
  const { controller } = makeController();
  const before = controller.getState();
  assert.throws(() => controller.goTo(99), /outside the available beats/);
  assert.equal(controller.getState().index, before.index);
  controller.destroy();
});

test("play advances on schedule and stops cleanly at the recap", () => {
  const { controller, scheduler } = makeController();
  controller.play();
  assert.equal(controller.getState().playing, true);
  assert.equal(scheduler.jobs.size, 1);
  for (let i = 0; i < 5; i += 1) scheduler.tick();
  assert.equal(controller.getState().index, 5);
  assert.equal(controller.getState().playing, false);
  assert.equal(controller.getState().finished, true);
  assert.equal(scheduler.jobs.size, 0);
  controller.destroy();
});

test("play from the final beat restarts the replay", () => {
  const { controller, scheduler } = makeController();
  controller.goTo(5);
  controller.play();
  assert.equal(controller.getState().index, 0);
  assert.equal(controller.getState().playing, true);
  scheduler.tick();
  assert.equal(controller.getState().index, 1);
  controller.destroy();
});

test("pause is idempotent and cancels the active interval", () => {
  const { controller, scheduler } = makeController();
  controller.play();
  const activeId = [...scheduler.jobs.keys()][0];
  controller.pause();
  controller.pause();
  assert.equal(controller.getState().playing, false);
  assert.equal(scheduler.jobs.size, 0);
  assert.ok(scheduler.cleared.includes(activeId));
  controller.destroy();
});

test("speed changes replace the interval using a bounded scale", () => {
  const { controller, scheduler } = makeController();
  controller.play();
  controller.setSpeed(2);
  assert.equal([...scheduler.jobs.values()][0].delay, 600);
  assert.equal(controller.getState().speed, 2);
  assert.throws(() => controller.setSpeed(4), /Speed must be one of/);
  assert.equal(controller.getState().speed, 2);
  controller.destroy();
});

test("replay resets to the first beat and stops autoplay", () => {
  const { controller } = makeController();
  controller.play();
  controller.next();
  controller.replay();
  assert.equal(controller.getState().index, 0);
  assert.equal(controller.getState().playing, false);
  assert.equal(controller.getState().finished, false);
  controller.destroy();
});

test("subscriptions receive snapshots and can unsubscribe", () => {
  const { controller } = makeController();
  const seen = [];
  const unsubscribe = controller.subscribe((state) => seen.push(state.index));
  controller.next();
  unsubscribe();
  controller.next();
  assert.deepEqual(seen, [0, 1]);
  controller.destroy();
});

test("destroy cancels scheduled work and prevents later mutation", () => {
  const { controller, scheduler } = makeController();
  controller.play();
  controller.destroy();
  assert.equal(scheduler.jobs.size, 0);
  assert.throws(() => controller.next(), /has been destroyed/);
});
