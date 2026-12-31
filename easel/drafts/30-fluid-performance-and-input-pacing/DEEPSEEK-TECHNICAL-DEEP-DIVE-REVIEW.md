# DeepSeek performance proposal — technical deep-dive source review

**Prepared:** 2026-12-31  
**Purpose:** Evaluate the second DeepSeek proposal against Ink Skirmish source and current browser/platform constraints before implementation.  
**Status:** Easel design review; proposals are not implementation approval.  
**Runtime snapshot:** Ink-Skirmish `main` head `260bfb861f76265c79ed91a59fcc3a6ef0becafe`. The relevant frame, FLOW and input file blobs inspected for this review are listed below; no changes to those runtime files were made.

## Executive disposition

Keep the vanilla JavaScript + small modules + existing WebGL/Canvas architecture. Do not adopt the supplied numbers or code literally.

The useful next actions are:
1. Finish FP-01 measurement on actual hardware and distinguish ordinary gameplay from a deliberately activated solver stress test.
2. Add a grid-aware advection accuracy check before choosing a fixed step.
3. Measure live-stroke latency as a chain, including external device-to-photon evidence.
4. Make quality decisions from sustained measured frame-time, not guessed battery/thermal causes.
5. Use p95/p99 and refresh-normalized budgets for regression evidence.

The proposed WebGL2 fluid rewrite, GPU framebuffer ping-pong, SharedArrayBuffer, canvas context changes and audio scheduling are **not** current implementation tasks. They need a separate measured justification and architecture review.

## Source facts and exact paths

| Area | Current implementation | Source evidence |
|---|---|---|
| Main loop | `requestAnimationFrame(frame)`; dt clamped to 50 ms; phase advances with variable dt; FLOW adapter called from the frame | `docs/game/frame.js` blob `4ee0c0c2` |
| FLOW grid | 64×80; ten preallocated Float32Array fields | `docs/ink-flow/grid.js` blob `6642dd2a` |
| Advection | Backtrace samples normalized sheet coordinates using `u*dt`, `v*dt` | `docs/ink-flow/advect.js` blob `c20e66fc` |
| FLOW step | Advect velocity and displacement, project, damp and settle; pressure projection defaults to 14 iterations | `docs/ink-flow/step.js` `67fff388`; `project.js` `5481a266` |
| FLOW activation | `splat()` sets `awake=true`; the inspected game init mounts FLOW but does not invoke `FLOW.hand()` or `FLOW.kick()`; `FLOW.watch()` is a no-op | `splat.js` `f9aefe42`; `hand.js` `83752df4`; `reveal.js` `af4283fa`; `docs/game/init.js` |
| Input | Existing `getCoalescedEvents()`; predicted event used only for the visual pen tip; authoritative points are still the accepted real samples | `docs/game/ink.js` blob `a01ef13b`; `docs/game/live.js` blob `27c87b81` |
| Renderer | WebGL 1 via `getContext('webgl',{alpha:true,antialias:true})`; Canvas 2D fallback on the same visible canvas if WebGL is unavailable | `docs/game/cloth-gl.js` `136311c8`; `gl2d.js` `fb17aaec` |
| FLOW render bridge | CPU arrays are packed into a 64×80 RGBA8 byte texture and uploaded with WebGL `texImage2D`; no fluid FBO ping-pong | `docs/ink-flow/glue-frame.js` blob `4a733928` |
| Playback | Radio playback has a separate presentation clock based on `performance.now()`; it does not advance the FLOW solver as an authoritative battle simulation | `docs/game/playback.js` blob `ea64234b` |
| Pixel APIs | `getImageData` exists in unit cutout preparation; `putImageData` exists in the Bleed and Ink Tides 2D raster effects. These are not the FLOW solver | `docs/units/figure-cutout.js`, `docs/game/bleed.js`, `docs/ink-tides/ink-tides.js` |
| Proposed DOM raster API | No `drawElementImage` symbol found in repository code search | GitHub code search, current repository |

