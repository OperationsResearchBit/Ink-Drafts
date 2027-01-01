# Validation record — Replay Studio sandbox

**Status:** Node syntax and regression checks passed; local static-server smoke check passed; full browser navigation remains blocked by the execution environment.

## Automated checks

Runtime: Node.js `v22.16.0`.

```sh
npm run check
npm test
```

- `npm run check`: passed syntax checks for 11 JavaScript source/test files.
- `npm test`: **33/33 passed**, 0 failed, skipped or todo.
- Replay data tests cover public-only records, unsupported/private fields, stable IDs, coordinate/score validation and required first/final beat types.
- Controller tests cover deterministic stepping, boundaries, speed, pause/replay, subscriptions, end-of-replay and scheduler cleanup.
- Viewport tests cover pointer capture, pointerup, pointercancel, lost capture, malformed wheel input, zoom anchoring/bounds, destroy cleanup, invalid bounds and fullscreen supported/unsupported behavior.
- Controls tests use a small DOM test double to cover semantic button types/labels, speed options, keyboard step/play/pause/jump, non-interception of buttons/selects/editable fields, reduced-motion preference detection, visible-focus/reduced-motion stylesheet declarations and listener cleanup. This is not a real browser or screen-reader test.

## Static HTTP smoke check

Started Python's local static HTTP server and fetched the page plus all nine linked CSS/ES-module paths. All ten requests returned HTTP 200 with non-empty content:

- `/` and `/index.html`
- `/styles.css`
- `/src/main.js`
- `/src/core/beat-schema.js`
- `/src/core/playback-controller.js`
- `/src/data/replay-beats.js`
- `/src/ui/map-viewport.js`
- `/src/ui/replay-hud.js`
- `/src/ui/step-controls.js`

This confirms the static server can serve the app and its source assets; it does not execute JavaScript in a browser.

## Browser smoke check attempted

A headless Chromium launch was attempted against the local static server and a `file://` entry point. Browser navigation returned `net::ERR_BLOCKED_BY_ADMINISTRATOR`, and Chromium did not produce a rendered DOM or screenshot. This is an environment restriction, not a successful browser test.

## Remaining browser/device checks

- Open the static page at desktop, narrow mobile and landscape viewports; verify board sizing and pan/zoom usability.
- Verify the initial board snapshot and all six replay beats render and update.
- Step backward/forward, play to recap, replay, pause and change speed.
- Drag/pan, wheel zoom, use zoom controls, reset view and try fullscreen where supported.
- Use keyboard focus and ArrowLeft / ArrowRight / Space / Home / End; confirm visible focus and predictable focus after state changes.
- Enable the operating system's reduced-motion preference and inspect the full presentation.
- Test with at least one screen reader and inspect a browser console for uncaught errors.
- Test touch/stylus pointer behavior on a physical device.

## Evidence limits

Node tests and the local HTTP smoke check do not prove screen-reader quality, actual browser event behavior, visual polish, touch/stylus behavior, cross-browser fullscreen behavior, performance or player acceptance. Those checks remain open and must not be inferred from passing automated tests.
