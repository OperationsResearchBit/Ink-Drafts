# EAS-035–038 — Review of the supplied Waterline implementation modules

**Review date:** 2026-12-30  
**Status:** Source review committed; supplied code is **not ready to drop into the runtime as written**.  
**Design / review owner:** Easel / ChatGPT. **Runtime owner:** Ship Claude.  
**Scope:** Review only. No runtime assignment, code integration, or product approval is made by this document.

## Executive disposition

The proposal contains useful product ideas: a depth-based neutral-water palette, explicit contrast checks, named water conditions, reduced-motion handling, and restrained visual acknowledgement. It also combines those ideas with API and architecture assumptions that do not match Ink Skirmish's current source.

Do **not** copy the supplied snippets directly into docs/. The main blockers are:

1. The snippets use ES-module imports/exports, while the game currently loads ordered classic scripts using document.write() and shared globals.
2. The proposed Tides call does not match TIDE.pixel() or InkTides.create(); the current code would feed an options object into the progress parameter and leave later numeric arguments undefined.
3. The proposed Flow calls do not match FLOW.step, FLOW.splat, or FLOW.unwarp; the game already owns the solver lifecycle in its main frame loop.
4. HTML-in-Canvas is now a real Chrome feature, but the snippet's target controls are not descendants of its canvas, and the individual controls passed to drawElementImage() are not marked drawable.
5. A second AudioContext bypasses the existing SND.master, inkMuted preference, and sound hierarchy.
6. Hover/focus audio and suppressing the focus outline conflict with EAS-035 / EAS-037 and accessibility requirements.
7. The proposed #ink-controls and #options-pane wiring does not match the current Banner DOM and mount path.

The safe next step is a source-aligned design pilot, not a wholesale module drop.

## Current source contract

Latest inspected Ink-Skirmish main: ed6c3d6639ecbf7f039a05fc8b7b60edfd53ccf7.

| Current path | Actual contract |
|---|---|
| docs/game/boot.js | Loads files.js, units and extras through classic script tags written with document.write(). |
| docs/game/files.js | Establishes script order. Tides and Flow are loaded as global-script files, not ESM imports. |
| docs/ink-tides/noise.js | Creates window.TIDE; exports no named module bindings. |
| docs/ink-tides/pixel.js | Adds TIDE.pixel(u,v,t,p,fa,spin,fib,x,y); it returns the red/blue/violet team-ink pixel, not a configurable neutral water pixel. |
| docs/ink-tides/ink-tides.js | Exposes window.InkTides.create({w,h,reducedMotion}); the renderer calls TIDE.pixel() with all nine arguments internally. |
| docs/ink-flow/splat.js | FLOW.splat(ax,ay,bx,by,vx,vy,r=.07); coordinates are normalized sheet coordinates and velocity/radius are additional arguments. |
| docs/ink-flow/step.js | FLOW.step(dt) accepts only dt; it does not consume theme objects, strength, vorticity or settle coefficients. |
| docs/ink-flow/hand.js | FLOW.unwarp(p) accepts a two-element point array. It is used by the game's sheet hit-testing path. |
| docs/game/init.js / frame.js | Calls FLOW.mount() once, then FLOW.watch() and FLOW.frame(dt,on) inside the game's existing animation loop. |
| docs/banner/mount.js | BN.mount(parent, options) builds the Banner panes under the supplied parent. |
| docs/game/init.js | Calls Banner.mount($('opts'), {send:tx,onchange:refresh}). The live root is #opts, not #options-pane. |
| docs/banner/pane-chips.js | Creates real semantic buttons dynamically for color, pattern, emblem and skin choices; each button has aria-pressed state. |
| docs/banner/banner.js | Exposes the public window.Banner API; it is not an ESM module. |
| docs/sound/core.js / sound.js | Own one shared window.SND AudioContext/master gain and persisted inkMuted state; window.Sound exposes the public API. |

## Module-by-module verdict

### 1. palette.js — useful starting point; contrast audit is incomplete

The role-based palette is a good direction and preserves the principle that red/blue are tactical inks rather than water colors. The relative-luminance calculation should use the current WCAG sRGB breakpoint of 0.04045, not the older 0.03928 value. The numerical difference is small, but the current formula should match the current reference.

I recalculated the proposed theme text roles against their own surface colors:

| Theme | Primary | Secondary | Muted | Faint |
|---|---:|---:|---:|---:|
| Tide | 15.03:1 | 8.53:1 | **4.20:1** | **2.32:1** |
| Deep | 12.98:1 | 9.07:1 | 4.89:1 | **2.76:1** |
| Rain | 14.91:1 | 7.65:1 | **3.67:1** | **2.07:1** |
| High Contrast | 21.00:1 | 17.40:1 | 12.63:1 | 7.46:1 |

