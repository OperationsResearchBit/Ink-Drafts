import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { SAMPLE_REPLAY_BEATS } from "../src/data/replay-beats.js";
import { createPlaybackController } from "../src/core/playback-controller.js";
import { mountStepControls } from "../src/ui/step-controls.js";

class FakeElement {
  constructor(tagName) {
    this.tagName = tagName.toLowerCase();
    this.children = [];
    this.attributes = {};
    this.listeners = new Map();
    this.dataset = {};
    this.className = "";
    this.type = this.tagName === "button" ? "submit" : "";
    this.textContent = "";
    this.value = "";
    this.disabled = false;
    this.tabIndex = -1;
  }
  setAttribute(name, value) { this.attributes[name] = String(value); }
  getAttribute(name) { return this.attributes[name] ?? null; }
  append(...children) { this.children.push(...children); }
  replaceChildren(...children) { this.children = [...children]; }
  addEventListener(type, callback) {
    if (!this.listeners.has(type)) this.listeners.set(type, new Set());
    this.listeners.get(type).add(callback);
  }
  removeEventListener(type, callback) { this.listeners.get(type)?.delete(callback); }
  dispatch(type, event) {
    for (const callback of this.listeners.get(type) ?? []) callback(event);
  }
  closest() {
    return ["button", "select", "input", "textarea"].includes(this.tagName) ? this : null;
  }
}

function withControls(callback, { reducedMotion = false } = {}) {
  const previousDocument = globalThis.document;
  const previousElement = globalThis.Element;
  const previousMatchMedia = globalThis.matchMedia;
  globalThis.document = { createElement: (tagName) => new FakeElement(tagName) };
  globalThis.Element = FakeElement;
  globalThis.matchMedia = () => ({ matches: reducedMotion });
  const root = new FakeElement("div");
  const controller = createPlaybackController(SAMPLE_REPLAY_BEATS);
  const viewport = { zoomBy() {}, reset() {}, async toggleFullscreen() { return true; } };
  const controls = mountStepControls(root, controller, viewport);
  try {
    callback({ root, panel: root.children[0], controller, controls });
  } finally {
    controls.destroy();
    controller.destroy();
    globalThis.document = previousDocument;
    globalThis.Element = previousElement;
    globalThis.matchMedia = previousMatchMedia;
  }
}

function keyEvent(key, target) {
  return {
    key, target, altKey: false, ctrlKey: false, metaKey: false,
    defaultPrevented: false,
    preventDefault() { this.defaultPrevented = true; },
  };
}

test("controls use semantic buttons, labels and bounded speed choices", () => {
  withControls(({ panel }) => {
    const [transport, settings] = panel.children;
    assert.equal(panel.tabIndex, 0);
    assert.equal(panel.getAttribute("aria-keyshortcuts"), "ArrowLeft ArrowRight Space Home End");
    assert.equal(transport.getAttribute("role"), "group");
    assert.equal(transport.children.length, 4);
    for (const button of [...transport.children, ...settings.children.slice(2)]) {
      assert.equal(button.tagName, "button");
      assert.equal(button.type, "button");
      assert.ok(button.getAttribute("aria-label") || button.textContent);
    }
    const speedSelect = settings.children[1];
    assert.equal(speedSelect.tagName, "select");
    assert.equal(speedSelect.children.map(option => option.value).join(","), "0.75,1,1.5,2");
  });
});

test("panel keyboard shortcuts step, play, pause and jump to boundaries", () => {
  withControls(({ panel, controller }) => {
    const send = key => {
      const event = keyEvent(key, panel);
      panel.dispatch("keydown", event);
      return event;
    };
    assert.equal(send("ArrowRight").defaultPrevented, true);
    assert.equal(controller.getState().index, 1);
    send("ArrowLeft");
    assert.equal(controller.getState().index, 0);
    send(" ");
    assert.equal(controller.getState().playing, true);
    send(" ");
    assert.equal(controller.getState().playing, false);
    send("End");
    assert.equal(controller.getState().index, 5);
    send("Home");
    assert.equal(controller.getState().index, 0);
  });
});

test("keyboard shortcuts do not intercept buttons, selectors or editable fields", () => {
  withControls(({ panel, controller }) => {
    const transport = panel.children[0];
    const settings = panel.children[1];
    const targets = [transport.children[1], settings.children[1], new FakeElement("input"), new FakeElement("textarea")];
    for (const target of targets) {
      const event = keyEvent("ArrowRight", target);
      panel.dispatch("keydown", event);
      assert.equal(event.defaultPrevented, false);
      assert.equal(controller.getState().index, 0);
    }
  });
});

test("reduced-motion preference is detected and controls retain non-animated navigation", () => {
  withControls(({ panel, controller }) => {
    assert.equal(panel.dataset.reducedMotion, "true");
    const event = keyEvent("ArrowRight", panel);
    panel.dispatch("keydown", event);
    assert.equal(controller.getState().index, 1);
  }, { reducedMotion: true });
});

test("destroy removes panel keyboard listener and detaches controls", () => {
  const oldDocument = globalThis.document;
  const oldElement = globalThis.Element;
  const oldMatchMedia = globalThis.matchMedia;
  globalThis.document = { createElement: tagName => new FakeElement(tagName) };
  globalThis.Element = FakeElement;
  globalThis.matchMedia = () => ({ matches: false });
  const root = new FakeElement("div");
  const controller = createPlaybackController(SAMPLE_REPLAY_BEATS);
  const controls = mountStepControls(root, controller, { zoomBy() {}, reset() {}, async toggleFullscreen() {} });
  const panel = root.children[0];
  assert.equal(panel.listeners.get("keydown").size, 1);
  controls.destroy();
  assert.equal(panel.listeners.get("keydown").size, 0);
  assert.equal(root.children.length, 0);
  controller.destroy();
  globalThis.document = oldDocument;
  globalThis.Element = oldElement;
  globalThis.matchMedia = oldMatchMedia;
});

test("stylesheet provides visible focus and a reduced-motion override", async () => {
  const css = await readFile(new URL("../styles.css", import.meta.url), "utf8");
  assert.match(css, /button:focus-visible/);
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
});
