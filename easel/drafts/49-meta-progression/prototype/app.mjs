export const DESTINATIONS = Object.freeze(["army", "road", "studio", "folio"]);
export const MEDIA_OPTIONS = Object.freeze(["ink", "crayon", "pencil", "powder"]);

export function createInitialState() {
  return {
    section: "battle",
    screen: "home",
    tutorialComplete: false,
    campaignComplete: false,
    selectedMedium: "ink",
    matchCount: 0,
    notice: "Your workshop is ready."
  };
}

export function transitionState(state, action) {
  switch (action?.type) {
    case "NAVIGATE": {
      if (!DESTINATIONS.includes(action.destination)) return state;
      return {
        ...state,
        section: action.destination,
        screen: "section",
        notice: ""
      };
    }
    case "BATTLE": {
      if (state.screen === "result") {
        return {
          ...state,
          section: "battle",
          screen: "match",
          notice: "A new sample match is ready."
        };
      }
      if (!state.tutorialComplete) {
        return {
          ...state,
          section: "battle",
          screen: "tutorial",
          notice: "A short practice lesson is ready."
        };
      }
      if (!state.campaignComplete) {
        return {
          ...state,
          section: "battle",
          screen: "campaign",
          notice: "Your introductory campaign chapter is ready."
        };
      }
      return {
        ...state,
        section: "battle",
        screen: "match",
        notice: "A sample match is ready."
      };
    }
    case "COMPLETE_TUTORIAL": {
      if (state.screen !== "tutorial") return state;
      return {
        ...state,
        section: "battle",
        screen: "campaign",
        tutorialComplete: true,
        notice: "Practice complete. Your introductory campaign chapter is ready."
      };
    }
    case "START_CAMPAIGN": {
      if (state.screen !== "campaign") return state;
      return {
        ...state,
        section: "battle",
        screen: "match",
        notice: "Sample campaign match started."
      };
    }
    case "COMPLETE_MATCH": {
      if (state.screen !== "match") return state;
      return {
        ...state,
        section: "battle",
        screen: "result",
        campaignComplete: true,
        matchCount: state.matchCount + 1,
        notice: "Sample match complete. Progress summary is ready."
      };
    }
    case "SELECT_MEDIUM": {
      if (!MEDIA_OPTIONS.includes(action.medium)) return state;
      return { ...state, selectedMedium: action.medium, notice: `${labelForMedium(action.medium)} sample selected.` };
    }
    default:
      return state;
  }
}

export function labelForMedium(medium) {
  const labels = { ink: "Ink", crayon: "Crayon", pencil: "Pencil", powder: "Powder" };
  return labels[medium] ?? "Unknown";
}

export function battleActionLabel(state) {
  return state.screen === "result" ? "Battle Again" : state.screen === "tutorial" ? "Battle" : "Battle";
}

function heading(title, description, eyebrow = "PAINTER'S FOLIO") {
  return `<div class="screen-heading">
    <div><p class="eyebrow">${eyebrow}</p><h2 id="screen-title">${title}</h2></div>
    <p>${description}</p>
  </div>`;
}