**Activity gate remains:** visible shader-time motion does not prove that `FLOW.step()` is executing. FP-01 must count actual step calls during normal play. Do not activate the solver just to make the counter nonzero during the normal-play run.

## Claim-by-claim review

### 1. CFL condition and the 120 Hz suggestion

The proposal's statement `dx = 1` is not the grid spacing in this solver. `FLOW.splat()` receives normalized sheet coordinates, and `FLOW.advect()` samples those coordinates. The cell widths are:

- `dx = 1 / NX = 1 / 64`
- `dy = 1 / NY = 1 / 80`

For a normalized sheet velocity in cells per second, the approximate backtrace distance in cells is:

`CFL_x = max(|u|) × dt × NX`  
`CFL_y = max(|v|) × dt × NY`

This is a useful cell-crossing / accuracy diagnostic. However, the current advection is semi-Lagrangian backtracing with bilinear sampling. A CFL value above one is not, by itself, proof that this implementation will explode; it can indicate that a step crosses multiple grid cells and loses spatial accuracy through interpolation/diffusion.

The existing `FLOW.hand()` clamps each normalized pointer velocity component to ±2, then multiplies it by 0.55, so its direct input is bounded at ±1.1 normalized sheet units/second. **Conditional illustration only, if this handler were wired and the maximum bound were reached:**

| Timestep | X cell displacement (64-wide grid) | Y cell displacement (80-high grid) |
|---|---:|---:|
| 50 ms (current max frame dt) | 3.52 cells | 4.40 cells |
| 1/60 s | 1.17 cells | 1.47 cells |
| 1/120 s | 0.59 cells | 0.73 cells |

Thus 1/120 s could be a sensible candidate if the solver is activated and these velocities occur, but DeepSeek's claimed 15× margin from `dx=1` is based on the wrong coordinate scale. Measure the actual peak `u/v`, actual dt, and cell displacement. If the handler remains unused, this is not a live-play timing bottleneck.

**Decision:** create FP-12 to validate grid-aware advection accuracy and timestep. No fixed rate, substep count, velocity clamp change or grid resizing is approved by this review.

### 2. Finger-to-pixel latency

The existing pointer path already consumes coalesced samples and uses one predicted sample for live visual feedback. That is worth preserving. But coalescing does not automatically save a fixed 8–16 ms: it preserves intermediate input samples and may improve path fidelity, while total latency also depends on sampling, event dispatch, JS, the next render opportunity, compositor/vsync and display scanout.

Measure separate stages:
- event timestamp to handler start;
- handler duration and sample count;
- time until the live canvas is updated in the next animation callback;
- frame interval / presentation delay;
- physical contact-to-visible-pixel delay using a high-speed recording or other device-level method.

The Event Timing API can help with supported discrete interactions, but the current W3C specification does not include `pointermove` and `touchmove` entries as ordinary Event Timing interactions. It cannot replace physical drag-to-pixel testing. Do not present the proposal's 50–80 ms numbers as measurements for this game.

**Decision:** create FP-13 for an input-to-visible-ink latency study, keeping coalescing and prediction intact.

### 3. `alpha:false`, `willReadFrequently` and 2D readback

The current FLOW grid is typed arrays; it is not a Canvas 2D ImageData solver. FLOW uploads a small RGBA8 texture to WebGL. The raster effects that use `putImageData()` are separate systems (Bleed and Ink Tides); the repeated hot path does not currently show the proposed grid-canvas readback/writeback pattern. The `getImageData()` call found in figure cutout is asset preprocessing, not a per-frame fluid operation.

The visible renderer explicitly requests WebGL 1 with alpha enabled. The 2D fallback uses the same canvas only when WebGL context acquisition fails. Changing context attributes or adding a second display canvas could affect transparency, fallback behavior, layering and pointer mapping. `willReadFrequently` should only be evaluated for a 2D context with measured frequent readback; it is not a general speed flag for the present FLOW code.

