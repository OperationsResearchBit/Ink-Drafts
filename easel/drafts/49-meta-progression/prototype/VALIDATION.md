# Painter Hub prototype — validation record

**Status:** Ten committed regression cases pass in an isolated JavaScript harness using exact GitHub-readback source. The native Node `node --test` command was not run against a local checkout. Browser rendering, assistive-technology, physical-device and player validation remain not tested.

## Automated checks

Executed as an **isolated JavaScript harness** against the exact source strings fetched from current GitHub `main`: `app.mjs`, `tests/prototype.test.mjs`, `index.html` and `styles.css`. The committed app module was evaluated after stripping only ES-module export keywords; the committed test callbacks were executed with a small Node-assert-compatible shim and a read-file shim backed by the exact repository read-backs. This is a useful execution of the committed test logic and application functions, but it is **not** a native Node test-runner invocation. A local native `node --test` run could not be performed because the environment had no repository checkout and outbound GitHub DNS/network access failed.

Commands:

```bash
node --check easel/drafts/49-meta-progression/prototype/app.mjs
node --check easel/drafts/49-meta-progression/prototype/tests/prototype.test.mjs
node --test easel/drafts/49-meta-progression/prototype/tests/prototype.test.mjs
```

Current isolated-harness result: **10 tests passed, 0 failed**. The mounted UI event case exercises event wiring through the actual `mountPrototype` function: dock navigation, Battle, tutorial completion, campaign start, match completion, Battle Again, Studio medium selection and the polite status text. The suite also covers the full tutorial → campaign → sample match → result → Battle Again flow, rejects out-of-order completion, and checks the narrow/default responsive CSS breakpoints, five-column dock and safe-area layout hooks. Run the documented native Node commands in a normal checkout before merge/production consideration.

Coverage:
1. Four secondary destinations flank one central Battle action in the required order.
2. Each secondary destination can return to Battle with one action.
3. Tutorial completion reaches the introductory campaign; the chapter leads to a sample match, then a result; Battle Again enters a new sample match state.
4. Ink, Crayon, Pencil and Powder selection update the swatch preview state; unknown media is rejected.
5. Road labels competitive rating separately from account/campaign progress.
6. Campaign/match/result screen markup omits chest/timer/daily-claim/shard/premium/duplicate-conversion systems and unsupported numeric upgrade values.
7. Out-of-order campaign and match completion actions are rejected.
8. Static entry point, accessible live regions, focus styling, reduced-motion and safe-area hooks are present.
9. `mountPrototype` wires the dock, Battle action, tutorial, campaign, match result and Studio selector to the expected state and accessible status label.
10. Responsive CSS declares the narrow/default width breakpoints, fluid dock width, five-column dock and safe-area bottom inset.

## Repository source read-back

The exact current `main` files were fetched after commits and checked:

- `index.html` contains Army → Road → one central Battle action → Studio → Folio; only one `data-action="battle"` control exists.
- `styles.css` contains `:focus-visible`, `prefers-reduced-motion` and `safe-area-inset-bottom` handling.
- `app.mjs` exports the deterministic state transition and rendering functions used by the tests.
- The regression file contains nine Node built-in test cases. All nine callback bodies passed in the isolated harness; the native `node --test` runner has not been executed against a local checkout.

## Not tested / not claimed

- Chromium headless was attempted, but the local browser process failed to initialize its GPU process; a software-rendering fallback did not complete within the test window. No browser screenshot or rendered-page interaction pass is claimed.
- A local HTTP smoke test did not complete because the execution environment refused the local connection.
- No physical phone/tablet, 320/360/390/430px device rendering, landscape, safe-area behavior on hardware, screen-reader/assistive-technology, keyboard-only human walkthrough, color-vision review or player-comprehension test was performed.
- No live game rules, battle service, matchmaking, inventory, reward delivery, account, analytics or runtime integration was tested.

## Review disposition

**Pass for continued Easel concept iteration only.** The code and automated checks support the disconnected information architecture and deterministic prototype interactions. This is not production acceptance, gameplay-rule approval, accessibility certification or evidence that the proposed navigation should be shipped. Keep META-02 (#48), META-11 (#57) and META-12 (#58) open for owner review and the manual checks above.


## P0 journey extension — 2027-01-01

Independent review against META-01/#47 and META-03/#49 found that the first pass skipped the campaign bridge. The flow was extended in the existing owned source paths:

- Completing the tutorial now opens an introductory campaign chapter.
- Starting the chapter opens a clearly labelled sample match state.
- Completing that sample state opens a result with a non-numeric progress/skill-choice placeholder.
- Battle Again enters a new sample match state.
- The app rejects out-of-order campaign/match completion actions.

This is not a real match simulator and does not assert a live campaign rule, reward, card ID/effect, rating change or threshold. At the time of this journey extension, the eight-case suite had not yet been executed. The subsequent mounted-interaction extension supersedes that interim status: the current nine-case suite passed in the isolated harness described above. The previous 7/7 baseline applies only to the earlier prototype revision.


## Mounted interaction regression extension — 2027-01-01

A ninth test was added after the initial eight-case suite to exercise the actual mounted UI event wiring rather than only the pure transition functions. It builds a minimal DOM contract stub and drives the registered click handlers through:

- Army/Road/Studio/Folio destination state updates and `aria-current` assignment;
- the fixed Battle action opening the tutorial;
- tutorial completion opening the campaign;
- campaign start opening the sample match;
- match completion opening the result;
- Battle Again starting the next sample match and restoring the Battle label;
- Studio medium selection updating the live preview markup and polite status text.

The first run exposed an error in the test's mock Battle-button attribute storage; the mock was corrected and the full suite rerun. **Isolated harness result: 9/9 passed.** This verifies the committed application functions and committed test callbacks as read back from GitHub, but it does not substitute for running the native Node test runner on a normal checkout.

## Environment limitation

The execution container has Node.js and Chromium binaries, but could not resolve GitHub raw hostnames or establish the local HTTP smoke-test connection. The committed prototype's files were therefore validated by direct GitHub read-back and the isolated in-memory harness. No screenshot, live browser interaction, visual viewport audit or physical-device validation is claimed.

## Responsive width specification and regression — 2027-01-01

The prototype README now explicitly describes the intended 320px, 360px, 390px and 430px layouts and the unverified landscape fallback. A tenth regression case checks the committed CSS for the narrow (max-width 380px) and wider (min-width 700px) breakpoints, fluid dock width, five-column dock structure and safe-area bottom inset. This protects the authored responsive rules from accidental removal; it does not prove rendered fit at those widths.

**Latest isolated-harness result: 10/10 passed, 0 failed.** The harness used exact GitHub-readback app/test/HTML/CSS content. Native `node --test` still has not been run, and browser rendering/device/assistive-technology/player validation remains outstanding.