function battleMarkup(state) {
  if (state.screen === "tutorial") {
    return `<section class="screen-view" aria-labelledby="screen-title">
      ${heading("The first stroke", "A short guided practice before your first match.", "LEARN BY PLAYING")}
      <article class="paper-panel">
        <p class="panel-kicker">PRACTICE LESSON</p>
        <h3 class="panel-title">Make your mark</h3>
        <p class="panel-copy">This disconnected demo lesson introduces the idea of drawing a game order. It does not alter a live match or teach real-world procedures.</p>
        <div class="milestone-card">
          <div><strong>Lesson ready</strong><span>Complete the sample lesson to reveal your first skill choice.</span></div>
          <span class="status-seal" aria-hidden="true">✎</span>
        </div>
        <div style="margin-top:14px"><button class="action-button" type="button" data-action="complete-tutorial">Complete practice lesson</button></div>
      </article>
      <p class="soft-note">Illustrative journey state only. Actual lesson content and unlock conditions remain subject to rules review.</p>
    </section>`;
  }

  if (state.screen === "campaign") {
    return `<section class="screen-view" aria-labelledby="screen-title">
      ${heading("Chapter One", "Bring the first lessons together in a short campaign scenario.", "INTRODUCTORY CAMPAIGN")}
      <article class="paper-panel">
        <p class="panel-kicker">CAMPAIGN · FIRST PRINCIPLES</p>
        <h3 class="panel-title">A page with room to make a choice.</h3>
        <p class="panel-copy">This sample chapter represents the bridge between learning a mechanic and applying it in a match. Its scenario and reward are placeholders until the game rules and lesson content are approved.</p>
        <div class="milestone-card">
          <div><strong>Next: sample campaign match</strong><span>Continue when ready. No countdown or consumable is required.</span></div>
          <span class="status-seal" aria-hidden="true">Ⅰ</span>
        </div>
        <div style="margin-top:14px"><button class="action-button" type="button" data-action="start-campaign">Begin sample chapter</button></div>
      </article>
      <p class="soft-note">The chapter is illustrative only; it does not assert a live campaign gate or unlock threshold.</p>
    </section>`;
  }

  if (state.screen === "match") {
    return `<section class="screen-view" aria-labelledby="screen-title">
      ${heading("The match table", "A placeholder match state before the result summary.", "SAMPLE CAMPAIGN MATCH")}
      <article class="paper-panel">
        <p class="panel-kicker">PLAYABLE FLOW PLACEHOLDER</p>
        <h3 class="panel-title">Your next decision belongs on the board.</h3>
        <p class="panel-copy">This screen stands in for the normal match experience. No board state, unit behavior, outcome or real game mechanic is simulated here.</p>
        <div class="milestone-card">
          <div><strong>Match flow checkpoint</strong><span>Continue to the sample result summary to inspect the post-match hierarchy.</span></div>
          <span class="status-seal" aria-hidden="true">⚑</span>
        </div>
        <div style="margin-top:14px"><button class="action-button" type="button" data-action="complete-match">Show sample result</button></div>
      </article>
      <p class="soft-note">The result is a UX fixture, not an authoritative win/loss or reward event.</p>
    </section>`;
  }

  if (state.screen === "result") {
    return `<section class="screen-view" aria-labelledby="screen-title">
      ${heading("A mark well made", "A readable result and one clear next step.", "AFTER THE MATCH")}
      <article class="paper-panel">
        <p class="panel-kicker">SAMPLE MATCH RESULT</p>
        <h3 class="panel-title">The introductory chapter is complete.</h3>
        <p class="panel-copy">This sample shows where a confirmed campaign milestone and skill-choice progress would be explained. It does not invent a card ID, effect, currency amount, rating change or competitive outcome.</p>
        <div class="milestone-card">
          <div><strong>Next skill choice</strong><span>Open Army to review the approved loadout options when game data is connected.</span></div>
          <span class="status-seal" aria-hidden="true">✦</span>
        </div>
      </article>
      <p class="soft-note">The central control becomes “Battle Again” and returns to a new sample match state.</p>
    </section>`;
  }

  return `<section class="screen-view" aria-labelledby="screen-title">
    ${heading("The next page is yours.", "One clear route back to play. Everything else can wait.", "YOUR PAINTER'S DESK")}
    <article class="paper-panel">
      <div class="banner-preview">
        <div><p class="banner-title">Ink Skirmish</p><p class="banner-caption">A field guide to your next match</p></div>
      </div>
      <div class="milestone-card">
        <div><p class="panel-kicker">NEXT MILESTONE</p><strong>${state.tutorialComplete ? "Explore your first skill choice" : "Complete the first practice lesson"}</strong><span>${state.tutorialComplete ? "Your new choice is waiting in Army." : "Learn the basics, then return here for your first result."}</span></div>
        <span class="status-seal" aria-hidden="true">✎</span>
      </div>
    </article>
    <div class="content-grid">
      <div class="info-tile"><span class="tile-label">Your collection</span><strong>Starter loadout</strong><p>Ready to learn. No upgrade grind required.</p></div>
      <div class="info-tile"><span class="tile-label">Your next stop</span><strong>Painter's Road</strong><p>Known milestones, separate from ranked rating.</p></div>
    </div>
  </section>`;
}

