# Painter Hub prototype — validation record

**Status:** Automated source/state checks pass. Browser rendering, assistive-technology, physical-device and player validation remain not tested.

## Automated checks

Executed with **Node.js v22.16.0** against a local source snapshot. The copied `app.mjs` and `tests/prototype.test.mjs` were checked against the current GitHub blob IDs before test execution; both matched the committed source exactly. The `index.html` snapshot also matched its repository blob. The live stylesheet was separately read back from the repository and its accessibility/responsive hooks were checked directly.

Commands:

```bash
node --check easel/drafts/49-meta-progression/prototype/app.mjs
node --check easel/drafts/49-meta-progression/prototype/tests/prototype.test.mjs
node --test easel/drafts/49-meta-progression/prototype/tests/prototype.test.mjs
```

Result: **7 tests passed, 0 failed.**

Coverage:
1. Four secondary destinations flank one central Battle action in the required order.
2. Each secondary destination can return to Battle with one action.
3. Tutorial completion reaches a result; Battle Again returns to the match-ready Home state.
4. Ink, Crayon, Pencil and Powder selection update the swatch preview state; unknown media is rejected.
5. Road labels competitive rating separately from account/campaign progress.
6. P0 screen markup omits chest/timer/daily-claim/shard/premium/duplicate-conversion systems and unsupported numeric upgrade values.
7. Static entry point, accessible live regions, focus styling, reduced-motion and safe-area hooks are present.

## Repository source read-back

The exact current `main` files were fetched after commits and checked:

- `index.html` contains Army → Road → one central Battle action → Studio → Folio; only one `data-action="battle"` control exists.
- `styles.css` contains `:focus-visible`, `prefers-reduced-motion` and `safe-area-inset-bottom` handling.
- `app.mjs` exports the deterministic state transition and rendering functions used by the tests.
- The regression file contains seven Node built-in test cases.

## Not tested / not claimed

- Chromium headless was attempted, but the local browser process failed to initialize its GPU process; a software-rendering fallback did not complete within the test window. No browser screenshot or rendered-page interaction pass is claimed.
- A local HTTP smoke test did not complete because the execution environment refused the local connection.
- No physical phone/tablet, 320/360/390/430px device rendering, landscape, safe-area behavior on hardware, screen-reader/assistive-technology, keyboard-only human walkthrough, color-vision review or player-comprehension test was performed.
- No live game rules, battle service, matchmaking, inventory, reward delivery, account, analytics or runtime integration was tested.

## Review disposition

**Pass for continued Easel concept iteration only.** The code and automated checks support the disconnected information architecture and deterministic prototype interactions. This is not production acceptance, gameplay-rule approval, accessibility certification or evidence that the proposed navigation should be shipped. Keep META-02 (#48), META-11 (#57) and META-12 (#58) open for owner review and the manual checks above.
