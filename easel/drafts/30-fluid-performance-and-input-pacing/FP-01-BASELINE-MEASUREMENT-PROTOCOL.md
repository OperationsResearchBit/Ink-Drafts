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

## 9. Ship EAS-039 frame-gap probe — integration and measurement boundary

**Review date:** 2026-12-31. **Ink-Skirmish main checked:** 9172c9792612d0da8e34a6c92eb0e80856ed7bd3. **No runtime assignment is created by this review.**

Ship's latest main includes EAS-039 artifacts:
- `quality/easel/SHIP-EAS-039.md` describes a phone-oriented frame-gap display, enabled by `?perf=1` after copying the probe into `docs/game/` and loading it through `extra-files.js`.
- `quality/easel/perf-probe.js` currently exists under `quality/easel/`, not under the runtime loader directory.
- The current `docs/game/extra-files.js` list does not include `perf-probe.js`. The probe is therefore **not integrated into the game build** at the inspected main head. Do not tell a tester that `?perf=1` is available in the live build until Ship confirms the file has been copied/loaded and the target build is deployed.
- There is a readiness-list discrepancy: `quality/easel/TICKETS.md` labels EAS-039 “ready, `?perf=1`”, while the latest `quality/easel/READY.md` lists EAS-037 and EAS-029 only. Treat READY as the current handoff list; ask Ship to reconcile the ticket index before any integration.

### What the probe actually measures

The probe samples the timestamp passed to successive `requestAnimationFrame` callbacks. It collects 120 intervals, sorts each batch, and displays the upper-middle sample as “frame” and the sample at index 113 as “slow”. That second value is approximately the 95th percentile of that 120-value batch.

It is a lightweight **frame-cadence proxy**, not a full performance profile:
- It does not measure execution time inside the game's `frame(now)` callback.
- It does not measure FLOW adapter/solver calls, solver cost, texture-upload cost, pointer-handler cost, paint completion, GPU completion or contact-to-visible-pixel latency.
- It reports neither p99 nor maximum interval, run metadata, nor an exportable sample series.
- Intervals of 1,000 ms or more are omitted from the batch; the timestamp is still reset. Long pauses/background throttling can therefore disappear from the displayed “slow” percentile rather than being reported as a separate pause.
- A 120-interval batch represents roughly 2 seconds at 60 callbacks/second or 1 second at 120 callbacks/second. The displayed value is a short batch, not a full 60-second run distribution.
- The fixed overlay is pointer-transparent, but still adds a DOM element and paint work. Its observer effect has not been measured.

Do not interpret the rAF interval as a guaranteed panel refresh measurement or proof of GPU presentation. Record display refresh independently when known.

### How EAS-039 complements the FP-01 DevTools harness

| Instrument | Suitable use | Not sufficient for |
|---|---|---|
| EAS-039 on-screen probe, once actually integrated | Quick on-device visibility into short-batch rAF cadence when DevTools is unavailable | Full baseline, frame callback CPU work, FLOW activation/cost, upload cost, input latency, thermal diagnosis |
| FP-01 DevTools harness | Counts and timings for the named game frame callback, FLOW.frame, FLOW.step and matching FLOW-grid upload submissions | Physical touch-to-photon latency, GPU completion, hardware refresh certification |
| Browser Performance tooling / physical recording | Broader main-thread activity and input-to-visible evidence when captured with a suitable method | A replacement for the FLOW call-count gate or a device-independent result |

Use EAS-039 as a supplementary visual cross-check after Ship integrates it. Keep the FP-01 console harness and the protocol's scenario/environment requirements for the actual baseline. Do not merge the two instruments' values into one metric.

### Integration and evidence gate

1. Ship confirms the probe's runtime destination, loader registration and deployed commit; the current code inspection does not show that integration.
2. Ship resolves the mismatch between `TICKETS.md` and `READY.md`.
3. The on-screen probe is checked on a physical phone with the intended `?perf=1` URL and with the overlay absent as a control. Report that this probe adds its own rendering work.
4. Captures identify device/browser, viewport, DPR, orientation, actual display refresh if known, scenario, sample-batch count, and whether the page was foregrounded. Preserve gaps/background transitions as separate observations rather than silently treating them as ordinary cadence.
5. Use the FP-01 DevTools harness or Performance tooling for callback cost and FLOW counts. A positive/zero solver count cannot be inferred from EAS-039.

**Disposition:** EAS-039 is a useful lightweight companion concept, not the FP-01 baseline and not evidence that the game currently exposes a performance overlay. No runtime files were changed, no probe was copied into the runtime loader, and no device/browser measurement was executed by Easel in this update. Ship retains integration, profiling, tests and device validation.