function armyMarkup() {
  return `<section class="screen-view" aria-labelledby="screen-title">
    ${heading("Army", "Your game identity and match-ready choices.", "COMMAND & COLLECTION")}
    <article class="paper-panel">
      <p class="panel-kicker">CURRENT IDENTITY</p>
      <h3 class="panel-title">Starter commander</h3>
      <p class="panel-copy">A clear starting identity. Personality and dot-type options can be previewed as they are earned.</p>
    </article>
    <article class="paper-panel">
      <p class="panel-kicker">SKILL LOADOUT</p>
      <div class="list-row">
        <span class="list-icon" aria-hidden="true">✦</span>
        <div><strong>Starter skill choice</strong><span>Practice-earned option · inspect effect and use context when approved game data is connected.</span></div>
      </div>
      <div class="list-row">
        <span class="list-icon" aria-hidden="true">＋</span>
        <div><strong>Loadout space</strong><span>Further choices broaden expression; no numerical upgrade is assumed here.</span></div>
      </div>
    </article>
    <p class="soft-note">Concept ownership: commander identity, skill choices and loadout setup. Cosmetic banner editing stays in Studio.</p>
  </section>`;
}

function roadMarkup() {
  return `<section class="screen-view" aria-labelledby="screen-title">
    ${heading("Painter's Road", "A visible journey with guaranteed milestones.", "THE LONG VIEW")}
    <article class="paper-panel">
      <p class="panel-kicker">YOUR NEXT MILESTONES</p>
      <div class="road-list">
        <div class="road-stop"><span class="road-marker" aria-hidden="true">✓</span><div><strong>First practice</strong><p>Learn the first interaction and earn a skill choice.</p></div></div>
        <div class="road-stop next"><span class="road-marker" aria-hidden="true">2</span><div><strong>First full match</strong><p>Next milestone · details depend on approved match rules.</p></div></div>
        <div class="road-stop later"><span class="road-marker" aria-hidden="true">3</span><div><strong>Gallery regular</strong><p>Later identity reward · illustrative name only.</p></div></div>
      </div>
    </article>
    <div class="content-grid">
      <div class="info-tile"><span class="tile-label">Competitive rating</span><strong>Ranked record</strong><p>Tracked separately from account progress. No rating formula is proposed here.</p></div>
      <div class="info-tile"><span class="tile-label">Account progress</span><strong>Learning journey</strong><p>Campaign and mastery milestones do not determine matchmaking strength.</p></div>
    </div>
  </section>`;
}

function studioMarkup(state) {
  const descriptions = {
    ink: "Deep pigment · crisp edge",
    crayon: "Wax stroke · warm texture",
    pencil: "Graphite · fine line",
    powder: "Soft pigment · gentle bloom"
  };
  const glyphs = { ink: "●", crayon: "✺", pencil: "／", powder: "◌" };
  const options = MEDIA_OPTIONS.map((medium) => `<button class="media-button" type="button" data-medium="${medium}" aria-pressed="${state.selectedMedium === medium}">
    <span class="media-glyph" aria-hidden="true">${glyphs[medium]}</span>${labelForMedium(medium)}
  </button>`).join("");

  return `<section class="screen-view" aria-labelledby="screen-title">
    ${heading("Studio", "A quiet workshop for the look of your marks.", "THE PAINTER'S WORKSHOP")}
    <article class="paper-panel">
      <p class="panel-kicker">CHOOSE A MEDIUM</p>
      <h3 class="panel-title">Test your materials</h3>
      <p class="panel-copy">Select a medium to change the sample below. These are visual treatments, not currencies or gameplay bonuses.</p>
      <div class="media-selector" role="group" aria-label="Drawing medium">${options}</div>
      <div id="swatch-preview" class="swatch-paper" data-medium="${state.selectedMedium}" role="img" aria-label="${labelForMedium(state.selectedMedium)} sample stroke">
        <span class="swatch-label" id="swatch-caption">${descriptions[state.selectedMedium]}</span>
      </div>
      <p class="soft-note" id="medium-status" aria-live="polite">${labelForMedium(state.selectedMedium)} sample selected.</p>
    </article>
    <article class="paper-panel">
      <p class="panel-kicker">COSMETIC SHELF</p>
      <div class="list-row"><span class="list-icon" aria-hidden="true">✧</span><div><strong>Wet Wash</strong><span>Banner pattern concept · preview only</span></div></div>
      <div class="list-row"><span class="list-icon" aria-hidden="true">〰</span><div><strong>Charcoal</strong><span>Line appearance concept · preview only</span></div></div>
    </article>
  </section>`;
}

