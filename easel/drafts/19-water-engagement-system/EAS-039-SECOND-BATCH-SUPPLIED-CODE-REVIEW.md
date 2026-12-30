# EAS-035–039 — Review of the second supplied Waterline module batch

**Review date:** 2026-12-30  
**Status:** Source review; supplied modules are **not ready to install**.  
**Design / review owner:** Easel / ChatGPT. **Runtime owner:** Ship Claude unless a separate exact-path assignment is recorded in EASEL-2.  
**Scope:** Review of the supplied juice, cues, audio stems, meta progression, banner persistence, input, scout, canvas fallback, testing, and Banner wiring snippets. No runtime code or product rules are changed or approved.

## Executive disposition

The batch sketches several useful player-facing systems: stronger but tiered event feedback, persistent capture markers, adaptive music, cosmetic progression, identity persistence, keyboard/gamepad alternatives, and soft scout hints. The concepts should be separated and validated rather than installed as one feature bundle.

The current code is not a coherent drop-in set. It assumes ES modules while the game is loaded as ordered classic scripts and exposes shared globals; it introduces a second audio engine; it contains reduced-motion and accessibility gaps; and it wires placeholder selectors and callbacks that do not exist in the live Banner path.

**Do not copy these snippets into `docs/` as written.** The recommended disposition is:

1. Keep the cue hierarchy and accessibility goals as design concepts.
2. Treat meta progression and scout accuracy as owner decisions requiring explicit rules.
3. Rework juice, cues, audio and input against the existing frame, sound and DOM contracts.
4. Keep canvas controls out of the runtime until there is a demonstrated need; preserve native semantic controls.
5. Do not create a new runtime assignment implicitly. Ship Claude retains unassigned runtime work.

## Current source baseline checked

- Ink-Skirmish `main`: `ed6c3d6639ecbf7f039a05fc8b7b60edfd53ccf7`.
- Ink-Drafts `main` before this review: `e9e79fa1701a48eb4ef9697f0055e8f5b083d76c`.
- Ship queue `quality/easel/TICKETS.md` still lists the existing EAS/Ship items; this module batch is not a runtime ticket in that queue.
- The only open runtime PR found was PR #4, the contributor/safety entry-points change. The visible branch list contained the existing strategy, fog, campaign and community branches; no branch for this module batch was present.
- Current frame loop remains in `docs/game/frame.js`: it ticks Playback, refreshes dirty state, updates Live, calls `FLOW.watch()` and `FLOW.frame(dt,...)`, draws the mesh, and schedules the next animation frame.
- Existing sound core owns `window.SND`, its AudioContext and master GainNode, and the persisted `inkMuted` preference. `window.Sound` exposes unlock, mute and sound actions.

This is a read-only source/coordination check. It does not establish whether Ship has uncommitted local work.

## Module-by-module findings

### 1. `juice.js` — useful tier concept; implementation is incomplete

- The tier table names channels that are not implemented: `pulse`, `nudge` as a target channel, `plaque`, `sweep`, and `swell`. The `opts` argument is unused.
- The animation calls on `target.animate()` are not guarded by `MOTION.reduced`. The reduced-motion guard only blocks hit-stop and camera nudge, so capture/hover/order-lock target animations can still run.
- The `hover` tier plays an SFX. That conflicts with the existing Waterline policy: no hover/focus audio; reserve sound for meaningful state changes.
- `nudge()` animates `document.body` and mutates a global custom property, but there is no demonstrated camera transform owner or cleanup coordination. Multiple nudges can race their timeouts and remove a newer effect's property.
- Hit-stop is only a timestamp. Nothing in the current frame loop reads `isStopped()`; no renderer or solver is paused. If integrated, pausing paint as well as simulation could also suppress important status/UI updates.
- The API should accept an explicit event context and return/cancel an effect handle if overlapping events need deterministic cleanup. It should not directly own global RAF timing.

**Recommendation:** define a small event-to-feedback matrix first. Use CSS/WAAPI only for the specific event targets, honor reduced motion at the single effect entry point, keep hover silent, and coordinate any simulation pause with the existing frame owner rather than adding a second loop.

