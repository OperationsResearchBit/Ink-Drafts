import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  DESTINATIONS,
  MEDIA_OPTIONS,
  battleActionLabel,
  createInitialState,
  mountPrototype,
  renderScreen,
  transitionState
} from "../app.mjs";

const base = new URL("../", import.meta.url);
const read = (name) => readFile(new URL(name, base), "utf8");

test("dock keeps four quiet destinations around one central Battle action", async () => {
  const html = await read("index.html");
  const orderedDock = /data-destination="army"[\s\S]*data-destination="road"[\s\S]*data-action="battle"[\s\S]*data-destination="studio"[\s\S]*data-destination="folio"/;
  assert.match(html, orderedDock);
  assert.equal((html.match(/data-action="battle"/g) ?? []).length, 1);
  assert.equal((html.match(/data-destination=/g) ?? []).length, 4);
  assert.match(html, /aria-label="Main destinations"/);
  assert.match(html, /aria-label="Battle"/);
});

test("all secondary destinations remain one action away from Battle", () => {
  assert.deepEqual(DESTINATIONS, ["army", "road", "studio", "folio"]);
  for (const destination of DESTINATIONS) {
    const sectionState = transitionState(createInitialState(), {
      type: "NAVIGATE",
      destination
    });
    assert.equal(sectionState.section, destination);
    assert.equal(sectionState.screen, "section");

    const battleState = transitionState(sectionState, { type: "BATTLE" });
    assert.equal(battleState.section, "battle");
    assert.equal(battleState.screen, "tutorial");
  }
});

test("tutorial leads into campaign, sample match, result and Battle Again", () => {
  let state = createInitialState();
  state = transitionState(state, { type: "BATTLE" });
  assert.equal(state.screen, "tutorial");

  state = transitionState(state, { type: "COMPLETE_TUTORIAL" });
  assert.equal(state.tutorialComplete, true);
  assert.equal(state.screen, "campaign");
  assert.match(renderScreen(state), /Chapter One/);

  state = transitionState(state, { type: "START_CAMPAIGN" });
  assert.equal(state.screen, "match");
  assert.match(renderScreen(state), /SAMPLE CAMPAIGN MATCH/);

  state = transitionState(state, { type: "COMPLETE_MATCH" });
  assert.equal(state.campaignComplete, true);
  assert.equal(state.screen, "result");
  assert.equal(state.matchCount, 1);
  assert.equal(battleActionLabel(state), "Battle Again");
  assert.match(renderScreen(state), /Next skill choice/);

  state = transitionState(state, { type: "BATTLE" });
  assert.equal(state.screen, "match");
  assert.equal(state.section, "battle");
  assert.equal(state.matchCount, 1, "Battle Again must not count a match before completion");
  assert.equal(battleActionLabel(state), "Battle");
});

test("Studio medium selection is constrained and updates the live preview", () => {
  let state = transitionState(createInitialState(), {
    type: "NAVIGATE",
    destination: "studio"
  });

  for (const medium of MEDIA_OPTIONS) {
    state = transitionState(state, { type: "SELECT_MEDIUM", medium });
    assert.equal(state.selectedMedium, medium);
    const markup = renderScreen(state);
    assert.match(markup, new RegExp(`id="swatch-preview" class="swatch-paper" data-medium="${medium}"`));
    assert.match(markup, new RegExp(`data-medium="${medium}" aria-pressed="true"`));
  }

  const previous = state;
  state = transitionState(state, { type: "SELECT_MEDIUM", medium: "gold-leaf" });
  assert.equal(state, previous, "unknown media must not mutate state");
});

test("Road keeps ranked rating separate from account and campaign progress", () => {
  const state = transitionState(createInitialState(), {
    type: "NAVIGATE",
    destination: "road"
  });
  const markup = renderScreen(state);
  assert.match(markup, /Competitive rating/);
  assert.match(markup, /Account progress/);
  assert.match(markup, /Tracked separately from account progress/);
  assert.match(markup, /Campaign and mastery milestones do not determine matchmaking strength/);
});

test("P0 screens do not leak deferred economy systems or invented numeric progression", () => {
  const views = [
    renderScreen(createInitialState()),
    renderScreen({ ...createInitialState(), section: "army", screen: "section" }),
    renderScreen({ ...createInitialState(), section: "road", screen: "section" }),
    renderScreen({ ...createInitialState(), section: "studio", screen: "section" }),
    renderScreen({ ...createInitialState(), section: "folio", screen: "section" }),
    renderScreen({ ...createInitialState(), screen: "tutorial" }),
    renderScreen({ ...createInitialState(), screen: "campaign", tutorialComplete: true }),
    renderScreen({ ...createInitialState(), screen: "match", tutorialComplete: true }),
    renderScreen({ ...createInitialState(), screen: "result", tutorialComplete: true, campaignComplete: true })
  ].join("\n");
  assert.doesNotMatch(views, /chest|timer|daily claim|shards|premium currency|duplicate conversion|\+1 blocking/i);
  assert.doesNotMatch(views, /\b(?:40|60|80|120|150|200|280|450|600)\s*(?:coins|xp|shards)\b/i);
});

