# Waterline cue system — source map and reuse recommendation

**Review date:** 2026-12-30  
**Status:** Source-aligned design note; no runtime changes or product decisions.  
**Design / coordination owner:** Easel / ChatGPT. **Runtime owner:** Ship Claude for unassigned work.  
**Runtime baseline:** Ink-Skirmish `main` at `b787b2092951d570f99e90f0c4c2383868432eb3`.

## Decision

**Do not add the proposed `docs/water/cues.js` as a new presentation system.** The current game already implements the core sequence that proposal describes, using its established canvas renderer and match-time clock:

- the current objective is spotlighted;
- ink drops converge and bloom;
- sparks and a capture flag appear;
- an explicit result plaque identifies the spot state;
- after a short read period, the plaque becomes a persistent name-and-result marker.

The existing implementation also has a rendered front line and a `YOU · ATTACK/GUARD` tag. Re-creating these as absolute-positioned DOM overlays would duplicate existing functions and introduce coordinate, resize, layering, accessibility and replay-timing problems.

The new batch is therefore best treated as a **reuse and visual-verification proposal**, not a request to ship another cues module. If a real visual gap is found, improve the owning existing renderer rather than introducing a parallel system.

## Existing implementation map

| Proposed feature | Existing source / behavior | Disposition |
|---|---|---|
| Spotlight on resolving objective | `docs/game/battle-story.js` calls `spotlight(x,y,g)`; `docs/game/battle-spotlight.js` draws the radial veil and brass progress ring. | Reuse. Verify contrast and focus timing; no second DOM spotlight. |
| Capture drop / soak / sparks / flag | `docs/game/sfl.js` calls `capture(...)`; `docs/game/sfc.js` animates the drop, persistent stain and droplets; `docs/game/sfx.js` adds capture sparks and a flag. | Reuse and inspect as one pipeline. Do not add a second capture plaque/flag animation. |
| Temporary plaque → persistent tag | `docs/game/sfl.js`: before resolution it draws the spot name; after resolution it displays a 132×44 result plaque for the first 1,400ms; after that it draws `nameTag()` with spot name and `Captured`, `Lost`, `Held` or `Contested`. | Already implemented. Compare the actual result states at phone sizes before proposing copy/style changes. |
| Ink burst | `docs/game/battle-story.js` calls `InkBurst.draw()`; `docs/game/burst.js` computes particles from age, color and seed and suppresses them when `calm` is on. | Reuse. Keep effects tied to match time for replay/pause/speed behavior. |
| Camera nudge | `docs/game/burst.js` has `camShake(t,step)`, limited to a 420ms window, radio state and non-calm mode. | Reuse only if visual/device review finds it insufficient. Do not add body-wide CSS shake or an independent hit-stop timer. |
| Persistent front line | `docs/game/fronts.js` draws the original and current front from `battle.took` and attacking progress. | Reuse. The proposed `renderFrontLine()` would be a second line representation. |
| Followed-squad marker | `docs/game/battle.js` calls `youTag(...you)`; `docs/game/battle-crumple.js` renders `YOU · ATTACK/GUARD` beside the followed token. | Reuse. The proposed `setFollowTag()` should not create a second tag. |
| Sound on lock / battle / result | `docs/sound/core.js`, `fx.js`, `battle.js`, `lock.js`, and `sound.js` share `window.SND`, one master gain and the persisted `inkMuted` preference. The public `Sound` wrapper exposes the current sound API. | No second AudioContext or direct connection to destination. Any additional capture cue needs an explicit mix review through the shared engine. |
| Banner identity | `docs/banner/data.js` owns `window.BN` and the current config; `wallet.js` accepts server wallet/banner state; `pane-chips.js` owns semantic choice buttons. | Map to the existing BN model. Do not introduce an independent banner object/store without a migration and ownership decision. |
| XP / coins / awards / next unlock | Existing wallet and award UI are fed through `BN.setWallet()`; `pane-awards.js` and `pane-next.js` render the server-provided shop, ownership and achievement state. | Do not add local `Meta` as a second progression authority. Current register identifies the economy as server-owned. |
| Pointer / keyboard input | `docs/game/tap.js` routes pointer-down through `pick()`; `docs/game/pick.js` converts screen points through the existing cloth/Flow mapping; `hud-keys.js` scopes arrow/Escape handling to the HUD. | Preserve current input ownership. Do not add a document-wide Enter/Space/arrows interceptor. |
| Canvas fallback controls | Current Banner choices are real DOM buttons mounted through `Banner.mount($('#opts'), ...)`. | Native DOM is already the accessible fallback. Do not replace it with canvas-drawn controls and invisible mirrors. |

