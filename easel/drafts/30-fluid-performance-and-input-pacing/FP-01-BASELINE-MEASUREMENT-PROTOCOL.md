# FP-01 — Frame-time and FLOW baseline measurement protocol

**Parent:** [FP-01 in the fluid performance ticket pack](FLUID-PERFORMANCE-DESIGN-TICKETS.md#fp-01--establish-frame-time-and-simulation-baseline)  
**Prepared:** 2026-12-31  
**Status:** Easel measurement protocol for Ship review; no runtime implementation assigned.  
**Source inspected:** current Ink-Skirmish `main` head `eb7dcee211814ce2c33284da47553b4c8403a8b3`; latest runtime code commit `e5076385e070273e3fe0174c54716ed70a1ef926`. The newest main commit after that is Easel-only documentation/review work. Runtime files were verified from current `main`.

## 1. Purpose and stop/go gate

Do not start by changing the clock, adding a quality tier or moving the solver into a worker. First establish which work actually runs during ordinary play and what consumes the frame budget.

The baseline must answer four questions:

1. How much time is spent per display frame, and how often does the page miss its observed refresh cadence?
2. Which parts of the callback consume CPU time: page rendering, pointer/live-stroke work, FLOW stepping, texture upload, mesh generation or draw submission?
3. Does the 64×80 FLOW solver actually step during normal game states, or is the visible water/cloth motion primarily shader-time animation?
4. Does the result justify FP-02 fixed-step work, or should the team leave the clock alone and address a different measured bottleneck?

**Stop/go rule:** if the live build records zero `FLOW.step()` calls in all ordinary gameplay scenarios, do not treat fixed-step FLOW simulation as a player-facing P1 fix. Record that the solver is dormant in those paths and decide separately whether activating it is an owner-approved feature. A controlled solver stress run may still measure its theoretical cost, but it is not evidence of current gameplay load.

## 2. Source facts to verify in the run

The source currently shows:

- `docs/game/init.js` calls `FLOW.mount()` once, then starts the recurring `requestAnimationFrame(frame)` loop.
- `docs/game/frame.js` clamps elapsed time to 50 ms, calls `FLOW.watch()` and `FLOW.frame(dt, ...)`, builds the mesh, uploads its vertex buffer and submits the WebGL draw.
- `docs/ink-flow/glue-frame.js` calls `FLOW.step(dt)` and uploads the small displacement texture only when `F.awake` is true. It updates shader uniforms even when the solver is asleep.
- `docs/ink-flow/splat.js` is what sets `FLOW.awake=true`.
- `docs/ink-flow/hand.js` defines `FLOW.hand()`, which would call `FLOW.splat()` while the result page is dragged. The inspected runtime has no visible call to `FLOW.hand()`; `init.js` calls `FLOW.mount()`, not `FLOW.hand()`.
- `FLOW.kick()` is defined in `hand.js`, but no runtime call site was found.
- `docs/ink-flow/reveal.js` currently defines `FLOW.watch=()=>{}`.
- `docs/game/ink.js` already handles coalesced real pointer samples and a predicted visual tip. It does not use those predicted points as submitted order points.
- `docs/game/gl2d.js` contains the existing Canvas 2D fallback. The main renderer in `docs/game/cloth-gl.js` requests WebGL 1 with `getContext('webgl')`.

This makes the solver's real-game activation uncertain and likely dormant in the currently inspected gameplay paths. The measurement must confirm with counters rather than treating static source search as proof of runtime execution.

## 3. Run conditions

For each capture, record:

- Runtime commit SHA and URL/build origin.
- Device model/class, OS version, browser/version and whether the run is physical hardware, browser emulation or headless.
- Viewport CSS dimensions, device-pixel ratio, browser zoom and orientation.
- Display refresh rate, if independently known; do not infer it from the browser's reported frame rate.
- Battery/low-power mode, thermal state if visible, and whether the device was charging.
- Reduced-motion preference, Pixi wash state, and whether the WebGL or Canvas fallback is active.
- Network state only where a CDN-loaded layer affects readiness; begin timing after required resources finish loading.

Use the same runtime commit and settings across compared trials. Let the page warm for 10 seconds, then collect at least 60 seconds per scenario. Repeat each scenario three times where practical. Do not mix headless/emulated results with physical-device results in one average.

## 4. Scenarios

### A. Home / lobby idle

Hold the page without interaction for 60 seconds.

Purpose: measure the ordinary animation loop and Ink Tides repaint cadence separately from FLOW solver cost.

Record whether `tides.moving()` is true, how often `tides.frame()` runs, and whether the source canvas is repainted/uploaded. Do not attribute Ink Tides rendering to the FLOW solver.

### B. Planning idle

Enter Plan and do not draw for 60 seconds.

Purpose: measure the steady game mesh, shader-time animation and idle FLOW overhead.

Record `FLOW.awake`, the count of `FLOW.step()` calls and displacement texture uploads. Confirm whether the renderer is WebGL 1 or the existing 2D fallback.

### C. Planning stroke

Draw the same repeatable long loop and diagonal path in three separate trials. Use a physical stylus/touch device for the device run; use a scripted or mouse path only for a separately labeled desktop run.

Purpose: measure pointer-to-live-ink response, live canvas drawing, coalesced sample volume and order-update work.

Record real pointer events, coalesced sample counts, accepted path point counts, predicted-tip usage, live-render work and any visible gaps. Confirm that prediction remains visual-only and is not serialized into order points. Do not let a different stroke geometry contaminate repeated comparisons.

### D. Battle / Radio playback

Run the same local or test match and record the same playback interval.

Purpose: measure battle refresh, map mesh, order/trail drawing, spotlight/radio updates and any Pixi layer cost.

Record the Pixi wash as loaded/visible/disabled and keep that setting identical across compared runs. Do not infer simulation workload from visual water movement alone: the shader time uniform can animate while `FLOW.awake` is false.

### E. Result screen idle

Leave the result page untouched for 60 seconds.

Purpose: confirm the page is stable, whether playback has stopped, and whether any FLOW solver work persists after battle.

Record whether `FLOW.awake` remains set and whether `FLOW.step()` or displacement uploads continue.

### F. Controlled FLOW stress run (separate, optional)

Only if scenarios A–E show no live solver steps, use a temporary development-only harness or console action to issue one known `FLOW.splat()` into the existing grid and observe the awake interval.

- Do not add a production UI, automatic kick or permanent activation.
- Do not invoke `FLOW.hand()` by changing runtime source as part of FP-01.
- Capture the solver step count, time inside `FLOW.step()`, displacement texture upload time and settle duration.
- Reset/reload after the run and confirm the ordinary scenarios remain unchanged.

Label this as a controlled stress test, never as normal gameplay evidence.

## 5. Metrics and interpretation

Capture at minimum:

| Metric | Definition | Why it matters |
|---|---|---|
| rAF interval | Time between successive animation callbacks | Actual delivered cadence; distinguish 60/90/120 Hz. |
| Frame gap percentiles | p50, p95, p99 and maximum rAF interval | Exposes stutter hidden by average FPS. |
| Main-thread frame cost | Time spent in measured callback work | Estimates how much of each display budget is used by JS/DOM work. |
| `FLOW.step()` count and cost | Calls per second; total and p95 duration when called | Confirms whether the solver is active and expensive. |
| Displacement texture uploads | Count and CPU submission duration | Separates upload frequency from simulation cost. |
| Mesh / GL submission cost | Mesh build, vertex-buffer upload and draw submission durations | Identifies non-FLOW work in the core renderer. |
| Live input cost | Pointer handler and live-canvas draw duration | Measures the quill path independently of battle rendering. |
| Long tasks / memory hints | Long-task entries and heap trend where supported | Indicates blocking and possible allocation pressure; not proof of GC by itself. |
| GPU timing, where supported | Disjoint timer-query result for WebGL 1, if available and valid | Distinguishes GPU execution from JS command-submission time. |

At the observed display refresh rate, calculate the nominal frame budget as `1000 / refreshHz` ms. For example, 60 Hz is about 16.67 ms and 120 Hz about 8.33 ms. This is a reference budget, not an automatic pass/fail threshold.

Do not use average FPS alone. Report both frame-interval distribution and the measured main-thread work. A quick `drawElements()` call duration measures CPU submission, not necessarily GPU completion. If a valid GPU timer query is unavailable, state that GPU execution time was not measured.

A browser's long-task API detects long main-thread tasks, but it cannot by itself identify garbage collection. Do not call every pause a GC pause.

## 6. Instrumentation constraints

Prefer browser performance tooling and a temporary development-only harness. If wrappers/counters are used:

- Wrap existing functions without changing their behavior or call order.
- Count `FLOW.step()` invocations and measure only when it is actually called.
- Measure `FLOW.frame()` separately from `FLOW.step()`; the former is called from the outer frame loop even when the solver is asleep.
- Time `gl.texImage2D` submission separately for the FLOW displacement texture where possible; do not conflate it with the page source-canvas upload.
- Keep the diagnostic observer outside the game layout and pointer path.
- Do not transmit metrics or capture user/account identifiers.
- Remove temporary instrumentation before any production commit unless the project owner separately approves a dev-only diagnostic feature.

Avoid adding a permanent `dev-overlay.js` until the baseline proves it is needed. A diagnostic overlay can itself alter frame timing.

## 7. Required report

Return one table per tested device/environment with:

- Scenario and run number.
- Environment details listed in Section 3.
- Refresh rate / expected frame budget, if known.
- rAF p50/p95/p99/max intervals.
- Main-thread frame-work p50/p95/max.
- `FLOW.awake` observation and `FLOW.step()` count.
- `FLOW.step()` cost and texture upload count/cost, if nonzero.
- Mesh/GL submission cost and input/live-render cost where captured.
- Long tasks, memory trend and valid GPU timing result, if available.
- Any visible stutter/input lag and the matching timestamp in the capture.
- Limitations: headless vs physical, unavailable GPU timers, missing refresh-rate measurement, or uncontrolled thermal/power state.

Conclude with one of these outcomes:

1. **No clock change justified:** solver is dormant or not a measured bottleneck; leave FP-02/03 queued pending an owner-approved need.
2. **Solver clock issue observed:** show the rate-dependent numerical/visual difference and recommend a bounded fixed-step experiment under a separate scoped task.
3. **Different bottleneck observed:** identify it with measurements and update the ticket priority before implementation.

## 8. Scope and ownership

This protocol adds no runtime assignment. Easel owns the document. Ship Claude retains all runtime code, test and profiling-harness work unless the project owner explicitly assigns a new task in EASEL-2 with an exact runtime path allowlist, owner, tests and coordination notice.

No runtime files or settings were changed in preparing this protocol. No measurement, browser run, device test or performance claim is made by Easel here.
