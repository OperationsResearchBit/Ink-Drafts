# FP-01 — DevTools measurement harness and run sheet

**Parent:** [FP-01 baseline protocol](FP-01-BASELINE-MEASUREMENT-PROTOCOL.md)  
**Prepared:** 2026-12-31  
**Status:** Easel handoff aid; temporary browser-console instrumentation only. No runtime assignment.  
**Source snapshot:** Ink-Skirmish `main` head `e91af531ebc0ca3a1ef1b2ae929ee8a8bbbb406e`; latest runtime code commit observed `e5076385e070273e3fe0174c54716ed70a1ef926`. The intervening commits inspected for this guide are Easel/queue/documentation changes.

## Goal

Give Ship a repeatable way to count the actual `FLOW.step()` calls and measure the main animation callback without adding a file to the game, changing the solver, or enabling any effects.

This is a diagnostic aid, not a production module. Run it in the DevTools Console on the top-level game page after the game has loaded. A full page reload removes the instrumentation.

## 1. Temporary console snippet

Paste the full snippet below into the page's DevTools Console:

```js
(() => {
  if (window.__inkFP01 && !window.__inkFP01.stopped) {
    throw new Error("FP-01 instrumentation is already active. Run __inkFP01.stop() first.");
  }
  if (typeof FLOW === "undefined" || typeof gl === "undefined") {
    throw new Error("Run this in the game page context after the game modules have loaded.");
  }

  const flow = FLOW;
  const context = gl;
  const CAP = 8192;
  const series = () => {
    const data = new Float32Array(CAP);
    let count = 0;
    return {
      add(value) {
        data[count % CAP] = value;
        count++;
      },
      count() { return count; },
      summary() {
        const length = Math.min(count, CAP);
        const start = (count - length) % CAP;
        const values = new Array(length);
        for (let i = 0; i < length; i++) values[i] = data[(start + i) % CAP];
        values.sort((a, b) => a - b);
        const at = q => values.length ? values[Math.min(values.length - 1, Math.floor((values.length - 1) * q))] : null;
        return {
          total: count,
          retained: length,
          p50: at(0.50),
          p95: at(0.95),
          p99: at(0.99),
          max: values.length ? values[values.length - 1] : null
        };
      }
    };
  };

  const frameGap = series();
  const frameWork = series();
  const flowFrameWork = series();
  const flowStepWork = series();
  const flowStepDt = series();
  const flowUploadWork = series();

  let active = true;
  let lastFrameTimestamp = 0;
  let flowFrameCalls = 0;
  let flowFrameAwakeCalls = 0;
  let flowStepCalls = 0;
  let flowUploadCalls = 0;
  const startedAt = performance.now();

  const originalStep = flow.step;
  const originalFlowFrame = flow.frame;
  const wrappedStep = function (dt) {
    flowStepCalls++;
    flowStepDt.add(dt);
    const start = performance.now();
    try {
      return originalStep.apply(this, arguments);
    } finally {
      flowStepWork.add(performance.now() - start);
    }
  };
  const wrappedFlowFrame = function (dt, on) {
    flowFrameCalls++;
    if (flow.awake) flowFrameAwakeCalls++;
    const start = performance.now();
    try {
      return originalFlowFrame.apply(this, arguments);
    } finally {
      flowFrameWork.add(performance.now() - start);
    }
  };

  flow.step = wrappedStep;
  flow.frame = wrappedFlowFrame;

  const nativeRAF = window.requestAnimationFrame;
  const wrappedRAF = function (callback) {
    if (!callback || callback.name !== "frame") return nativeRAF.call(window, callback);
    return nativeRAF.call(window, timestamp => {
      if (!active) return callback(timestamp);
      if (lastFrameTimestamp) frameGap.add(timestamp - lastFrameTimestamp);
      lastFrameTimestamp = timestamp;
      const start = performance.now();
      try {
        return callback(timestamp);
      } finally {
        frameWork.add(performance.now() - start);
      }
    });
  };

  let rafPatched = false;
  try {
    window.requestAnimationFrame = wrappedRAF;
    rafPatched = window.requestAnimationFrame === wrappedRAF;
  } catch (_) {}

  let uploadPatched = false;
  let originalTexImage2D;
  let wrappedTexImage2D;
  if (context && typeof context.texImage2D === "function") {
    originalTexImage2D = context.texImage2D;
    wrappedTexImage2D = function () {
      const args = arguments;
      const isFlowGridUpload =
        args.length === 9 &&
        args[3] === flow.NX &&
        args[4] === flow.NY;
      if (!active || !isFlowGridUpload) {
        return originalTexImage2D.apply(this, args);
      }
      const start = performance.now();
      try {
        return originalTexImage2D.apply(this, args);
      } finally {
        flowUploadCalls++;
        flowUploadWork.add(performance.now() - start);
      }
    };
    try {
      context.texImage2D = wrappedTexImage2D;
      uploadPatched = context.texImage2D === wrappedTexImage2D;
    } catch (_) {}
  }

  const report = () => ({
    elapsedMs: Math.round(performance.now() - startedAt),
    viewport: { width: innerWidth, height: innerHeight, dpr: devicePixelRatio || 1 },
    backend: window.WebGLRenderingContext && context instanceof WebGLRenderingContext
      ? "WebGL 1"
      : "Canvas fallback or non-WebGL context",
    awakeNow: !!flow.awake,
    flowGrid: { nx: flow.NX, ny: flow.NY },
    flowFrameCalls,
    flowFrameAwakeCalls,
    flowStepCalls,
    flowStepDtSeconds: flowStepDt.summary(),
    frameIntervalMs: frameGap.summary(),
    frameCallbackWorkMs: frameWork.summary(),
    flowFrameWorkMs: flowFrameWork.summary(),
    flowStepWorkMs: flowStepWork.summary(),
    flowGridUploadCalls: flowUploadCalls,
    flowGridUploadSubmissionMs: flowUploadWork.summary(),
    instrumentation: {
      requestAnimationFramePatched: rafPatched,
      flowStepPatched: flow.step === wrappedStep,
      flowFramePatched: flow.frame === wrappedFlowFrame,
      flowGridUploadPatched: uploadPatched
    }
  });

  const stop = () => {
    active = false;
    if (window.requestAnimationFrame === wrappedRAF) window.requestAnimationFrame = nativeRAF;
    if (flow.step === wrappedStep) flow.step = originalStep;
    if (flow.frame === wrappedFlowFrame) flow.frame = originalFlowFrame;
    if (uploadPatched && context.texImage2D === wrappedTexImage2D) {
      context.texImage2D = originalTexImage2D;
    }
    return report();
  };

  window.__inkFP01 = { report, stop, get stopped() { return !active; } };
  return window.__inkFP01.report();
})();
```

