# Fluid performance and input-pacing design tickets

**Prepared:** 2026-12-31  
**Source:** Owner-supplied DeepSeek proposal covering fixed-step pacing, coalesced input, stroke smoothing, hit-testing, adaptive quality, lifecycle handling, OffscreenCanvas, backend selection, memory reuse, prediction and diagnostics.  
**Status:** Easel design/source-reconciliation pack. These tickets are proposals, not runtime assignments or approved implementation.  
**Runtime owner:** Ship Claude unless the project owner explicitly reassigns an exact task in EASEL-2.

## Source reconciliation and design direction

The proposal's overall direction—vanilla JavaScript, Canvas/WebGL, small modules, no build step or new dependency—is compatible with the current game architecture. The supplied snippets are not drop-in patches, however. Several capabilities already exist, and a few proposed APIs conflict with the current renderer.

### What current source already does

- `docs/game/frame.js` clamps elapsed frame time to 50 ms, but it advances `phase` and calls `FLOW.frame(dt,...)` with variable `dt`. It does not use a fixed-step accumulator or render interpolation.
- `docs/ink-flow/grid.js` owns one global `FLOW` with a preallocated 64×80 grid. `docs/ink-flow/step.js` advances its fields using the supplied `dt`; `docs/ink-flow/glue-frame.js` calls `FLOW.step(dt)` and uploads the displacement texture.
- `docs/game/ink.js` already consumes `getCoalescedEvents()` for real pointer samples and `getPredictedEvents()` for a visual-only predicted tip. Predicted points are not sent as authoritative orders.
- `docs/game/live.js` renders the wet stroke on a separate live canvas and includes the predicted tip while the pointer is down.
- `docs/game/trails-smooth.js` already smooths battle paths for presentation by filtering and subdividing points. This is not the same as changing the authoritative command path.
- `docs/game/pick.js` maps CSS client coordinates through the displayed mesh and then calls `FLOW.unwarp()`. It does not hit-test in backing-store pixels.
- `docs/game/gl2d.js` already provides a Canvas 2D fallback for startup WebGL failure, shader-link failure and upload failure, and listens for `webglcontextlost`.
- `docs/game/files.js` is the explicit script loader. New modules must be registered there in dependency order; do not assume a bundler or dynamic import.
- The fluid solver already preallocates its typed-array fields. A broad object-pool / ImageData rewrite is not justified without profiling.

### Corrections to DeepSeek's sample design

1. The live renderer currently requests **WebGL 1** via `getContext('webgl')`, not WebGL 2. A backend probe must preserve the existing fallback and must not try to acquire 2D and WebGL contexts sequentially from the same canvas: the first successful context request fixes that canvas's context type.
2. The proposed worker design is not a simple canvas transfer. The current FLOW solver updates typed arrays on the main thread and uploads a displacement texture into the existing WebGL context. Moving only the solver would require a defined message/buffer ownership and upload protocol; transferring the visible game canvas would also conflict with the current WebGL presentation path.
3. `FLOW` is a global module system with a fixed grid and loader order. Do not assume `FLOW.resize(grid, ...)`, `FLOW.iterations`, `FLOW.draw(ctx, alpha)` or a renderer constructor exists.
4. The proposal's 120 Hz simulation rate is a hypothesis, not a verified solver requirement. Establish a baseline and test numerical behavior before fixing the rate.
5. The `draw(dt, alpha)` interpolation API is not sufficient by itself. The renderer needs previous/current state buffers or another defined interpolation source. Copying the full fluid displacement field every simulation step may add meaningful memory bandwidth and CPU cost.
6. Input coalescing and predicted pointer positions are already present. Preserve the rule that predicted samples are visual-only and never enter the submitted order path.
7. The proposed universal 44px hit-target guarantee needs to distinguish UI controls from battlefield geometry. Expanding squad/objective hit regions can change targeting semantics; keep that separate from CSS/DPR coordinate correctness.

## Tickets

### FP-01 — Establish frame-time and simulation baseline

**Priority:** P1 · **Depends on:** none

Before changing the clock or quality settings, measure the current game on representative 60 Hz and high-refresh displays, including a constrained mobile device.

- Record display frame interval, main-thread frame cost, FLOW awake/idle state, simulation step cost, texture upload cost and missed-frame frequency.
- Separate simulation work from rendering, DOM refresh, WebGL upload and live-stroke drawing.
- Include planning, active pointer drawing, battle playback, idle/home and result states.
- Define a repeatable diagnostic scenario and a small set of budgets; do not use user-agent/device-name guesses as performance evidence.
- Coordinate device measurements with Ship's EAS-025 and fade tuning with EAS-031; do not duplicate or overwrite those tickets.

