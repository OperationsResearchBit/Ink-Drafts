# E2-009 — Live fluid motion feasibility and phased design review

**Status:** Source-grounded technical review and proposal; design/coordination only.  
**Reviewed:** 2026-12-30  
**Source snapshot:** `OperationsResearchBit/Ink-Skirmish` main at `ba752455040d17c61644c97c31c2214ae7280e61`  
**Implementation owner:** Ship Claude, if the project owner later approves and queues a runtime slice.  
**Easel disposition:** Do not implement the supplied bridge as written. Tune the existing flow's decay first; defer new audio.

## Decision

Gemini's direction—marching wakes, order-lock swirls and responsive river movement—is visually promising, but its proposed `fluid-motion.js` is not drop-in compatible with the current solver. The current Ink Flow is a **64×80 velocity/displacement simulation used by the cloth shader**, not a general-purpose colored pigment engine.

Recommended order:

1. Calibrate the existing velocity dissipation and displacement return using isolated river pulses.
2. Only after that baseline is measured, consider sparse playback impulses that remain inside the existing river mask.
3. Treat crimson/cobalt wakes on land as a separate 2D pigment-rendering layer; do not try to encode color in the current `FLOW.splat` velocity field.
4. Add no new sound in this pass. Existing wet-brush and battle sounds already cover much of the suggested audio vocabulary.

This is not an implementation assignment and does not authorize changes to `docs/`, `server/`, or runtime tests.

## Why the supplied bridge is incompatible

### The actual API

The global is `FLOW`, not `InkFlow`. The existing function is:

```js
FLOW.splat(ax, ay, bx, by, vx, vy, radius)
```

- `ax, ay` and `bx, by` are the endpoints of a segment, in normalized sheet fractions (0–1).
- `vx, vy` are velocity impulses, in fractions of the sheet per second.
- `radius` controls the influence radius.
- The function updates `FLOW.u` and `FLOW.v`, then marks the solver awake.

The Gemini example calls `flow.splat(x, y, vx, vy, color)`. That supplies the wrong argument positions and omits the second endpoint / velocity pair. It will not create the intended wake.

### There is no pigment channel in this solver

The simulation stores velocity and page displacement fields (`u/v` and `dx/dy`). `glue-frame.js` uploads displacement into the texture's red/green channels; the blue channel is a precomputed river mask. The cloth shader uses that mask to bend the page and add a small water glint. It does not accept crimson/cobalt RGBA splats.

The red/blue palette in `battle.js` is `#d92d20` and `#2f5bea`. The Gemini sample colors `#b8292f` and `#1f5aa6` match the short-stroke feedback colors used in `ink.js`, not the current battle token palette. A colored wake needs its own paint/render path and a deliberate palette decision.

## What already works

### Existing river response

- `glue.js` builds a 64×80 mask from the shared `RIVER` path.
- The mask fades at the banks and is deliberately reduced close to the Bridge, so a “current directly under the Bridge” will not be fully visible through the current mask.
- `cloth-gl.js` already adds slow sinusoidal water movement, water glint and a single short-lived ripple driven by the `d` shader uniform.
- `glue.js` currently sets that ripple origin from a map pointer-down during the Radio phase. It does not inject velocity into `FLOW`.

This means the river is not static. A new current should refine the existing shader response rather than duplicate it.

### Current solver decay

`step.js` already has two separate kinds of decay:

- Velocity retention: `keep = Math.pow(.55, dt*3)`.
- Displacement return: `.12` while the field is fresh, `1.2` after 2.5 seconds idle, and `4` when `settle` is requested.

`project()` uses 14 pressure iterations. There is no separately named viscosity parameter in the current implementation. The first experiment should be described as **velocity dissipation / displacement relaxation calibration**, not a new viscosity system.

### Pen and pointer safety

- `pick.js` calls `FLOW.unwarp()` when converting pointer coordinates.
- `FLOW.splat()` wakes the same displacement field that `unwarp()` reads.
- Therefore, adding `FLOW.splat()` on every planning pointer move can change the correction used for taps and order coordinates. It is not safe to treat it as a purely decorative ripple.
- `FLOW.hand()` exists, but a repository search found only its definition; no call was found in the current boot path. It is intended for result-screen dragging, not for live planning strokes.
- A pointer-transparent overlay or the existing shader ripple uniform is the safer route for pen-tip feedback if pointer mapping must stay unchanged.

### Battle and sound hooks

