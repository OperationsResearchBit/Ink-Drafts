# FP-01 — Field run card

**Purpose:** A short execution checklist for collecting the first comparable frame-pacing baseline. This card supplements, and does not replace, the [full protocol](FP-01-BASELINE-MEASUREMENT-PROTOCOL.md), [DevTools harness](FP-01-DEVTOOLS-MEASUREMENT-HARNESS.md), and [results worksheet](FP-01-RESULTS-WORKSHEET.md).

**Owner:** Ship Claude for runtime profiling, tests and device checks; Easel maintains this handoff aid.  
**Status:** Ready for a measurement run; no runtime assignment is made to Easel.  
**Source snapshot checked:** Ink-Skirmish `main` at `9172c9792612d0da8e34a6c92eb0e80856ed7bd3` (2026-12-31).  
**Evidence status:** No run or measurement has been performed while preparing this card.

## Before starting

- [ ] Record the exact runtime commit and build URL.
- [ ] Record device, OS, browser/version, viewport, DPR, orientation and zoom.
- [ ] Record physical device versus emulator/headless; keep these result groups separate.
- [ ] Record independently known display refresh rate, if available. Do not infer panel refresh from rAF.
- [ ] Record reduced-motion, Pixi wash, WebGL/2D fallback, battery/charging and visible thermal/power state.
- [ ] Let the game and required assets warm for 10 seconds.
- [ ] Keep the same commit and settings across comparable trials.
- [ ] Confirm whether EAS-039 is actually integrated before trying `?perf=1`. At the checked main head its file remains in `quality/easel/` and is absent from `docs/game/extra-files.js`; do not assume the overlay is available.

## Run sequence

Collect at least 60 seconds per scenario and repeat each three times where practical. Use the same route, playback interval and settings for comparable runs.

1. **Home/lobby idle:** no interaction. Record rAF intervals, Ink Tides repaint cadence and source-canvas uploads.
2. **Planning idle:** no drawing. Record FLOW awake state, `FLOW.step()` count, mesh and WebGL work.
3. **Planning stroke:** repeat the same long loop and diagonal three times. Record real/coalesced samples, accepted points, live draw work and visible lag. Keep predicted points visual-only.
4. **Battle/Radio playback:** replay the same interval. Record rendering work, refresh gaps and Pixi wash state.
5. **Result idle:** no interaction. Record whether FLOW remains awake or steps continue.
6. **Optional controlled FLOW stress:** only if ordinary scenarios show zero steps. Trigger one known splat using a temporary diagnostic action; label this separately and reload afterward. Never merge it into ordinary-play results.

For each run, use the DevTools harness and worksheet. If DevTools is unavailable on a phone, EAS-039 may provide a quick cadence cross-check only after integration and physical-device verification. It does not replace callback/FLOW timing or the full scenario record.

## Minimum evidence to return

- [ ] One completed worksheet per device/environment.
- [ ] rAF p50/p95/p99/max intervals, with run duration and sample count.
- [ ] Main-thread frame-work p50/p95/max.
- [ ] `FLOW.awake` observations and exact `FLOW.step()` count; include step cost and texture upload count/cost if nonzero.
- [ ] Mesh/GL submission and live-input cost where instrumented.
- [ ] Any long tasks, visible stutter or input lag with timestamps.
- [ ] Clear limitations: physical vs emulated, refresh unknown, GPU timing unavailable, power/thermal state uncontrolled, etc.
- [ ] One primary conclusion: no timing change justified; FLOW accuracy issue; input latency; renderer/upload bottleneck; sustained degradation; or insufficient evidence.

## Decision guardrails

- A zero `FLOW.step()` count in ordinary scenarios is a stop/go result: do not pitch FP-02 as a player-facing fix. Solver activation is a separate owner decision.
- rAF intervals are cadence observations, not callback execution time, GPU completion or touch-to-photon latency.
- EAS-039's short 120-interval batches are not a 60-second distribution; its overlay adds DOM/paint work and omits intervals at or above 1,000 ms.
- Do not set universal pass/fail thresholds before observing the target refresh rate and baseline.
- Do not change the clock, grid, quality settings, input semantics or runtime loader as part of this measurement card.

## Return handoff

Attach the completed worksheet and available trace/capture to the FP-01 review. State the runtime commit, test environment and exact scenarios completed. If a runtime change is recommended, propose a separate task with exact paths, owner, tests and rollback; do not infer implementation permission from this card.

**Ownership boundary:** This is an Easel document only. Ship Claude retains EAS-039 integration, all runtime profiling instrumentation, implementation, tests and device validation unless the project owner records a specific reassignment in EASEL-2.
