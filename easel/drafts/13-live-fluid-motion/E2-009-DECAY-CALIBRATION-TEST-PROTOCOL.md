# E2-009 — Phase A velocity-decay calibration protocol

**Status:** Proposed controlled test protocol; no runtime tuning has been run.  
**Parent review:** [E2-009 live fluid motion review](E2-009-LIVE-FLUID-MOTION-REVIEW.md)  
**Runtime source checked:** docs/ink-flow/step.js at blob SHA 67fff3881fc74c04057884752265f55d6ca368ef.  
**Implementation owner:** Ship Claude unless the project owner explicitly reassigns an exact runtime slice.

## Purpose

Compare the existing Ink Flow velocity-retention constant with two bounded alternatives before adding any moving-squad wake or pigment layer. This is a one-constant experiment:

- Faster fade: .45
- Current baseline: .55
- Longer wake: .65

The experiment must distinguish velocity-field decay from the separate displacement-return behavior. Do not change pressure projection, advection, displacement-return rates, mask geometry, shader settings, impulse inputs or gameplay code during this comparison.

This is a design/test artifact only. It does not authorize edits to Ink-Skirmish docs/, server/, or runtime tests.

## What the three numbers imply before testing

The live update applies:

\[
keep = base^{dt \times 3}
\]

At an idealized fixed 60 Hz step (dt = 1/60), the direct velocity-retention multiplier is base^0.05 per tick. If a velocity value were affected only by this multiplier for one second, its retained fraction would be base^3.

| Base | Retained per 60 Hz tick | Retained after 1 s | Idealized half-life |
|---:|---:|---:|---:|
| .45 | 0.9609 | 0.0911 | 0.289 s |
| .55 | 0.9706 | 0.1664 | 0.386 s |
| .65 | 0.9787 | 0.2746 | 0.536 s |

These are mathematical estimates of the retention multiplier only, not observed wake durations or solver half-lives. The full solver also advects and projects the field, applies boundary attenuation, evolves displacement, and clears small residuals. The measurements below decide the result.

## Controlled setup

1. Use a temporary test harness or isolated working copy. Do not run candidate variants against a live match or a player's planning pointer.
2. Start each run from identical zeroed u/v/dx/dy arrays and the same FLOW.awake / FLOW.idle state.
3. Use the real seven-argument FLOW.splat(ax, ay, bx, by, vx, vy, radius) API with one fixed normalized segment, velocity vector and radius. Record those exact inputs so all three variants receive identical impulses.
4. Place the test segment in a broad, well-masked part of the river. Record its normalized coordinates. Do not choose the Bridge mask reduction or a fading bank as the primary test point.
5. For the primary comparison, step at a fixed dt = 1/60 and collect samples at 0, 0.25, 0.5, 1, 2 and 3 seconds after the final impulse.
6. Repeat the exact sequence at 30 Hz and 120 Hz as a cadence check. Keep elapsed wall-clock time and impulse timing identical; record the actual dt values used.
7. Keep these values fixed across all variants:
   - Pressure projection: 14 iterations.
   - Displacement return: .12 while fresh, 1.2 after 2.5 seconds idle, and 4 when the existing settle path is requested.
   - Grid, river mask, shader uniforms, pulse geometry, pulse strength, renderer, device and browser.
8. Run each variant at least three times from a clean state. Randomness is not part of this test; repeated runs should be deterministic under identical inputs.

## Test sequence

### A. Single impulse

Apply one fixed FLOW.splat impulse and let the solver run without further input. Capture the field at the sample times above.

### B. Repeated-pulse buildup

Reset the solver. Apply the same impulse four times at 0.5-second intervals, then allow the field to settle. This checks whether a longer retention value creates muddy accumulation or a slow return between rounds.

### C. Quiet/reset behavior

After the repeated-pulse run, stop all input and record when FLOW.awake becomes false. Confirm the existing near-zero cleanup clears residual velocity and displacement rather than leaving a visible bend behind.

