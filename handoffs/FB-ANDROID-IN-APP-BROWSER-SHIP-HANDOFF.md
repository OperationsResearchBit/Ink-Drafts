# Facebook Android in-app browser fix — ship handoff

**Date:** 29 December 2026  
**Runtime owner:** Claude  
**Working studio:** Ink-Drafts  
**Status:** Runtime fallback is committed; ship validation is incomplete.

## Verified live state

- Ink-Skirmish `main` is at `a92f6fbfcf77894fa76aa988ac37471612462f78`.
- `docs/game/gl2d.js` is loaded before `cloth-gl.js`.
- `cloth-gl.js` selects `flatGL()` when WebGL context creation returns null.
- GitHub Pages, server tests, and itch.io deployment succeeded for `a92f6fb`.
- The current `.github/workflows/tests.yml` runs only the server test suite. Its green result is not browser-renderer evidence.
- No open PR currently appears to be carrying the Facebook/WebGL fallback work.

## Required runtime work — Claude owns these files

1. Fetch latest `main` before editing. Preserve the existing fallback and normal WebGL path.
2. Harden `flatGL()`:
   - Handle `view.getContext('2d') === null` without throwing from the animation loop. Fail visibly and safely rather than crashing.
   - Replace `pos.at(-1)` with `pos[pos.length - 1]` unless the minimum Android WebView version is explicitly known to support `Array.prototype.at`.
   - Guard zero/invalid `view.clientWidth`, empty/short `pos`, and invalid geometry before drawing.
3. Audit canvas sizing in `frame.js`. The current expressions `view.width!==W*d|0` and `view.height!==H*d|0` need explicit grouping and review: compare against the integer backing dimensions, e.g. `(W*d)|0`, not an accidentally coerced boolean. Verify fractional DPR does not resize/reset the canvas every animation frame.
4. Verify that CSS-pixel mesh coordinates are scaled exactly once to backing-store pixels, preserving aspect ratio, clipping, and pointer/stroke alignment in portrait and landscape.
5. Keep the hidden `src` canvas as the authoritative battlefield painter. Do not add a second map/token/order renderer.
6. Keep the fallback module within the repository's 2,048-byte client-module limit, measured by the actual project guard. Do not remove safety checks to meet the limit.
7. Treat these failure modes separately:
   - WebGL context unavailable at startup (the existing fallback case).
   - WebGL context exists but shader/program initialization fails.
   - WebGL context is lost after startup.
   Do not claim the latter two are fixed unless implemented and tested.

## Required validation

Run against the exact final commit SHA:

- `node --check` on affected JavaScript files.
- The full existing server test suite.
- The project's actual 2,048-byte client-module guard.
- A normal-WebGL browser run.
- A forced-null-WebGL run proving the 2D path renders parchment, terrain, squads, objectives, and current orders.
- Portrait and landscape, fractional DPR (at least 1.25 and 1.5), resize, and return-from-background checks.
- Touch/pointer hit-testing and stroke alignment in both renderer paths.
- A physical Android Facebook in-app browser test, with device model, Android version, Facebook app/WebView version, orientation, exact tested SHA, and screenshots or video.

If physical-device access is unavailable, report that limitation clearly. Do not label the fix fully shipped or Facebook-verified on the strength of CI, desktop emulation, or a successful Pages deployment.

## Release acceptance

The fix is ready to call shipped only when:
- The fallback and normal WebGL paths both pass the relevant checks.
- The exact tested SHA has green CI and the Pages deployment is confirmed for that SHA.
- The Facebook Android in-app browser evidence is recorded, or the release is explicitly marked as awaiting device verification.

Commit runtime changes to `Ink-Skirmish/main` under Claude's ownership. Keep this handoff in Ink-Drafts; do not modify Easel-owned files or move/delete existing draft files.