The first already-scheduled game frame may run before the requestAnimationFrame wrapper catches the recurring `frame` callback. Discard the first second of samples after installing the snippet.

The snippet stores bounded numeric samples in preallocated typed arrays. Summary sorting and object creation occur only when `__inkFP01.report()` is called, not in the measured frame callback.

## 2. How to run

1. Open the game at a recorded runtime commit. Wait for assets and the initial page load to settle.
2. Open DevTools Console in the game page's top-level execution context; paste the snippet.
3. Confirm `requestAnimationFramePatched`, `flowStepPatched` and `flowFramePatched` are true. If the upload patch is false, leave upload timing blank rather than forcing a patch.
4. Discard the first second, then run one scenario from the parent protocol for at least 60 seconds.
5. Call `__inkFP01.report()` to collect the current data. Record the scenario and environment beside the returned object.
6. Call `__inkFP01.stop()` at the end. Reload the page before another test scenario to ensure each scenario starts clean.

The ring buffers retain the most recent 8,192 samples per metric. At 120 samples per second this is about 68 seconds; at 60 samples per second it is about 136 seconds. Keep each capture near 60 seconds or export a report before continuing into a longer run.

## 3. Reading the output

- `frameIntervalMs` is the interval between the wrapped game animation callbacks. It is not a guaranteed hardware refresh-rate measurement.
- `frameCallbackWorkMs` is CPU time spent executing the named `frame` callback, including its synchronous JS work. It does not include deferred GPU execution.
- `flowFrameCalls` counts calls to the FLOW frame adapter. It is expected to be called from the game frame loop.
- `flowFrameAwakeCalls` counts adapter calls where `FLOW.awake` was true at entry.
- `flowStepCalls` is the decisive count for whether the CPU fluid solver actually advanced.
- `flowStepDtSeconds` and `flowStepWorkMs` report the solver input step and synchronous CPU time when called.
- `flowGridUploadCalls` counts 9-argument texture uploads whose dimensions match the current FLOW grid. Verify this count against the source and WebGL trace before treating it as definitive.
- `flowGridUploadSubmissionMs` measures the synchronous JavaScript/WebGL command-submission duration only. It is not GPU completion time.
- Percentiles are over the retained sample window, not the entire run if more than 8,192 samples were recorded.

The first already scheduled callback and work outside the named `frame` callback are not represented in the frame callback series. Use the browser Performance panel for broader page activity, layout, paint, long tasks and input-handler traces.

## 4. What this snippet cannot prove

- It does not measure actual display refresh rate. Record that independently when known.
- It does not measure GPU completion; use valid WebGL timer-query tooling when supported, or label GPU timing unavailable.
- It does not diagnose garbage collection by itself. Use heap/Performance tooling and describe pauses as long tasks unless GC is directly identified.
- It does not measure touch-to-photon latency or physical stylus sampling. Use a physical-device recording for that.
- It does not measure real network/server latency or online opponent behavior.
- It does not activate the solver. Do not call `FLOW.splat()`, `FLOW.kick()` or `FLOW.hand()` during ordinary baseline scenarios just to force nonzero results.

## 5. Required evidence to return

For every scenario, attach:
- The report object returned by `__inkFP01.report()`.
- Runtime commit, URL/build, device/browser/OS, viewport, DPR, orientation and browser zoom.
- Observed refresh rate if independently known.
- Reduced-motion and Pixi settings.
- A short note describing visible stutter, input lag or unexpected visual motion.
- A Performance-panel trace or screenshot when frame callback work does not explain observed frame gaps.

For the optional solver stress run, explicitly state that it was manually activated and keep its results separate from all ordinary-play measurements.

## 6. Ownership and safety

This is documentation and a temporary in-page DevTools experiment only. It must not be copied into `docs/game/` or `docs/ink-flow/` as production code. It changes function references in the current page temporarily; `__inkFP01.stop()` restores them where no other script has replaced the wrappers, and a full reload restores the original page state.

Easel owns this guide. Ship Claude owns any runtime instrumentation, profiling harness, tests or performance implementation unless the project owner assigns a distinct exact runtime scope in EASEL-2. No runtime files, settings, tests, gameplay state or server data were changed in preparing this document.