### 2. `cues.js` — persistent visual cues are promising; timing and motion are inconsistent

- `MUTE` is not an audio-mute flag: it snapshots `prefers-reduced-motion` at module load. Its name and behavior are misleading, and it does not react to preference changes.
- `showPlaque()` suppresses its own WAAPI animation when reduced motion is requested, then calls `juice('capture', el)`. The current juice code still animates the target even under reduced motion. It also plays a capture sound without checking the existing shared mute state directly.
- Every plaque is marked `role="status"` and `aria-live="polite"`. A sequence of many spots can create repeated competing announcements. A single persistent status region should announce meaningful aggregate/progression text, while decorative plaques should be hidden from the accessibility tree.
- `resolveSpots()` schedules uncancellable recursive timeouts. There is no completion/cancel handle, no guard for removed layers, and no protection against starting overlapping sequences.
- `renderFrontLine()` appends a new line on every call and provides no update/removal API. Repeated state refreshes can accumulate duplicate DOM nodes.
- Coordinates are assumed to be CSS pixels relative to an absolutely positioned layer, but the contract does not specify layer positioning, clipping, resize behavior or coordinate conversion.
- The plaque is removed after 900ms while the tag is created after `intervalMs`; callers need a defined sequence contract, not two unrelated timers.
- `setFollowTag()` positions one label, but does not define what happens when the followed squad disappears, changes layer, or is occluded.

**Recommendation:** make the front line and follow tag persistent keyed nodes that update in place; expose cancellation for sequences; separate visual-only overlays from one concise live-region announcement; and make reduced motion affect all animation paths consistently. Keep the captured tag as the durable state cue.

### 3. `audio-stems.js` — reject the separate audio context as proposed

- Constructing AudioContext at module evaluation can fail or create a context before a user gesture, and it is not aligned with the existing `SND` owner.
- The new master connects directly to `ctx.destination`, bypassing `SND.master` and `Sound.setMuted()`. It can therefore continue playing while the game's existing mute preference is enabled.
- The sample loader is external and no stem assets, licensing, format, loading budget or fallback are supplied. The example Banner code creates a new AudioContext per fetched file to decode samples, compounding context ownership.
- `startMusic()` is not concurrency-safe: two calls before the first completes can create duplicate graphs and sources. It sets `started=true` even if every loader call returns null.
- Gain nodes are created for all stems, but missing buffers still leave silent gains. There is no source registry, stop/dispose path, visibility handling, or context-close lifecycle.
- `duck()` schedules a restore using a timeout without cancelling or composing overlapping ducks. An earlier restore can undo a later, stronger duck. The restore also assumes a fixed -4dB master baseline and can overwrite a concurrent master-volume change.
- `criticalCue()` invokes the callback immediately and does not await or coordinate its duration; its ducking is not guaranteed to cover the audible cue.
- The example call passes a second `{ once: true }` argument, but `startMusic(loader)` accepts only the loader and ignores that option.
- There is no evidence that a continuous music bed is approved. Existing EAS-037 calls for silence around hover/focus and a mix review before adding new sound layers.

**Recommendation:** keep adaptive music as a separate product/audio design proposal until the owner approves a music bed and supplies licensed assets. If approved, route all audio through one shared context/master/mute owner, add a single user-gesture unlock path, define lifecycle and overlap-safe ducking, and test with the existing SFX mix before integration.

### 4. `meta.js` — progression is a product system, not just storage plumbing

