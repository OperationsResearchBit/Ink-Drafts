# EAS-033 — Mobile fluid-solver performance guardrails

**Proposed priority:** P2, subject to owner/Ship triage.  
**Status:** Source-grounded design and measurement ticket; no runtime implementation assigned.  
**Implementation owner:** Ship Claude unless the project owner later records an exact reassignment.  
**Parent design:** [E2-009 live-fluid review](../13-live-fluid-motion/E2-009-LIVE-FLUID-MOTION-REVIEW.md) and its [decay-calibration protocol](../13-live-fluid-motion/E2-009-DECAY-CALIBRATION-TEST-PROTOCOL.md).  
**Related Ship tickets:** EAS-031 (velocity-decay calibration), EAS-025 (squad wakes), EAS-027 (Bridge current).

## Goal

Protect the existing Ink Flow experience on mobile while future visual effects are considered. The target is a steady 60 FPS presentation when the flow is active, without trading away pointer accuracy, the solver's pressure correction, readable tactical marks, or clean idle settling.

The art-team values below are hypotheses to measure, not known performance facts or accepted runtime settings.

## Current source facts

Checked on Ink-Skirmish main after the concept-art ticket update:

| Source | Current behavior |
|---|---|
| `docs/ink-flow/grid.js` | Grid is **64×80 = 5,120 cells**, not 64×96. The velocity, pressure, divergence and displacement arrays are already preallocated `Float32Array` buffers. |
| `docs/ink-flow/project.js` | `FLOW.project(iters=14)` currently performs 14 Jacobi pressure iterations by default. |
| `docs/ink-flow/step.js` | Calls `F.project()` without an override, so the live step uses the 14-pass default. Velocity retention is `.55`; displacement return uses existing `.12 / 1.2 / 4` behavior. |
| `docs/ink-flow/step.js` | The solver already has an idle/cleanup path: it measures the maximum residual displacement/weighted velocity and clears the fields and sleeps below `.0015`. |
| `docs/ink-flow/glue.js` and `hand.js` | The flow is coupled to the page/cloth mapping. `FLOW.unwarp()` is used for pointer correction; visual impulses must not make planning hit-testing drift. |

There is no current dye/pigment-density buffer in this solver. Therefore the proposed `.004` pigment-density sleep threshold has no existing quantity to inspect. Do not add a second sleep mechanism to the velocity solver merely to copy that number. If a later, separate colored-pigment renderer is built, it can define its own alpha/energy threshold independently.

The `Float32Array` buffers already exist once at initialization, but `step.js` also uses array-literal swaps such as `[F.u,F.u2]=[F.u2,F.u]`. Do not claim that the current step is allocation-free without profiling those swaps and the full call path.

**Not verified:** a 1.4 ms solver cost, sustained 60 FPS on representative phones, or a 64×96 grid. Treat 1.4 ms as an aspirational measurement target only.

## Relationship to EAS-031

EAS-031 already isolates velocity retention: `.45`, current `.55`, and `.65`, while holding the pressure solver at 14 iterations and keeping the other solver constants fixed.

Do not combine that decay experiment with the pressure-iteration experiment below. Either complete EAS-031 first, or pin the test harness to `.55` and 14 iterations for the baseline, then vary only the Jacobi count. This makes the cause of any visual or performance change identifiable.

## Controlled experiment

Use an isolated harness or test build, never an active player's planning pointer path.

1. Record the existing baseline: 64×80 grid, preallocated arrays, `.55` velocity retention, and 14 Jacobi iterations.
2. Compare test-only pressure counts of **8** and **4** against the 14-pass baseline. Do not change the production default before the evidence is reviewed.
3. Keep grid size, timestep, impulses, river mask, shader, displacement-return rates, decay coefficient and device/browser constant within each comparison.
4. Use both a single impulse and a repeated-pulse sequence. Include a quiet period long enough to confirm that the current residual cleanup returns the solver to sleep.
5. Measure pressure quality as well as speed: record pre/post-projection divergence, displacement RMS and peak displacement, residual field energy, visual river shape and time until the solver sleeps.
6. Profile `FLOW.step` and the complete rendered frame separately. Record p50 and p95 CPU time, dropped frames / frame pacing, and any GC pauses. A 60 FPS frame has 16.67 ms total; that budget belongs to the whole frame, not just Ink Flow.
7. Use at least three repeat runs per candidate from identical initial arrays and inputs. Report the device model, OS, browser/WebView, refresh rate, viewport, thermal/battery state and test duration.

The requested **1.4 ms** solver figure may be recorded as a target on the named test device, but it is not a universal pass condition and must not be reported as an observed result unless measured.

## Acceptance criteria

- [ ] 14, 8 and 4 iteration variants are compared with all other solver parameters held constant.
- [ ] A lower iteration count is accepted only if divergence, displacement and visual quality stay within owner/Ship-approved tolerances; four passes are not assumed to be sufficient.
- [ ] The integrated build sustains the agreed mobile frame-pacing target during the active flow sequence. Report whole-frame p50/p95 as well as solver-only p50/p95.
- [ ] The existing preallocated buffers remain reused; no per-frame typed-array construction is introduced. Any change to the current swap pattern is justified by allocation/GC profiling.
- [ ] Existing idle cleanup still clears the field, sets the solver asleep and wakes correctly on the next valid flow impulse. No unsupported `.004` density threshold is added to a field that has no pigment channel.
- [ ] `FLOW.unwarp()`, pointer-to-map conversion, order placement, labels, hit areas and pointer mapping remain unchanged. Do not add `FLOW.splat()` to planning pointer movement.
- [ ] Reduced-motion/calm behavior remains no more animated than the current build.
- [ ] Check 320×568, 390×844, 568×320 and 844×390. Separate headless/browser, physical-device and human-playtest evidence.
- [ ] Run the applicable client guard and `quality/easel/test.js`; run server tests only if the implementation touches server code (which this ticket does not require).

## Scope boundary

This ticket is a measurement and design handoff. It does **not** authorize changing `docs/ink-flow/project.js`, `step.js`, the grid size, the solver default, the idle threshold, pointer correction, gameplay, server code or deployment. Ship Claude owns any approved runtime experiment and must return the measurement table and source diff for Easel review.

## Source snapshot

| File | Blob SHA |
|---|---|
| `docs/ink-flow/grid.js` | `6642dd2aab118d7dc2e060f60319a02fb83c2e19` |
| `docs/ink-flow/project.js` | `5481a2665dcace2732879bd202488afd023de84f` |
| `docs/ink-flow/step.js` | `67fff3881fc74c04057884752265f55d6ca368ef` |
| `docs/ink-flow/glue.js` | `5fba47928fc660ae6705185349f7d9ca53f75bbf` |

No runtime source, test, asset or deployment file was changed for this ticket.
