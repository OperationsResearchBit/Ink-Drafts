# FP-01 — Measurement results and decision worksheet

**Parent:** [FP-01 baseline protocol](FP-01-BASELINE-MEASUREMENT-PROTOCOL.md)  
**Console aid:** [FP-01 DevTools harness](FP-01-DEVTOOLS-MEASUREMENT-HARNESS.md)  
**Technical review:** [DeepSeek technical deep-dive review](DEEPSEEK-TECHNICAL-DEEP-DIVE-REVIEW.md)  
**Prepared:** 2026-12-31  
**Status:** Blank evidence worksheet. No performance values have been collected or inferred.

## 1. Run identity

Complete one header for each device/browser configuration. Do not combine emulation, headless and physical-device results.

| Field | Value |
|---|---|
| Runtime commit SHA | |
| Build / URL | |
| Device and model | |
| OS / version | |
| Browser / version | |
| Physical device, emulation or headless | |
| Viewport CSS width × height | |
| DPR / browser zoom | |
| Orientation | |
| Display refresh rate and how verified | |
| Battery / low-power state, if known | |
| Thermal / cooling observations, if known | |
| Reduced-motion preference | |
| Pixi wash setting and whether loaded | |
| WebGL 1 or Canvas fallback | |
| Network/CDN state | |
| Warm-up duration | |
| Capture duration / repeat number | |

## 2. Scenario results

Record at least 60 seconds per ordinary-play scenario after warm-up. Repeat three times where practical. Use one row for every device × scenario × repeat.

| Scenario | Repeat | rAF interval p50 (ms) | p95 | p99 | Max | Frame callback work p50 (ms) | p95 | p99 | Max | FLOW.step calls | FLOW.awake observations | FLOW upload calls |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| Home / lobby idle | 1 | | | | | | | | | | | |
| Home / lobby idle | 2 | | | | | | | | | | | |
| Home / lobby idle | 3 | | | | | | | | | | | |
| Planning idle | 1 | | | | | | | | | | | |
| Planning idle | 2 | | | | | | | | | | | |
| Planning idle | 3 | | | | | | | | | | | |
| Planning stroke | 1 | | | | | | | | | | | |
| Planning stroke | 2 | | | | | | | | | | | |
| Planning stroke | 3 | | | | | | | | | | | |
| Battle / Radio | 1 | | | | | | | | | | | |
| Battle / Radio | 2 | | | | | | | | | | | |
| Battle / Radio | 3 | | | | | | | | | | | |
| Result idle | 1 | | | | | | | | | | | |
| Result idle | 2 | | | | | | | | | | | |
| Result idle | 3 | | | | | | | | | | | |

## 3. FLOW-specific measurements

Only fill this section when `FLOW.step()` is actually called. Zero calls in an ordinary scenario is a meaningful result; do not activate the solver just to make this table nonempty.

| Scenario | FLOW.step count | Step dt p50 / p95 / max (s) | Step CPU p50 / p95 / max (ms) | Upload submission p50 / p95 / max (ms) | Peak `max(|u|)` | Peak `max(|v|)` | Max X cell displacement | Max Y cell displacement |
|---|---:|---|---|---|---:|---:|---:|---:|
| Planning idle | | | | | | | | |
| Planning stroke | | | | | | | | |
| Battle / Radio | | | | | | | | |
| Result idle | | | | | | | | |
| Controlled stress (separate) | | | | | | | | |

Use grid-aware calculations:

`xCells = max(abs(u)) × dt × NX`  
`yCells = max(abs(v)) × dt × NY`

For current source, `NX=64` and `NY=80`. Report the maximum observed displacement per solver step. Treat it as an advection accuracy diagnostic; the current semi-Lagrangian solver does not make CFL>1 an automatic instability verdict.

Do not combine the controlled stress row with ordinary-play averages.

## 4. Input-to-visible-ink latency

The browser Event Timing API can help with supported discrete interactions, but it does not provide ordinary pointer-move entries. Use physical recording or a device-specific measurement method for the actual drag-to-visible-pixel path.

| Device / scenario | Input type | Event dispatch delay p50/p95 (ms) | Handler cost p50/p95 (ms) | Next-render delay p50/p95 (ms) | Contact-to-visible-pixel method | Contact-to-visible-pixel p50/p95 (ms) | Notes |
|---|---|---|---|---|---|---|---|
| | Touch | | | | | | |
| | Stylus | | | | | | |
| | Mouse | | | | | | |

Record sampling/coalescing count, path sample count, whether prediction was used, and whether visible lag or overshoot occurred. Do not claim a measured physical contact-to-pixel value from DevTools timestamps alone.

## 5. Stress and stability observations

| Test | Setup | Result / metrics | Pass / fail / not run | Evidence |
|---|---|---|---|---|
| Long pointer path | Fixed route, repeatable input | | | |
| Coalesced burst | Fast drag/stylus input | | | |
| Hidden-tab resume | Hide then restore page | | | |
| Context-loss recovery | Supported test method only | | | |
| Sustained 90-second run | Same workload; observe thermal trend | | | |
| FLOW stress | Explicit manual splat; separate from gameplay | | | |
| Low-power / low-refresh condition | Record actual observed behavior | | | |