**Acceptance:** a before-change baseline with device/browser, viewport, refresh rate where known, test scenario, sample duration, percentile frame costs and evidence. Clearly label headless measurements versus physical-device measurements.

### FP-02 — Fixed-step FLOW simulation clock

**Priority:** P1 · **Depends on:** FP-01

Replace variable-`dt` FLOW stepping with a bounded fixed-step accumulator only if the baseline confirms frame-rate-dependent behavior or numerical instability.

- Keep wall-clock animation and simulation time distinct.
- Select and document the simulation step from solver tests; 1/120 s is a candidate, not a requirement.
- Bound catch-up work per display frame and define how excess backlog is discarded or carried without a spiral of death.
- On a long stall, hidden tab or resume, reset the clock baseline so elapsed background time is not simulated as a burst.
- Preserve reduced-motion behavior, battle timing, playback clock semantics and current result-screen settling behavior.
- Keep the existing `FLOW.step(dt)` contract unless the source change proves a different API is needed.

**Acceptance:** deterministic clock tests for 30/60/90/120 Hz input schedules, long-frame stalls and pause/resume; solver output remains bounded and visually equivalent within documented tolerances. No combat, replay or order timing changes.

### FP-03 — Define a safe render-interpolation contract

**Priority:** P2 · **Depends on:** FP-02

Investigate whether interpolation materially improves visible cloth/water motion between simulation ticks.

- Identify exactly which state is interpolated: mesh/page transform, displacement field, or another render-only representation.
- Define previous/current buffer ownership and memory cost before adding copies.
- Interpolate only presentation state; never interpolate authoritative order points, pointer hit-tests or server payloads.
- Avoid a full-grid copy every simulation tick unless profiling shows the cost is acceptable.
- Ensure interpolation alpha is clamped and reset cleanly after hidden-tab resume, resize and context recovery.

**Acceptance:** side-by-side 60/120 Hz capture or a reproducible visual comparison; measured CPU/memory cost; no hit-test drift and no visible discontinuity on resume. If no material improvement is demonstrated, close as not needed.

### FP-04 — Harden the existing pointer-sample pipeline

**Priority:** P1 · **Depends on:** none

Improve the existing input path in `docs/game/ink.js` rather than introducing a duplicate `input-coalesce.js`.

- Preserve `getCoalescedEvents()` with the current-event fallback.
- Preserve `getPredictedEvents()` as a transient visual tip only; never append predicted points to the command or send them to the server.
- Verify pointer capture/cancel, pointer identity, pen lift, final pointer-up sample, short-stroke rollback and fast gaps.
- Bound sample growth and define behavior for unusually large coalesced batches.
- Test mouse, touch and stylus where available; do not assume pressure support or stable pressure values across devices.
- Measure end-to-end pointer-to-live-ink latency before tuning prediction lookahead.

**Acceptance:** tests or a repeatable harness proving no lost final point, no cross-pointer contamination, no predicted point in submitted orders, and stable stroke continuity under fast/coalesced movement. Physical stylus/touch evidence is reported separately.

### FP-05 — Separate stroke appearance smoothing from command geometry

**Priority:** P2 · **Depends on:** FP-04

Review whether the current presentation smoothing in `docs/game/trails-smooth.js` and live drawing needs improvement.

- Keep the raw accepted point sequence as the source for command semantics unless the owner approves a rules change.
- Any Catmull–Rom, pressure taper or resampling must be presentation-only by default.
- Prevent spline overshoot around sharp turns, loops, endpoints and objective boundaries.
- Use pressure only when supported and normalized; provide a stable fallback for mouse/touch.
- Avoid changing Attack/Defense side classification, objective selection, path pace or server payloads.

**Acceptance:** visual comparisons for sharp turns, loops, short strokes and long strokes; source-level confirmation that authoritative order points and rule outcomes are unchanged.

### FP-06 — Audit DPR, zoom and battlefield hit-test accuracy

**Priority:** P1 · **Depends on:** none

Validate the existing coordinate transform in `docs/game/pick.js`, `frame.js` and `FLOW.unwarp()`; do not replace it with a second coordinate system without evidence.