The proposed audit checks textMuted at only 3:1 and omits textFaint. Under the usual WCAG AA text thresholds, normal text requires 4.5:1; 3:1 is the exception for large-scale text. Essential non-text UI boundaries and states have their own 3:1 requirement. Therefore Tide and Rain's textMuted values fail if used for normal-size text, and textFaint is not safe for ordinary text in any of the first three themes. Treat faint as decorative only, or darken it and audit every actual foreground/background pair.

The function also audits only the base palette, not the palettes inside THEMES. A useful test should iterate every theme, all text roles, each surface on which the role is used, and essential non-text controls. The rim/mid check should be explicitly classified as a non-text boundary check.

### 2. themes.js — concept is usable; engine fields are currently unsupported

Named water conditions can organize design intent, but the runtime has no consumer for the proposed strength, vorticity, settle, grain, vein or swirl configuration object.

- FLOW.step(dt) accepts one argument. Passing theme.flow as a second argument does not tune the solver; its implementation uses internal constants.
- The solver's settle state is an internal boolean, not a numeric damping parameter.
- No vorticity-confinement setting is exposed by the current Flow code.
- TIDE.pixel() has no wash configuration argument. Its palette constants are the live red/blue/violet team colors.
- resolveTheme() reads media preference values only when called. It does not itself subscribe to later changes or integrate the result with the game's existing calm state.
- The high-contrast branch returns the shared THEMES.highContrast object directly; avoid exposing mutable shared theme objects to runtime consumers.

Keep these objects as design tokens until a specific painter and preference owner are selected. Do not pass them into Flow or Tides as though those APIs already support them.

### 3. controls-canvas.js — do not use as written

There are several independent blockers.

**Module loading:** import { TIDE } and import { FLOW } cannot resolve from the current source files; neither exports those bindings. The game uses global window.TIDE, window.InkTides, window.FLOW, window.BN, and window.Banner populated by ordered classic scripts.

**Tides signature:** the call TIDE.pixel(x,y,t,theme.wash) is incompatible. The actual function requires normalized u,v, time, progress, front position, spin, fibre, and pixel x,y. The options object lands in the progress slot, and the rest of the values are missing. Use the existing InkTides.create() public renderer only for its existing team-ink effect; do not reinterpret it as a water painter.

**Flow signature and lifecycle:** the pointer handler passes four pixel-coordinate arguments to a seven-argument normalized-coordinate stroke function. FLOW.splat() would interpret them as ax,ay,bx,by and receive no velocity. FLOW.unwarp() expects one array, not two numbers. FLOW.step(dt, theme.flow) does not accept the theme argument, and scheduling another RAF loop would duplicate the solver's existing lifecycle. Flow is coupled to the game's cloth/map coordinate system, not a local mask for Banner controls.

**HTML-in-Canvas structure:** the API itself is real: Chrome 157 shipped HTML-in-Canvas in stable. However, each element passed to drawElementImage() must be a drawable element in the DOM subtree of a canvas opted in with content="drawable". This snippet takes container as an external element and marks the container—not the individual queried controls—as drawable. It does not make the existing Options panel a descendant of the canvas. The current Banner tree is mounted beneath #opts, outside the main canvas path.

**Interaction model:** do not manually relay click with elementFromPoint() and .click() as a replacement for real input. A correctly structured HTML-in-Canvas subtree is intended to preserve the DOM's interaction/accessibility relationship. Keep a separate visible semantic DOM fallback for browsers without support. Do not apply Flow warping to control hit targets.

**Rendering cost:** a new full-size ImageData allocation plus a per-pixel Tides call every animation frame is a much larger workload than the existing 120×150 offscreen Tides renderer. No measurement supports the mobile-performance guarantee. If a decorative wash is needed, pre-render/cache it and update only when the material state changes.

### 4. audio.js — reject the second audio engine

The game already owns an AudioContext, shared master gain, user-gesture unlock, and persisted inkMuted preference. The proposed file creates a second context at module evaluation, connects directly to ctx.destination, and bypasses SND.master and Sound.setMuted(). It can therefore play while the game's mute setting is on. Its duckMusic() function is only a stub and there is no music gain node in the current implementation.

Any future sound should be added to the existing SND / Sound layer and reviewed against EAS-037's event hierarchy. Do not add hover or focus sounds. EAS-037 explicitly puts silence around hover/focus and reserves stronger sounds for meaningful state changes.

### 5. micro-interactions.js — redesign the interaction policy

The proposal plays a ripple on pointer entry and a splat on every pointer down. That conflicts with the Waterline design: no hover/focus audio, no sound on every incidental interaction, and no repeated cosmetic feedback that competes with tactical events.