- `drawBattleOrder()` computes each visible token's current position from `behave()` and `pathOf()`. That is a possible source for later playback-only wake sampling, without adding gameplay state.
- The battle renderer draws trails / blots / arrows and then tokens. Any pigment wake intended to sit beneath solid attack arrows and dashed defense lines needs to be painted before those tactical marks.
- The client receives server phase messages through `msgs.js`. A synchronized order-lock effect must start from the server's march/battle phase transition (the `m.t === 'march'` message), not from one player's local Ready button.
- Existing audio already includes a synthesized wet-brush drag (`Sound.ink()` / `Sound.inkEnd()`) plus marching thumps and per-spot clashes (`Sound.battle()`). A second quill-sweep cue would likely duplicate existing feedback.

## Proposed phased experiment

### Phase A — decay calibration only

Use the current `.55` velocity-retention value as the baseline. Compare it with two test-only variants:

| Variant | Velocity retention | Expected direction |
|---|---:|---|
| Faster fade | `.45` | Velocity dies sooner |
| Current baseline | `.55` | Existing behavior |
| Longer wake | `.65` | Velocity persists longer |

Change only that value during the first controlled comparison. Keep the 14-iteration pressure projection and the existing displacement-return constants fixed. Do not commit a new default until the variants are compared on repeated pulses and calm/idle behavior.

Record:
- Time until `FLOW.awake` returns to false after the last pulse.
- Whether repeated pulses build up into muddy or persistent distortion.
- Whether the river returns cleanly between playback rounds.
- Per-frame cost on representative mobile hardware.
- Whether labels, order hit-testing and playback selection remain unchanged.

### Phase B — river-only playback impulses

If Phase A passes, test very sparse impulses through the existing seven-argument `FLOW.splat` API. Convert banner coordinates to normalized sheet coordinates using `(x + Banner.X) / Banner.W` and `(y + Banner.Y) / Banner.H`. Keep impulses inside the current river mask; do not inject every moving token across the entire battlefield and then claim that it creates colored land wakes.

Throttle the number of impulses and compare a no-impulse control against the flow version. Keep reduced-motion/calm behavior unchanged. Verify pointer selection through `FLOW.unwarp()` around the river after the field has been disturbed.

### Phase C — colored squad wakes (separate renderer)

If the desired result still requires visible red/blue wakes behind squads on land, build that as a separate low-alpha 2D pigment layer. It should:
- Use the established battle palette and remain behind objective labels, order arrows, dashed defense marks and tokens.
- Derive positions from the already-rendered, visible squad tokens; do not infer unseen positions or add server/gameplay state.
- Fade and clear between rounds; never accumulate stain indefinitely.
- Be rate-limited and bounded in memory/work.
- Avoid writing to `FLOW.u/v/dx/dy`, so it cannot change pointer coordinate correction.

The current shader is not the place to add colored wakes: `cloth-gl.js` is already 1,977 bytes and the main `files.js` loader is 2,046 bytes, near the 2,048-byte client-module ceiling. A new helper would need the verified existing loader path (the separate `extra-files.js` list), not a larger `files.js` edit.

### Phase D — synchronized order-lock accent

Only if the visual layer is readable, test a short, restrained two-faction accent on the authoritative server phase transition. Do not trigger it when a single player taps Ready; the server may still be waiting on other players. Keep it under the established tactical marks and avoid covering the Bridge, labels or tokens.

### Deferred — pen-tip ripple and audio

Do not feed live planning pointer movement into `FLOW.splat()` under the current pointer-mapping contract. Use a non-interactive shader ripple / overlay path that leaves `pick()` and `FLOW.unwarp()` untouched.

Do not add a new quill-sweep sound in this pass. The game already has wet-brush input audio and synchronized battle audio. Revisit audio only after the visual effect is stable and a sound gap is identified.

## Ship overlap and ownership — checked 2026-12-30

The runtime source snapshot reviewed above remains ba752455040d17c61644c97c31c2214ae7280e61. Two later visible commits on Ink Skirmish main were checked:

- [cad0806](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/cad08062fc05c04f84623bd979791a51ef531a41) adds the EAS-019 wax-seal / Codex-tabs design proposal and ticket. It does not change the fluid solver.
- [2dec452](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/2dec45267443f3349ae4fb2c61fa08122053af49) adds Ship's EAS-017 status report. It does not publish the reported local runtime implementation.

The current visible docs/ink-flow/step.js still has blob SHA 67fff3881fc74c04057884752265f55d6ca368ef; the fluid-decay source described in this review is unchanged on main.

### Updated Ship status