**Decision:** create FP-14 as an audit-only ticket. No alpha setting, canvas split or `willReadFrequently` hint is approved without a measured matching readback path and visual/fallback validation.

### 4. WebGL2 GPU ping-pong fluid

The game currently has a WebGL1 cloth/page shader. It samples the source-page texture and a CPU-generated displacement/mask texture. There is no GPU fluid simulation, no framebuffer ping-pong pair and no RGBA16F FLOW state.

A GPU solver would be a new simulation backend, not a small change to the current renderer. Renderability of floating-point targets is capability-dependent: WebGL2 uses `EXT_color_buffer_float` for floating-point color-renderable formats such as RGBA16F; WebGL1 uses a separate half-float extension path. A proposal must check extensions, framebuffer completeness, filtering behavior, precision, context loss and fallbacks on target devices. “RGBA16F is the sweet spot” is not enough to ship it.

**Decision:** FP-15 is a P3 feasibility study only. No WebGL2 switch, FBO rewrite or format selection is approved.

### 5. Worker and SharedArrayBuffer

The current FLOW solver has ten Float32Array fields of 64×80 values (about 200 KiB total, before JS objects/overhead). The uploaded RGBA8 displacement texture is about 20 KiB per upload. These are different quantities; the 20 KiB upload is not the whole solver state.

A worker using transferable buffers or structured-clone messages may be simpler than shared memory for a single solver. SharedArrayBuffer requires a secure context and cross-origin isolation, typically established through COOP/COEP response headers; the deployed site's actual headers and `crossOriginIsolated` value must be checked. The existing GitHub Pages publishing configuration does not itself prove those response headers are present. The proposed `Atomics.wait()` must not run on the main thread; worker synchronization also needs a correct ownership protocol so the renderer never reads a buffer while it is being written.

The repository currently uses static GitHub Pages publishing. GitHub documents Pages as static-file hosting and describes its publishing sources, but an SAB proposal must verify the real deployed response headers rather than assume Pages supplies COOP/COEP.

**Decision:** create FP-16 as a feasibility gate only. No Worker, OffscreenCanvas transfer or SharedArrayBuffer implementation is approved.

### 6. Thermal throttling and battery-saver inference

A sudden 30 Hz rAF cadence is not reliable proof of battery-saver mode. It can also result from display refresh settings, visibility/background behavior, load or browser scheduling. Gradual performance regression is not proof of thermal throttling either.

The Compute Pressure API exposes CPU/thermal pressure where supported, but current browser documentation labels it limited availability / experimental. It can be an optional signal, not a universal dependency or a reason to infer a device's exact temperature. Adaptive quality should respond to sustained measured frame-time degradation and preserve gameplay/simulation semantics where possible; rendering-only quality reductions should be considered first.

**Decision:** create FP-17 to specify evidence-based adaptive-quality signals and guardrails. Do not infer battery saver or thermal state from one rAF interval signature.

### 7. Regression thresholds and p99

p95/p99 frame intervals are useful because they expose jitter that average FPS hides. But a universal `p95 < 18 ms` target is not refresh-neutral: 60 Hz has a nominal 16.67 ms frame interval and 120 Hz has 8.33 ms. Separate frame interval from synchronous callback duration and GPU completion.

Use the observed refresh cadence where known; record p50/p95/p99/max interval, callback-work percentiles, and long-task evidence. Headless CI can catch same-environment relative regressions, but cannot certify mobile thermal behavior or physical touch latency. Stress scenarios should separate normal gameplay from an explicitly activated FLOW solver stress run. Do not simulate thermal throttling by multiplying a variable called `frameMs` and call that a device test.

**Decision:** create FP-18 for a refresh-aware smoothness regression harness. Derive absolute budgets from actual device refresh and baseline evidence; headless thresholds are a regression signal, not a device acceptance substitute.

### 8. Replay determinism and audio-frame sync

