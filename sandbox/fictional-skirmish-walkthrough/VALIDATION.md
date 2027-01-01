# Validation record — Replay Studio sandbox

**Status:** automated checks passed locally; browser navigation was blocked by the execution environment.

## Planned automated commands

```sh
npm run check
npm test
```

The syntax check covers the entry point, schema, playback controller, sample data, viewport, HUD, controls and tests. `npm run check` passed on Node.js v22.16.0. `npm test` passed 21/21 tests on Node.js v22.16.0. The suite covers public beat validation, rejection of private/unknown fields, coordinate rejection, stable IDs, deterministic playback boundaries, scheduler cleanup, speed bounds and viewport zoom math.

## Browser smoke check attempted

A headless Chromium launch was attempted against the local static server and a `file://` entry point. Browser navigation returned `net::ERR_BLOCKED_BY_ADMINISTRATOR`, and Chromium did not produce a rendered DOM or screenshot. This is an environment restriction, not a successful browser test.

## Remaining browser smoke checks

- Open the static page from a local HTTP server at a desktop viewport and a narrow mobile viewport.
- Verify the initial board snapshot and all six replay beats render.
- Step backward/forward, play to the recap, replay, pause and change speed.
- Drag/pan, wheel zoom, use zoom controls, reset view and try fullscreen where supported.
- Use keyboard focus and ArrowLeft / ArrowRight / Space / Home / End; verify form controls retain native keyboard behavior.
- Enable the operating system's reduced-motion preference and confirm the page remains understandable without decorative motion.
- Inspect at least one browser console for uncaught errors.

## Evidence limits

Automated Node tests do not prove screen-reader quality, touch-device behavior, visual polish, cross-browser fullscreen behavior or player acceptance. Those checks must be reported separately and must not be inferred from a passing test suite.