Do not add a new settle trigger or change result-screen behavior for this test. Exercise the existing settle path only when the current runtime already invokes it, and record that case separately.

## Measurements to record

For every variant and cadence, capture:

- **Normalized velocity energy:** Ev(t) = sum(u[i]^2 + v[i]^2) / sum(u0[i]^2 + v0[i]^2). This is a repeatable field-level comparison, not a perceptual score.
- **Displacement RMS:** Drms(t) = sqrt(sum(dx[i]^2 + dy[i]^2) / S), where S is the number of grid cells.
- **Time to 10% velocity energy** and time until FLOW.awake becomes false.
- **Peak absolute displacement** and residual displacement after the solver sleeps.
- **Visual result:** whether the river reads as moving water, whether the wake visibly persists too long, and whether the field returns cleanly between rounds.
- **Frame cost:** p50 and p95 frame time on the same representative mobile device and browser; report device and viewport. A coefficient-only change should not add solver work, so any repeatable regression greater than 5% against the .55 baseline should be investigated rather than accepted.
- **Run variance:** whether the three runs agree under the same conditions.

## Decision rule

- Select .45 only if the baseline visibly lingers or accumulates, and the faster fade removes that problem without making the water response disappear.
- Select .65 only if the baseline wake is visibly too short, and the longer response still clears cleanly after repeated pulses.
- Keep .55 if neither candidate produces a clear improvement across the single- and repeated-pulse tests, or if the visual preference is ambiguous.
- Do not choose from the theoretical table alone. The values above are candidates, not approved defaults.

## Integration checks after a candidate is selected

The isolated experiment is not enough to accept a runtime change. On the integrated build, compare the baseline and selected variant at 320×568, 390×844, 568×320 and 844×390. Confirm:

- Order placement, spot selection, labels, playback controls and pointer correction behave identically.
- No direct planning-pointer FLOW.splat path has been introduced; FLOW.unwarp() remains untouched by the visual feedback.
- River movement does not obscure the Bridge, objective labels, solid Attack lines, dashed Defend lines or squad tokens.
- The field clears between rounds and calm/reduced-motion behavior remains at least as quiet as the current build.
- Headless/browser results, physical-device results and human playtest observations are reported separately.

## Ship dependency and current implementation boundary

The runtime source `docs/ink-flow/step.js` remains at blob SHA `67fff3881fc74c04057884752265f55d6ca368ef` on Ink Skirmish main commit `70459ce71e6dd6e3800cab69412be0a2275cd163`. The `.55` coefficient is unchanged.

- **EAS-017 is done and pushed** (`bbe9b769`, `d53ac4c`). Ship reports its server/easel tests passed; physical-phone and live-server checks remain untested, and Render needs a redeploy. Until EAS-024, Perfect Timing and Disciplined are not awarded; saved marks are kept.
- **EAS-018 is next and remains Ship-owned.** It is the words-only, owner-only, post-lock sensing bubble plus matching radio line. It has no tap, ability effect or approval. A veteran's “I could Rally” is informational copy only.
- **EAS-024 follows EAS-018.** The owner decided one ability request per dot per battle, granted first-come-first-served; Ship must deliver a plan before implementation. These rules do not change this decay protocol.
- **EAS-019** is a separate seal-button presentation ticket and still awaits owner approval.

Before any integrated fluid experiment, Ship must reconcile any local work and confirm there is no collision in `docs/ink-flow/step.js`. This protocol grants ChatGPT no runtime assignment. The decay values remain comparison candidates, not approved defaults.

## Evidence boundary

This document defines a reproducible comparison. It is not evidence that the three variants have been run, that a value has been selected, or that browser, frame-time, mobile-device or playtest validation has passed. Runtime implementation and validation remain Ship-owned unless the owner records a specific reassignment in easel/EASEL-2.md.