test("the prototype is static and includes focus, reduced-motion and safe-area hooks", async () => {
  const [html, css, app] = await Promise.all([
    read("index.html"),
    read("styles.css"),
    read("app.mjs")
  ]);
  assert.match(html, /type="module" src="\.\/app\.mjs"/);
  assert.doesNotMatch(html, /<script[^>]+src="https?:\/\//i);
  assert.match(html, /aria-live="polite"/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /safe-area-inset-bottom/);
  assert.match(app, /aria-current/);
});


test("campaign and match transitions reject out-of-order completion", () => {
  let state = createInitialState();
  const unchanged = transitionState(state, { type: "START_CAMPAIGN" });
  assert.equal(unchanged, state);
  state = transitionState(state, { type: "BATTLE" });
  const prematureResult = transitionState(state, { type: "COMPLETE_MATCH" });
  assert.equal(prematureResult, state, "a tutorial cannot be completed as a match");
  state = transitionState(state, { type: "COMPLETE_TUTORIAL" });
  const prematureMatchComplete = transitionState(state, { type: "COMPLETE_MATCH" });
  assert.equal(prematureMatchComplete, state, "campaign chapter must start before its match can complete");
});


test("mounted UI wires dock, tutorial, campaign, result and Studio interactions", () => {
  let dockClick;
  let contentClick;
  let rendered = "";
  let statusText = "";
  const labelNode = { textContent: "Battle" };
  const battleButton = {
    dataset: { action: "battle" },
    attrs: {},
    setAttribute(name, value) { this.attrs[name] = value; },
    querySelector(selector) { return selector === ".dock-label" ? labelNode : null; }
  };
  const navButtons = DESTINATIONS.map((destination) => ({
    dataset: { destination },
    attrs: {},
    setAttribute(name, value) { this.attrs[name] = value; },
    removeAttribute(name) { delete this.attrs[name]; }
  }));
  const content = {
    addEventListener(type, callback) { if (type === "click") contentClick = callback; },
    set innerHTML(value) { rendered = value; },
    get innerHTML() { return rendered; }
  };
  const status = { set textContent(value) { statusText = value; }, get textContent() { return statusText; } };
  const dock = {
    addEventListener(type, callback) { if (type === "click") dockClick = callback; },
    querySelectorAll(selector) { return selector === "[data-destination]" ? navButtons : []; },
    querySelector(selector) { return selector === '[data-action="battle"]' ? battleButton : null; }
  };
  const doc = {
    getElementById(id) {
      return id === "screen-content" ? content
        : id === "status-message" ? status
        : id === "main-dock" ? dock
        : null;
    }
  };
  const mounted = mountPrototype(doc);
  assert.ok(mounted, "mount should attach to the required shell nodes");
  assert.match(rendered, /YOUR PAINTER'S DESK/);

  const dispatchDock = (destination, action) => {
    const destButton = destination ? navButtons.find((button) => button.dataset.destination === destination) : null;
    const actButton = action ? battleButton : null;
    dockClick({
      target: {
        closest(selector) {
          if (selector === "[data-destination]") return destButton;
          if (selector === "[data-action]") return actButton;
          return null;
        }
      }
    });
  };
  const dispatchContent = (action, medium) => {
    const actionButton = action ? { dataset: { action } } : null;
    const mediumButton = medium ? { dataset: { medium } } : null;
    contentClick({
      target: {
        closest(selector) {
          if (selector === "[data-action]") return actionButton;
          if (selector === "[data-medium]") return mediumButton;
          return null;
        }
      }
    });
  };

  dispatchDock("road", null);
  assert.equal(mounted.getState().section, "road");
  assert.equal(navButtons.find((button) => button.dataset.destination === "road").attrs["aria-current"], "page");
  dispatchDock(null, "battle");
  assert.equal(mounted.getState().screen, "tutorial");
  dispatchContent("complete-tutorial", null);
  assert.equal(mounted.getState().screen, "campaign");
  dispatchContent("start-campaign", null);
  assert.equal(mounted.getState().screen, "match");
  dispatchContent("complete-match", null);
  assert.equal(mounted.getState().screen, "result");
  assert.equal(battleButton.attrs["aria-label"], "Battle Again");
  dispatchDock(null, "battle");
  assert.equal(mounted.getState().screen, "match");
  assert.equal(labelNode.textContent, "Battle");

  dispatchDock("studio", null);
  dispatchContent(null, "powder");
  assert.equal(mounted.getState().selectedMedium, "powder");
  assert.match(rendered, /data-medium="powder"/);
  assert.match(statusText, /Powder sample selected/);
});


test("responsive layout rules cover narrow and common phone widths", async () => {
  const css = await read("styles.css");
  assert.match(css, /@media\s*\(max-width:\s*380px\)/);
  assert.match(css, /@media\s*\(min-width:\s*700px\)/);
  assert.match(css, /width:\s*min\(600px,\s*calc\(100%\s*-\s*20px\)\)/);
  assert.match(css, /safe-area-inset-bottom/);
  assert.match(css, /grid-template-columns:\s*repeat\(5,\s*minmax\(0,\s*1fr\)\)/);
});