- Test CSS coordinates across DPR 1, 1.5, 2 and supported browser zoom levels.
- Test portrait/landscape resize, viewport changes, page zoom and external-display DPR changes where available.
- Verify mesh inversion when the page is displaced and the flat-sheet fast path when `amp` is zero.
- Measure objective/squad hit accuracy separately from UI control target size.
- Any touch-target expansion must be limited to explicitly defined UI controls and must not silently enlarge battlefield target geometry.

**Acceptance:** coordinate round-trip tests with known points and a device/viewport matrix; no systematic drift or wrong-object selection. Physical-device results are labeled separately.

### FP-07 — Add explicit tab and graphics lifecycle handling

**Priority:** P1 · **Depends on:** FP-02

Audit and specify lifecycle behavior for hidden tabs, window blur/focus, page visibility, resize and WebGL context loss/restoration.

- Stop or suspend simulation work while hidden; reset timing on resume.
- Avoid duplicate animation loops or duplicate event listeners after repeated resume.
- Preserve the existing Canvas 2D fallback behavior in `docs/game/gl2d.js`.
- Handle context loss without leaving stale overlays or accepting input against a non-rendering canvas.
- Define whether context restoration recreates the WebGL resources or leaves the safe 2D fallback active.
- Do not pause network/gameplay authority or change online match semantics merely because the local tab is hidden.

**Acceptance:** repeatable hide/show and context-loss tests; no dt burst, runaway rAF loop, duplicate callbacks, stale visual layer or lost input mapping. State clearly which context-loss scenarios can be automated and which require browser/device validation.

### FP-08 — Introduce measured adaptive quality controls

**Priority:** P2 · **Depends on:** FP-01

Design a conservative quality controller based on measured frame cost, not device sniffing.

- First identify safe runtime quality knobs that actually exist. The current FLOW grid is fixed at 64×80 and has no verified `resize()` or `iterations` property.
- Consider independently adjustable mesh density, DPR cap, decorative effects, texture-update cadence or solver resolution only after proving each knob can be changed without corrupting buffers or pointer mapping.
- Use rolling samples, hysteresis and slow recovery to avoid tier oscillation.
- Keep user-visible quality and reduced-motion settings authoritative; automatic tuning must not override accessibility preferences.
- Do not resize the FLOW grid until all dependent typed arrays, masks, textures and sampling functions have a tested reinitialization path.

**Acceptance:** synthetic frame-cost tests for downgrade/recovery hysteresis; no oscillation; measured improvement on constrained hardware; no visual, coordinate or accessibility regression.

### FP-09 — Profile allocations before adding memory pools

**Priority:** P2 · **Depends on:** FP-01

Audit allocations in the hot path before adding a general `memory-guard.js`.

- Inspect per-frame mesh construction in `docs/game/mesh.js`, frame rendering, live stroke drawing and FLOW texture updates.
- Record allocation/GC evidence where browser tooling supports it.
- Reuse typed arrays and buffers only where lifetime and ownership are clear.
- Do not pool short-lived objects speculatively or introduce a fixed-capacity stroke buffer that can silently truncate legitimate user input.
- Avoid per-frame string construction and repeated large array copies where profiling identifies a real cost.

**Acceptance:** before/after allocation and frame-time evidence; bounded behavior for long strokes; no dropped samples, stale buffer references or memory growth.

### FP-10 — Add opt-in performance diagnostics

**Priority:** P2 · **Depends on:** FP-01

Provide a small development-only overlay or console diagnostics path for frame pacing and quality investigations.

- Show measured frame interval/cost, FLOW awake state and step cost, DPR, backend/fallback state, current quality controls and dropped/capped catch-up steps where applicable.
- Enable only through an explicit development flag such as `?debug=1`; do not expose by default in production.
- Avoid collecting or transmitting telemetry; diagnostics stay local.
- Ensure the overlay does not intercept pointer input, alter layout or contaminate performance measurements.
- Provide a clean destroy/disable path.

**Acceptance:** overlay can be toggled, reports values that match instrumented counters, does not intercept gameplay input, and is absent by default.

### FP-11 — Evaluate worker and graphics-backend options without replacing the renderer

**Priority:** P3 · **Depends on:** FP-01

Treat OffscreenCanvas/worker execution and WebGL backend selection as feasibility studies, not immediate modules to ship.