Do not infer a thermal event solely from slower frame times, and do not infer battery saver solely from a 30 Hz animation cadence. Use Compute Pressure only if the browser exposes it; label missing support as unavailable.

## 6. Rendering and allocation profile

| Candidate hotspot | Measured? | p50 / p95 / max (ms) | Allocation / memory evidence | Decision |
|---|---|---|---|---|
| Page mesh generation | | | | |
| WebGL buffer upload / draw submission | | | | |
| FLOW step (if awake) | | | | |
| FLOW texture upload (if awake) | | | | |
| Ink Tides raster update (home/lobby) | | | | |
| Bleed update (during live stroke) | | | | |
| Canvas fallback painting | | | | |
| DOM/layout and sheet refresh | | | | |
| Pixi wash, if enabled | | | | |
| Other observed long tasks | | | | |

A synchronous WebGL call duration is CPU submission time, not necessarily GPU completion. Use valid GPU timer queries where available; otherwise record GPU execution time as unavailable. Do not call every pause a GC pause without direct evidence.

## 7. Interpretation and decision

Select exactly one primary outcome and explain it with evidence.

- [ ] **A — No timing change justified.** FLOW is dormant in ordinary scenarios or not a material bottleneck. Keep FP-02/FP-03 queued; do not activate the solver implicitly.
- [ ] **B — FLOW accuracy issue observed.** Actual cell displacement per step produces measurable artifacts. Propose a bounded timestep/substep experiment under a separately scoped task.
- [ ] **C — Input path latency is dominant.** Prioritize the stage shown by device measurements; retain coalesced input and visual-only prediction.
- [ ] **D — Renderer or upload is dominant.** Identify the measured operation and recommend a narrow, reversible visual-only change.
- [ ] **E — Sustained frame-time degradation is dominant.** Recommend measured adaptive rendering quality without silently changing combat, input or simulation semantics.
- [ ] **F — Evidence is insufficient.** State which device, scenario or measurement is missing; do not start implementation.

**Primary finding:**

[Write the measured finding here.]

**Supporting evidence and captures:**

[Attach report JSON, Performance trace, video or screenshots.]

**Proposed next ticket / exact scope:**

[Ticket ID, owner, runtime paths, test plan. No implementation starts until the owner/register authorizes it.]

## 8. Refresh-aware performance interpretation

Nominal display frame budgets (reference values, not automatic acceptance criteria):

| Refresh rate | Nominal interval |
|---:|---:|
| 30 Hz | 33.33 ms |
| 60 Hz | 16.67 ms |
| 90 Hz | 11.11 ms |
| 120 Hz | 8.33 ms |

Use actual measured rAF interval and display refresh evidence. Report p50/p95/p99/max intervals separately from main-thread callback work. Do not apply a universal 18 ms or 20 ms threshold to every refresh rate. Establish acceptance budgets from the baseline and target device.

## 9. Evidence and ownership boundary

- DevTools harness output: diagnostic evidence, not a physical-device latency test.
- Headless Chromium: useful for same-environment regression detection, not proof of phone thermals, touch sampling or GPU behavior.
- Physical phone/stylus: report separately and identify the measurement method.
- Ship Claude owns runtime profiling, tests and implementation. Easel owns this results worksheet and design review.
- No performance results are filled in by Easel at creation time. This worksheet is intentionally blank until Ship supplies measurements.

## 10. Optional EAS-039 on-screen frame-gap probe

Use this section only after Ship confirms the EAS-039 probe is integrated into the tested runtime build. At the latest inspected main head, it exists only at `quality/easel/perf-probe.js` and is not listed by `docs/game/extra-files.js`; `?perf=1` should not be assumed to work in the live game.

The probe reports short batches of 120 requestAnimationFrame timestamp intervals. It displays an upper-middle interval and an approximately p95 interval. It is useful for a quick on-device cadence check, but it does not measure the game frame callback's execution cost, FLOW.step(), texture uploads, input latency, paint completion or GPU completion. Intervals of 1,000 ms or greater are currently omitted from its displayed batch, and it does not retain or export its sample series.

| Device / scenario / run | Probe integrated commit | Probe URL | Batch count observed | Displayed “frame” ms | Displayed “slow” ms | Foreground / pause notes | Evidence link |
|---|---|---|---:|---:|---:|---|---|
| | | | | | | | |

Record the exact runtime commit and capture device/environment metadata as in Section 1. A short 120-interval display is not a substitute for the 60-second FP-01 capture. If the probe is used, compare one run without the overlay so its measurement overhead is not silently assumed to be zero.

Do not fill FLOW call counts, frame callback CPU cost, pointer latency or GPU timing from this on-screen display. Use the separate instrumentation rows above and the FP-01 DevTools / physical-recording methods.