The focus handler explicitly sets outline: none. That can remove the reliable keyboard focus indicator, while a transient drop-shadow is not an acceptable substitute for a persistent, high-contrast focus-visible state. Keep the focus ring/edge crisp, do not suppress browser focus without an equally robust replacement, honor reduced motion, and avoid a visual effect that changes layout or hit geometry.

The safe first pass is CSS state styling on the existing semantic buttons: hover (where available), :active, :focus-visible, [aria-pressed="true"], and :disabled. Use short visual acknowledgement only; no new sound trigger is needed for every state.

### 6. reduced-motion.js — do not create a parallel motion system

The current game already has a calm state, a reduced-motion check in Ink Tides creation, and CSS reduced-motion handling. The proposed MOTION object is not connected to those consumers. Its dataset flags are not initialized on first load, and its change listeners do not update an already-created Tides instance or the existing frame loop.

First reconcile the current calm flag with prefers-reduced-motion and the existing settings UI. Define a single source of truth and test preference changes after page load. High contrast is a separate app-wide gap from motion; it should not be claimed complete just because a media query value is stored in a new object.

### 7. Banner wiring and HTML changes — selectors do not match the app

The actual entry point calls Banner.mount($('opts'), {send:tx,onchange:refresh}). BN.mount() creates the current play, banner, army, awards and account panes. The color, pattern, emblem and skin choices are created as real buttons by pane-chips.js.

The proposal's #ink-controls and #options-pane selectors are not part of that mount contract. It also duplicates the same wiring / reduced-motion / audio / micro-interaction snippets later in the message; keep one canonical file per module if this is revised.

## HTML-in-Canvas platform clarification

The earlier EAS-035 note correctly warned that this is not a cross-browser baseline Canvas feature, but its wording can be read as though the API does not exist. That is now out of date as a platform availability statement: Chrome 157 shipped HTML-in-Canvas in stable (Chrome Developers, 26 October 2026). The WICG explainer describes the required canvas subtree and drawable-element model. This does not make the supplied Banner integration correct or imply universal browser support.

A future experiment must:
- feature-detect the actual API;
- put the renderable semantic subtree inside the opted-in canvas and mark every element passed to drawElementImage() as drawable;
- preserve an ordinary DOM fallback for unsupported browsers;
- validate native input, focus, accessibility tree, resize/scroll, clipping, and touch behavior on Chrome Android as well as desktop;
- avoid manually forwarding click events or attaching Flow to the controls.

References:
- [Chrome Developers — HTML-in-Canvas in Chrome 157](https://developer.chrome.com/blog/html-in-canvas)
- [WICG — HTML-in-Canvas explainer](https://wicg.github.io/html-in-canvas/)
- [W3C — WCAG 2.1 contrast minimum](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum)
- [W3C — WCAG 2.2 non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast)

## Recommended implementation sequence

1. **Palette / contrast first:** correct the sRGB breakpoint; audit every theme and real text/background pairing; classify decorative faint text; add automated checks.
2. **Native DOM material pass:** apply neutral-water CSS tokens and crisp pressed/focus/selected/disabled states to the actual Banner controls. Keep DOM semantics and existing target sizes.
3. **Optional HTML-in-Canvas spike only after layout design:** prove a minimal Chrome 157 example in an isolated preview before considering any runtime integration. Maintain the native DOM fallback; do not add Flow.
4. **Motion reconciliation:** trace the existing calm state and current reduced-motion paths before adding a unified preference module.
5. **Audio last:** retain the shared sound engine and mute master. Add no hover/focus sounds; perform a mix review before new triggers.
6. **Runtime handoff:** Ship Claude owns any implementation and tests unless a specific file-level reassignment is explicitly recorded in EASEL-2.md.

## Acceptance evidence for any future runtime work

- [ ] Every palette/theme text role meets the correct threshold on its actual surface, with automated ratio output.
- [ ] Existing Banner button names, keyboard activation, aria-pressed, disabled state and visible :focus-visible remain intact.
- [ ] No second RAF loop, full-canvas per-frame Tides allocation, or duplicate Flow solver is introduced.
- [ ] The standard DOM fallback remains usable without HTML-in-Canvas support.
- [ ] Any HTML-in-Canvas experiment verifies that the controls are actual drawable descendants of the opted-in canvas.
- [ ] Reduced motion is verified after load and when the preference changes; high contrast is tested separately.
- [ ] All sounds respect the existing master mute and user-gesture unlock.
- [ ] Check 320×568, 390×844, 568×320 and 844×390; report headless, real-device and human tests separately.

**Validation performed for this review:** source inspection and standalone contrast calculations only. No user-supplied module was installed or executed; no runtime files, tests, UI, sound, loader, or production configuration were changed.