- XP thresholds, coins, level cadence, banner/skin unlock order and award conditions are unapproved game-economy decisions. The code must not make them live by virtue of being supplied.
- `applyResult()` mutates state directly and assumes `result.coins` and `result.xp` are valid finite non-negative numbers. Missing values produce `NaN`; negative values can reduce balances.
- Persisted JSON is shallow-merged with defaults but not schema-validated. Malformed types (for example, strings instead of arrays or a non-numeric level) can break later methods or corrupt progression.
- Award conditions inspect the current `result`, not a cumulative career record. That may be correct for match-local thresholds such as `matches >= 1`, but labels such as “Top Brush” and “Full Page” imply cumulative totals. The intended semantics need to be specified.
- `beforeAwards` assumes `s.awards` is an array. Existing persisted values are not normalized or deduplicated.
- There is no idempotency key or match identifier. Replaying or submitting the same result twice can grant XP/coins twice.
- There is no explicit maximum level policy, reset/migration strategy, cross-tab synchronization, account reconciliation, or server-authoritative policy. LocalStorage alone is not a secure economy or anti-cheat boundary.
- `nextUnlock()` and `waterline()` return useful UI data, but do not establish what a player sees at max level or how skipped thresholds are surfaced.

**Recommendation:** do not implement the wallet/XP economy until the project owner approves a written progression table and data semantics. Then validate and normalize storage, make result application idempotent, define lifetime versus match-local award criteria, and decide whether progress is local-only or server-authoritative. Keep cosmetic-only unlocks as the initial constraint if that is the approved design.

### 5. `banner-store.js` — persistence is straightforward but unvalidated and disconnected

- `loadBanner()` shallow-merges arbitrary persisted JSON. Color, pattern, emblem and owner values are not validated or normalized.
- `bannerToCss()` interpolates stored color text directly into CSS. Treat localStorage as untrusted input: accept only a strict color format or a controlled palette token, and whitelist pattern identifiers.
- `saveBanner()` persists independently of the current Banner pane state. The supplied wiring applies a banner once to a guessed `#nameplate` selector but does not connect selection changes, account identity, sync or restoration.
- The store's color/pattern/emblem model does not match the game's existing Banner option data contract automatically. A mapping and migration policy are required.
- The default color is a tactical red; this should not silently redefine the visual separation between neutral water/material and team ink.

**Recommendation:** map this proposal onto the actual Banner data model before deciding whether a second store is needed. Prefer the existing settings/state owner if one already persists these selections. Validate values and keep neutral material colors separate from team identity.

### 6. `input.js` — good ergonomics goals; keyboard and gamepad behavior needs redesign

- `TwoStepSelect.attach(document)` installs a global keydown handler. Enter/Space can be intercepted while typing in inputs or activating existing buttons; arrow keys can conflict with normal focus/navigation. It does not call `preventDefault()` selectively or scope itself to an active game interaction mode.
- The listener does not return a detach function. There is no AbortSignal or lifecycle cleanup.
- Pressing Enter/Space while a selection is active places onto the current event target, even if it is the same element or not a valid destination. Focus is not moved to the picked item or candidate destinations, and the class does not define roving focus or target eligibility.
- The gamepad poll runs continuously and only returns a RAF cancellation callback. It does not handle visibility suspension, focus ownership, gamepad disconnect/reconnect state, multiple controllers, or a stable input mapping contract.
- The sample `onConfirm: () => document.activeElement?.click?.()` is a generic click relay, not a safe mapping to game actions. The B button dispatches a synthetic Escape event to the whole document rather than cancelling a known active selection.
- `auditTouchTargets()` enforces 44px in both dimensions. That is a reasonable project ergonomics target, but it should be labelled as a project target rather than the WCAG 2.2 AA minimum (which is generally 24 CSS px with defined exceptions). The audit also omits some interactive patterns and does not report computed target spacing/overlap.
- `inThumbZone()` describes broad screen-edge bands, not a validated thumb reach model; the top band is not generally a safe thumb zone on phones.

**Recommendation:** retain two-step selection as an interaction design goal, but scope keyboard commands to an explicit game interaction mode and preserve native control behavior. Provide focus movement, destination validation, cancellation, and detach. Make gamepad actions call the same command layer as keyboard/touch; suspend polling when the page is hidden or the game does not own focus. Keep 44px as the preferred touch target where layout permits.

### 7. `scout.js` — currently not probabilistic