function folioMarkup() {
  return `<section class="screen-view" aria-labelledby="screen-title">
    ${heading("Folio", "Your record, keepsakes and account settings.", "THE PLAYER'S BOOK")}
    <article class="paper-panel">
      <p class="panel-kicker">PLAYER RECORD</p>
      <h3 class="panel-title">The Painter</h3>
      <p class="panel-copy">A local concept identity. Account linking and recovery are not connected in this prototype.</p>
    </article>
    <article class="paper-panel">
      <div class="list-row"><span class="list-icon" aria-hidden="true">✦</span><div><strong>Awards</strong><span>Milestone badges and match keepsakes.</span></div></div>
      <div class="list-row"><span class="list-icon" aria-hidden="true">⚙</span><div><strong>Settings</strong><span>Display, sound and accessibility preferences.</span></div></div>
      <div class="list-row"><span class="list-icon" aria-hidden="true">▣</span><div><strong>Account & recovery</strong><span>Placeholder only · no credentials or recovery codes stored.</span></div></div>
    </article>
  </section>`;
}

export function renderScreen(state) {
  if (state.section === "battle") return battleMarkup(state);
  if (state.section === "army") return armyMarkup();
  if (state.section === "road") return roadMarkup();
  if (state.section === "studio") return studioMarkup(state);
  return folioMarkup();
}

export function mountPrototype(doc = document) {
  const content = doc.getElementById("screen-content");
  const status = doc.getElementById("status-message");
  const dock = doc.getElementById("main-dock");
  if (!content || !status || !dock) return null;

  let state = createInitialState();

  const render = () => {
    content.innerHTML = renderScreen(state);
    status.textContent = state.notice;
    dock.querySelectorAll("[data-destination]").forEach((button) => {
      if (button.dataset.destination === state.section) {
        button.setAttribute("aria-current", "page");
      } else {
        button.removeAttribute("aria-current");
      }
    });
    const battle = dock.querySelector('[data-action="battle"]');
    if (battle) {
      const label = battleActionLabel(state);
      battle.setAttribute("aria-label", label);
      const labelNode = battle.querySelector(".dock-label");
      if (labelNode) labelNode.textContent = label;
    }
  };

  dock.addEventListener("click", (event) => {
    const destinationButton = event.target.closest("[data-destination]");
    const actionButton = event.target.closest("[data-action]");
    if (destinationButton) {
      state = transitionState(state, { type: "NAVIGATE", destination: destinationButton.dataset.destination });
      render();
      return;
    }
    if (actionButton?.dataset.action === "battle") {
      state = transitionState(state, { type: "BATTLE" });
      render();
    }
  });

  content.addEventListener("click", (event) => {
    const actionButton = event.target.closest("[data-action]");
    const mediumButton = event.target.closest("[data-medium]");
    if (actionButton?.dataset.action === "complete-tutorial") {
      state = transitionState(state, { type: "COMPLETE_TUTORIAL" });
      render();
      return;
    }
    if (actionButton?.dataset.action === "start-campaign") {
      state = transitionState(state, { type: "START_CAMPAIGN" });
      render();
      return;
    }
    if (actionButton?.dataset.action === "complete-match") {
      state = transitionState(state, { type: "COMPLETE_MATCH" });
      render();
      return;
    }
    if (mediumButton) {
      state = transitionState(state, { type: "SELECT_MEDIUM", medium: mediumButton.dataset.medium });
      render();
    }
  });

  render();
  return {
    getState: () => state,
    dispatch: (action) => {
      state = transitionState(state, action);
      render();
      return state;
    }
  };
}

if (typeof document !== "undefined") {
  mountPrototype(document);
}