## Match-time sequence and ownership

The current battle path is already age-driven:

1. `drawStrokes()` in `docs/game/strokes.js` calls `drawBattle()`.
2. `drawBattle()` in `docs/game/battle.js` draws the tide/front and squad/order layers, then calls `spotLabel()` for each objective and `drawStory()` for the active narration and result sequence.
3. `spotLabel()` in `docs/game/sfl.js` derives each objective's local age from the battle clock and calls `capture()`.
4. `capture()` in `docs/game/sfc.js` paints the objective's capture/hold animation; its helper calls in `docs/game/sfx.js` draw sparks and a flag.
5. `drawStory()` in `docs/game/battle-story.js` spotlights the active objective, displays a concise per-side outcome summary, and calls the seeded particle burst.
6. Once the local result age passes 1,400ms, the temporary plaque is replaced with the persistent label.

The key design constraint is that these effects are drawn from the same battle state and match-time value as the replay. Avoid separate `setTimeout()` sequences, `performance.now()` animation timelines or DOM elements positioned with raw spot coordinates; they can drift from playback, view transforms, resizing and the scaled 720×1070 sheet coordinate system.

### Existing reduced-motion behavior

The game uses the existing `calm` state rather than the proposed parallel `MOTION` module:

- `capture()` uses an immediate settled age when calm is enabled, so the stain/flag state remains visible without the approach animation.
- `spotlight()` still draws a static state cue.
- `InkBurst.draw()` and `camShake()` return without motion under calm.
- squad movement/duel helpers have their own calm branches.

This is a source observation, not a complete accessibility certification. A visual pass should check that calm still communicates the objective outcome clearly and that no motion remains in these paths.

## Reconciliation of the new batch

### Keep as design intentions

- A readable, persistent capture outcome after the transient moment.
- Different visual intensity for a hold, a contested objective, a capture and a match win.
- Match-time synchronization so playback speed, pause and replay remain coherent.
- Silent hover/focus and meaningful, non-repetitive sound.
- Keyboard/touch parity and concise screen-reader announcements.

### Do not duplicate

- A new `cues.js` plaque/tag/front-line/follow-tag layer.
- A new `juice.js` scheduler with its own timer, camera transform or hit-stop.
- A new `audio-stems.js` context/master path.
- A local `Meta` wallet/XP/achievement store.
- A parallel `banner-store.js` disconnected from `window.BN`.
- Pure-canvas control rendering while the real Banner already has semantic DOM controls.

### Requires a separate owner decision

- Whether a continuous music bed is a desired product feature; the current system is synthesized SFX, not a music bed.
- Whether a scout tip is desirable, what observable game signal it estimates, and what accuracy/decoy distribution is fair. The supplied function does not currently implement meaningful probability: its “correct” and “incorrect” branches sample identically.
- Whether any new tactical information or progression award is introduced. This note does not approve new mechanics, rewards, currencies, unlocks or hidden-information disclosure.

## Visual verification plan before any runtime polish

This note is not a visual acceptance report. Use the following checks against the current live game before changing an existing effect:

| Scenario | What to inspect | Required outcome |
|---|---|---|
| Hold / no capture | Quiet ripple and held result | No false ownership or capture flag. |
| One-side capture | Drop → stain/sparks/flag → persistent result tag | Outcome readable; marker remains after the short animation. |
| Contested / both sides | Two-color swirl and contested label | Neither side appears to own the objective. |
| Three objectives resolving in sequence | Spotlight and story summary follow Ridge → Bridge → Village | Active objective is obvious without hiding other objective labels. |
| Calm / reduced motion | All results remain legible | No bursts, shake or breathing animation; static state remains explicit. |
| Replay pause / speed change | Timing of labels, spotlights, capture and particles | Effects remain aligned with the battle clock and do not run ahead while paused. |
| 320×568 and 390×844 portrait; 568×320 and 844×390 landscape | Plaque/tag clipping, overlap with spot rings, story card and HUD | Full objective name and outcome remain legible; no essential cue depends on hover. |

**Specific source-level review target:** both `docs/game/b0.js` and `docs/game/sfc.js` contain capture/flag-related drawing. Their exact placement and visual relationship should be checked in the running game before either is changed. This source review does not label the two layers a defect; it records a place where a visual check can prevent adding yet another duplicate.

## Acceptance criteria for a future Ship task

A runtime task should be opened only after the visual checks identify a specific gap and the owner accepts the proposed correction. The task should then:

- name the existing function and exact file to change;
- preserve the current canvas coordinate transform and battle-clock timing;
- reuse `calm` and shared `SND` / `Sound` ownership;
- preserve all spot outcomes, hidden-information rules, replay/pause/speed semantics and screen-reader status;
- demonstrate no duplicate front line, plaque, follow tag, capture flag or sound;
- include automated checks where state/timing permits and screenshots or video for the four viewport sizes;
- distinguish headless browser evidence from real-device, assistive-technology and human-playtest evidence.

## Source and coordination evidence

The current inspected runtime baseline is `b787b2092951d570f99e90f0c4c2383868432eb3`. The immediately preceding Ship commit changed the PIXI wash result-state visibility and Units `aria-expanded` support; its Ship report records server/easel test runs and one 390×844 headless Quick Play match, with physical phone and real-screen-reader tests still open. Those changes do not overlap the capture/render paths listed above.

Relevant current source blob SHAs:

- `docs/game/battle.js`: `9b8e75d127589f12513aa66e547932e4991def7c`
- `docs/game/battle-story.js`: `ce7526bb7ec5481de836b0392dcecce515b5e6b9`
- `docs/game/battle-spotlight.js`: `af8a40a27472de0efe09126943f97f218b2e9fd8`
- `docs/game/sfl.js`: `73da8c0a2dd1502adb20092ee83b076ee447ac16`
- `docs/game/sfc.js`: `3ca4c7de345c488e75039dcd2997ead299e47e06`
- `docs/game/sfx.js`: `06aa0caca9246746d0c91542f0a36336064603c7`
- `docs/game/b0.js`: `e5f326514c4a5a19bd0093045b5761e02407dbdf`
- `docs/game/burst.js`: `ac4b93d8065df0bd0a10f5bcd0f394bc58b4582c`
- `docs/game/fronts.js`: inspected on the same runtime `main` baseline.
- `docs/game/battle-crumple.js`: `6a3d613031398e61f0783e6add0d6af6300acc56`
- `docs/sound/fx.js`: `1287f2edbc920a439406b78716dae541d051f38f` (current `SND` effects)
- `docs/banner/data.js`: `041599b62c00e9d64587ce8fe69f2b8038cf89fb`
- `docs/banner/wallet.js`: `0f570593e3b7bfc8194ffd843258f59898aab6ea`
- `docs/game/tap.js`: `3eaf9626c33322ce5ad4f2ffe7bcd11addec599d`
- `docs/game/pick.js`: `0a68399709dd0679b2146766504d1a2495c1c547`

Ship coordination check: current Ship queue still does not list this Waterline module batch; current open PR is the contributor/safety entry-points PR #4. The old `spotlight-resolving-spot` branch is an ancestor of current `main` (zero commits ahead), not an active divergence. No runtime assignment is made by this source-map document.

## Validation performed

Read-only source inspection and GitHub coordination check. No user-supplied modules were installed or executed. No runtime, server, tests, assets, settings, production data or deployment files were changed. No live browser, screenshot, phone, screen-reader or human-playtest verification was performed.