- Both sides of the `correct ? ... : ...` expression select a random candidate in exactly the same way. The `correct` variable changes `isCorrect` and `confidence`, but it does not change the selected spot. Therefore the generated tip has no meaningful accuracy model.
- `bias` is unused. There is no true target distribution, decoy distribution, or definition of what “correct” means.
- An empty or missing `candidates` array throws when accessing `spot.id`. Accuracy is not clamped to [0,1], and invalid seeds are not normalized beyond the bitwise conversion.
- The comment says “deterministic-ish” but defaulting seed to Date.now() makes repeated calls non-reproducible unless the match/replay seed is explicitly supplied and stored.
- The phrase is probabilistic in tone, but no confidence calibration or explanation is defined. Exposing `isCorrect` to UI or replay logs could also leak the hidden truth to the player.

**Recommendation:** define the game-state signal the scout is estimating, then choose a true candidate according to that signal and a separate decoy distribution for incorrect tips. Clamp accuracy, handle empty inputs, make the seed explicit for replay, and do not expose hidden correctness to player-facing code. This is a gameplay-information/balance decision for the owner.

### 8. `canvas-controls-fallback.js` — not a valid fallback yet

- `import { TIDE } from '../ink-tides/pixel.js'` cannot resolve: the current Tides files use shared globals and do not export a named `TIDE` binding.
- The call `TIDE.pixel(x, y, time, {})` repeats the incorrect signature described in the earlier Waterline review. The live function takes normalized coordinates, time, progress, front position, spin, fibre, and pixel coordinates; the fourth object is not a theme argument.
- The visually hidden mirror is positioned far off-screen. It is technically focusable but keyboard focus may move to an invisible location with no visible focus indication. This is not a usable keyboard fallback.
- Canvas pointer activation updates the Map but does not update the mirrored checkbox's `checked` state. The two representations can diverge.
- The mirror's buttons trigger `onChange` and paint but do not synchronize the visible state for toggles; the canvas path and semantic path are not equivalent.
- The canvas hit layout uses `canvas.clientWidth` while hit testing maps into backing-store coordinates. It does not account for CSS/backing-store scaling consistently, device pixel ratio, resize, or a canvas whose intrinsic dimensions differ from its CSS dimensions.
- The controls are stacked without overflow/scroll behavior or a documented minimum canvas size. A short viewport can place controls outside the canvas.
- No focus, hover, pressed, disabled, pointer-cancel, keyboard-navigation, or screen-reader state is rendered. There is no cleanup for the canvas listener, and the returned destroy method removes only the mirror.
- A semantic DOM fallback should not be hidden if it is the only usable interaction path. Native visible DOM buttons/inputs are safer and simpler than drawing controls and trying to mirror them.

**Recommendation:** do not build this fallback as pure canvas. Use the existing native DOM controls as the fallback and treat canvas as decorative only. If a canvas-only control surface is ever required, it needs a complete focus model and a bidirectionally synchronized semantic interface, followed by keyboard and assistive-technology testing.

### 9. `testing.js` — smoke test is too narrow and imports incompatible modules

- It imports `palette.js`, `themes.js` and `input.js` as ESM modules, which do not match the current classic-script runtime contract.
- The tests cover only theme palette checks, a subset of touch targets, and one reduced-motion dataset flag. They do not test the modules in this batch: idempotent progression, storage corruption, banner validation, scout accuracy, cue cancellation/cleanup, audio mute/overlap, gamepad lifecycle, focus behavior, or reduced-motion effects.
- `auditTouchTargets()` only inspects selected element names/roles and does not establish that every pointer action has a keyboard equivalent.
- The reduced-motion check assumes `document.documentElement.dataset.reducedMotion` is maintained and correct; it does not verify actual animations are suppressed or update when the preference changes.
- `console.table()` is useful for a manual devtools report but is not a test-runner assertion or CI failure contract.

**Recommendation:** split pure deterministic tests from browser integration tests. Add unit tests for state validation/idempotency and scout distributions; DOM tests for focus, live regions and cancellation; and browser/device checks for gamepad, touch, reduced motion, audio mute and resize. Keep the test runner aligned with the project's actual loader/build conventions.

### 10. Banner wiring — not connected to the live app