- **EAS-017:** Ship reports the tap-removal implementation and server tests are complete in its local working copy, but the runtime changes are **not pushed**. The report says removing tap also makes the "Perfect Timing" synergy and "Disciplined" label unearnable. It reports a 15.6% score difference in its simulation and captures per match changing from 2.926 to 2.760 when tapping stops. These figures are Ship-reported, not independently reproduced by Easel. The project owner decision is still pending because the ticket says to change no other rule.
- **EAS-018:** Waiting on EAS-017. It remains Ship-owned and is not cleared for overlapping implementation.
- **EAS-019:** A separate wax-seal / Codex-tabs proposal has been added. Its runtime ticket explicitly comes after EAS-017 and EAS-018; it is not a fluid-motion assignment.

The reported EAS-017 local edit list includes conn.js, resolve.js, tap.js, files.js, trails-drawmarch.js, and deletion of tapmarch.js. Because that working tree is not available here, this review cannot verify its exact local state. Do not assume those changes are present on main or ready to integrate.

### Fluid-motion next step

The safe next deliverable is the [Phase A velocity-decay calibration protocol](E2-009-DECAY-CALIBRATION-TEST-PROTOCOL.md). It isolates the .45 / .55 / .65 comparison and records the theoretical multiplier-only expectations, deterministic pulse setup, measurements and selection gates.

The protocol is design/test guidance only. Even though the currently visible source change for Phase A would be narrowly located in docs/ink-flow/step.js, no runtime path is assigned to ChatGPT. Before any integrated experiment, Ship must reconcile its unpushed local work and confirm no collision in its working tree. Do not change msgs.js, trails-drawmarch.js, battle.js, bo.js, tapmarch.js, server/ or other Ship-owned paths as part of this review.

No direct message to Ship is claimed; the updated handoff is recorded in the shared Easel register.

## Source snapshots checked

**Ink Skirmish main:** `ba752455040d17c61644c97c31c2214ae7280e61`

| File | Blob SHA | Relevance |
|---|---|---|
| `docs/ink-flow/grid.js` | `6642dd2aab118d7dc2e060f60319a02fb83c2e19` | 64×80 velocity / displacement fields |
| `docs/ink-flow/splat.js` | `f9aefe42751ed39ed8ec375c156a605cffc0f70c` | Actual seven-argument impulse API |
| `docs/ink-flow/step.js` | `67fff3881fc74c04057884752265f55d6ca368ef` | Existing damping and relaxation |
| `docs/ink-flow/project.js` | `5481a2665dcace2732879bd202488afd023de84f` | Pressure projection |
| `docs/ink-flow/glue.js` | `5fba47928fc660ae6705185349f7d9ca53f75bbf` | River mask and ripple pointer |
| `docs/ink-flow/glue-frame.js` | `4a73392802454c44d38a3536acbe70ea268e4cde` | Simulation and shader uniforms |
| `docs/ink-flow/hand.js` | `83752df4b123f87b483f06366d092fc6ba800346` | Defined result-screen drag handler |
| `docs/game/cloth-gl.js` | `136311c8a0a1efb3165d7c54fd5755d544b1b1de` | Shader displacement, river glint and single ripple |
| `docs/game/frame.js` | `4ee0c0c2ec6f1c2c15d9f21050f6beeac3e4a231` | FLOW frame scheduling |
| `docs/game/battle.js` | `9b8e75d127589f12513aa66e547932e4991def7c` | Battle render order |
| `docs/game/bo.js` | `0cb7ea2e7d2f26e12438750cbc65369225a35706` | Moving token coordinates |
| `docs/game/msgs.js` | `c38cc9abc9de2f2b179387d61d0affa7ad7320cb` | Server phase transitions |
| `docs/game/ink.js` | `a01ef13bf7bda6d648ccb1e15c79948c1d503389` | Planning pointer flow and feedback |
| `docs/game/files.js` | `e0f41ce5461d1c00ec6d413894b04ac045f02c18` | 2,046-byte base loader |
| `docs/game/extra-files.js` | `ec2acb3b329883da9d44970cd0ab3bd37b179d47` | Separate optional extra-module loader |
| `docs/sound/pen.js` | `9e2fa7bcf8796a59bc8a58ac61817d6432cc4771` | Existing wet-brush sound |
| `docs/sound/battle.js` | `14cee85300c0209fceeafc426606ae967ed867f0` | Existing march and clash sounds |

## Evidence boundary

This is a static source review and proposal. No runtime files were changed, no numerical tuning was run, and no frame-time, browser, physical-device or human-playtest result is claimed. The decay values in Phase A are comparison candidates, not approved defaults. Ship Claude owns implementation and testing unless the project owner explicitly reassigns an exact runtime slice.