The current `Playback` controller advances a presentation clock for the received battle result. FLOW is a decorative page-displacement layer, not the authoritative battle resolver. Fixed timestep alone would not make a simulation bit-for-bit deterministic across platforms; any deterministic cosmetic replay would also need the actual input sequence, seed, iteration count and a defined cross-device tolerance.

Do not couple visual quality changes to authoritative battle outcomes. If FLOW ever becomes part of a recorded cosmetic replay, record its normalized input events and versioned parameters separately from the match result.

The current sound system synthesizes effects through Web Audio. No concrete audio/visual synchronization regression was supplied or demonstrated. A generic “schedule everything 20 ms ahead” rule is not accepted: output latency varies by device, and a fixed offset must be measured against an actual audible/visual event.

**Decision:** no new replay or audio-sync ticket from this proposal. Keep both as future, evidence-triggered investigations.

### 9. Claimed hot spots and native-size drawImage

The repository search found no `drawElementImage` function. The image-data calls found belong to Bleed, Ink Tides and unit-art cutout/preprocessing, not the proposed single fluid grid. The claimed “2–8 ms readback” and “2–4 ms native-size blit win” are not source-verified measurements.

The low-resolution Bleed canvas is deliberately scaled onto the battlefield paper; forcing native-size drawing plus CSS scaling would change sampling and compositing and may not preserve the existing renderer's transform/fallback contract. Profile actual operations before caching, resampling or moving any canvas layer.

**Decision:** do not create a ticket for the claimed DOM-to-canvas hotspot. FP-01/FP-09 already require measured hotspot identification and allocation evidence.

## Supplementary tickets created from this review

- **FP-12 — Validate FLOW advection against grid spacing and measured velocity.** Only relevant if ordinary play or an explicitly approved feature actually activates FLOW.
- **FP-13 — Measure input-to-visible-ink latency.** Preserve current coalescing and predicted-tip safety; combine browser instrumentation with physical-device evidence.
- **FP-14 — Audit canvas readback and context attributes.** Evidence-gated; no speculative `alpha:false`/canvas split.
- **FP-15 — GPU fluid backend feasibility.** WebGL2/FBO/float-format investigation only; no rewrite.
- **FP-16 — Worker and shared-memory deployment feasibility.** Check real cross-origin isolation and buffer ownership first.
- **FP-17 — Thermal/battery-aware quality policy.** Use sustained performance evidence; pressure APIs are optional when available.
- **FP-18 — Refresh-aware performance regression harness.** Separate rAF intervals, callback cost and physical-device acceptance.

All eight conclusions in the ticket table are proposals and acceptance criteria. They do not approve implementation or reassign Ship ownership.

## External technical references

- [Event Timing API — W3C](https://www.w3.org/TR/event-timing/) — input delay, handler duration and presentation-delay model; pointer-move coverage is limited.
- [PerformanceEventTiming — MDN](https://developer.mozilla.org/en-US/docs/Web/API/PerformanceEventTiming) — supported event timing properties and browser availability.
- [Compute Pressure API — MDN](https://developer.mozilla.org/en-US/docs/Web/API/Compute_Pressure_API) — limited availability / experimental pressure observation.
- [SharedArrayBuffer — MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer) — secure context and cross-origin-isolation requirements.
- [Atomics.wait() — MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics/wait) — blocking behavior and main-thread restriction.
- [EXT_color_buffer_float — Khronos](https://registry.khronos.org/webgl/extensions/EXT_color_buffer_float/) — WebGL floating-point render-target capabilities.
- [EXT_color_buffer_half_float — Khronos](https://registry.khronos.org/webgl/extensions/EXT_color_buffer_half_float/) — half-float framebuffer support.
- [What is GitHub Pages? — GitHub Docs](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) and [Creating a GitHub Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) — static publishing model and platform capabilities.

## Ownership and validation boundary

Easel owns this source review and the supplementary ticket criteria. Ship Claude retains runtime implementation, profiling and tests. No runtime paths are assigned to ChatGPT by this review. The source was reviewed from GitHub; no performance run, browser test, device test, GPU timing capture or solver stress test was performed.