- The live entry point calls `Banner.mount($('opts'), {send:tx,onchange:refresh})`; the proposed code instead assumes a `#nameplate` and `#btn-start` that have not been established as live elements.
- The game loads ordered classic scripts and exposes `window.Banner`, `window.Sound`, `window.SND` and other globals. The proposed static imports are not supported by the current loading path.
- `new Meta()` is unused; no result path calls `applyResult()`, and no UI consumes the waterline, next unlock or award output.
- `TwoStepSelect` is attached to the whole document, and its `onPlace` is a placeholder comment. This does not implement a game order or reuse the existing command pipeline.
- The gamepad callback synthesizes a generic click/Escape rather than routing into the game's active command state.
- `makeScoutTip`, `renderScoutTip`, `resolveSpots`, `renderFrontLine` and `setFollowTag` are imported but not used in the shown wiring.
- The stem loader fetches guessed `/assets/audio/*.ogg` paths, but no assets are included or verified. It creates a new AudioContext for each decode call and passes an ignored second argument to `startMusic()`.
- The `beforeunload` handler cleans up only the gamepad RAF; it does not detach the document key listener, cancel cues, stop audio sources or remove effect nodes.

**Recommendation:** remove this monolithic wiring example. Each feature needs a defined owner and integration point in the existing Banner/game lifecycle. Do not add unused imports, guessed selectors, placeholder callbacks or guessed asset paths to production code.

## Cross-cutting design and acceptance requirements

Any future implementation should demonstrate all of the following before it is called ready:

- [ ] Uses the actual runtime loading convention and current public globals; no unsupported ESM imports.
- [ ] No duplicate RAF loop or second Flow lifecycle; any hit-stop is coordinated with the existing frame owner.
- [ ] Reduced-motion preference is read and updated centrally; every WAAPI/CSS effect follows it.
- [ ] Hover and focus remain silent; all meaningful audio respects the existing master mute and unlock.
- [ ] Audio uses the existing shared context/master, has overlap-safe ducking, and has explicit stop/dispose behavior.
- [ ] Cue sequences are cancellable, update persistent nodes instead of accumulating them, and provide one coherent screen-reader announcement.
- [ ] Keyboard commands are scoped to game interaction, preserve native controls, move focus visibly, validate destinations, and have cleanup.
- [ ] Gamepad actions use the same command layer as other input and stop polling when inactive.
- [ ] Canvas fallback preserves visible semantic DOM and bidirectional state; no inaccessible off-screen-only controls.
- [ ] Progression inputs are validated, result application is idempotent, storage is migrated safely, and product rules are owner-approved.
- [ ] Scout accuracy is grounded in a real target/decoy distribution and reproducible match seed.
- [ ] Contrast, touch targets, reduced motion, audio mute, storage corruption, resize and cleanup are tested in the project's test conventions.
- [ ] Browser, physical-device, assistive-technology and human-playtest evidence are reported separately.

## Recommended sequence

1. **Owner decisions first:** approve or reject a continuous music bed, progression/economy rules, scout information model, and whether 44px is a project-wide target.
2. **Interaction foundation:** define one input command layer and scoped two-step selection; preserve the existing DOM controls.
3. **Cue foundation:** implement durable keyed overlays and one announcement path; add cancellation and reduced-motion behavior.
4. **Juice pass:** only after event hierarchy is agreed, map events to small, non-overlapping visual effects. Keep hover silent and hit-stop optional.
5. **Audio integration:** only after owner approval and asset/licensing review; integrate with the shared SND graph.
6. **Persistence:** validate banner values and define whether existing Banner state already owns persistence. Design progression storage only after economy approval.
7. **Scout:** specify the signal, candidate distributions and replay seed before coding.
8. **Testing:** add unit/browser checks for each accepted module; do not use one broad smoke script as a substitute for targeted evidence.

## Validation performed

Read-only source and coordination review against the current visible GitHub state, including the live frame loop, sound core/API, Banner mount contract and Ship queue. No supplied code was installed, executed or committed to the runtime repository. No runtime files, tests, UI, sound, settings, production data or deployment were changed. No browser, device, assistive-technology or human-playtest validation is claimed.