- Map the current ownership of FLOW typed arrays, the displacement texture, WebGL context, visible canvas and pointer events.
- Estimate worker message/transfer cost and define buffer ownership before writing a worker.
- Do not transfer the visible game canvas; it already owns the current WebGL presentation context.
- Confirm browser support empirically and preserve the existing 2D fallback.
- The current renderer uses WebGL 1. Do not claim WebGL 2 selection without a tested renderer implementation.
- Never request 2D and WebGL contexts from the same canvas as a sequential capability probe.

**Acceptance:** a short feasibility report with measured or bounded transfer costs, browser support matrix, failure behavior, fallback plan and a go/no-go recommendation. No worker or backend rewrite without owner approval.

## Dependency and implementation order

1. FP-01 baseline and profiling.
2. FP-02 fixed-step clock, if the baseline warrants it.
3. FP-03 interpolation only if it produces a measurable visual gain.
4. FP-04 input-path tests and hardening; FP-05 presentation-only smoothing.
5. FP-06 coordinate/hit-test audit.
6. FP-07 lifecycle and context recovery.
7. FP-08 adaptive quality after real controls are identified.
8. FP-09 allocation work only where profiling points to a bottleneck.
9. FP-10 opt-in diagnostics to support the above.
10. FP-11 worker/backend feasibility study; implementation is a separate owner decision.

## Existing Ship work and non-duplication

- **EAS-016** remains open and owns the current Ink Flow / water integration review and reuse plan. Coordinate any FLOW changes with Ship and avoid replacing the existing solver.
- **EAS-025 / EAS-026** remain open Ship work for squad wakes and order-lock ink surge; EAS-025 explicitly asks for frame-time measurement on a phone. FP-01 should provide shared performance evidence, not duplicate visual effects.
- **EAS-027** is marked closed by the owner as pushed in Ship's latest ticket-check report; preserve the existing river/flow geometry and do not reopen it as part of this performance pass.
- **EAS-031** is marked closed with no fade change: Ship's report says nothing calls the fade path. The source call-graph check in the FP-01 protocol is consistent with that status. Do not retune fade constants under FP-01.
- Existing pointer coalescing/prediction, live-canvas rendering, hit-test unwarping and Canvas 2D fallback are source assets to preserve.

Latest Ink-Skirmish main head at this companion update: `e91af531ebc0ca3a1ef1b2ae929ee8a8bbbb406e`. The newest commits since runtime code commit `e5076385e070273e3fe0174c54716ed70a1ef926` are queue/Easel documentation changes; the frame/flow source inspected for this pack remains at that runtime code revision.

## Ownership and validation boundary

Easel owns these design tickets and source-grounded acceptance criteria. Ship Claude retains runtime implementation and tests. No runtime path is assigned to ChatGPT by this pack. No runtime files were changed, and no automated tests, browser runs or physical-device checks were performed while creating these tickets.


## FP-01 execution protocol and solver-activation gate

Use the companion [FP-01 baseline measurement protocol](FP-01-BASELINE-MEASUREMENT-PROTOCOL.md) before proposing a clock or renderer change.

Use the companion [FP-01 DevTools measurement harness and run sheet](FP-01-DEVTOOLS-MEASUREMENT-HARNESS.md) to collect temporary in-page counters without adding runtime modules. It measures the named game frame callback, `FLOW.frame()`, `FLOW.step()` and eligible 64×80 FLOW texture-upload submissions; it restores wrappers with `__inkFP01.stop()` or a page reload.

**Additional current-source finding:** `FLOW.step(dt)` is reached from `FLOW.animate()` only while `FLOW.awake` is true; `FLOW.splat()` sets that flag. In inspected runtime code, `FLOW.hand()` is defined but has no visible call site in the game loader/init path, `FLOW.kick()` is defined without a runtime caller, and `FLOW.watch()` is currently a no-op. Therefore the normal-play activation of the 64×80 solver must be measured, not assumed. Shader-time water/cloth motion can still occur with the solver asleep.

**Priority gate:** if ordinary gameplay records no `FLOW.step()` calls, do not implement FP-02 as a claimed player-facing smoothness fix. Report the solver as dormant in those paths; any activation of the solver is a separate product/runtime decision. An explicit development-only `FLOW.splat()` stress run may measure worst-case cost, but it is not live-game performance evidence.

**Source snapshot:** current runtime branch was rechecked at main head `eb7dcee211814ce2c33284da47553b4c8403a8b3`; that head's newest commit changes Easel documentation only. The latest runtime code commit remains `e5076385e070273e3fe0174c54716ed70a1ef926`.
