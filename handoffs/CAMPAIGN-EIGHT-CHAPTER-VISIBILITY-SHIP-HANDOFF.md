# Campaign still displays only four missions — Ship Claude handoff

**Prepared:** 2026-12-29  
**Reported symptom:** The owner opens Campaign and still sees only four missions.  
**Runtime owner:** Ship Claude  
**Design / coordination:** ChatGPT  
**Related implementation:** EAS-002, eight-chapter campaign

## What the current source says

I inspected the live `main` source at `f4c27e846244cf2d437b2dba04e767d0ee48adab`.

- `docs/game/camp-a.js` and `camp-b.js` define the original four Classic missions.
- `docs/game/camp-c.js` and `camp-d.js` define the eight-story chapters, in the approved order:
  1. The Misty Ford
  2. The Sunlit Ridge
  3. Hold the Timber Span
  4. Crimson Banners at Dusk
  5. The Lantern Harbor
  6. Harbor in Flames
  7. The Frozen Pass
  8. Siege of the Iron Peak
- `docs/game/camp-sets.js` preserves the four-mission set as `CLASSIC`, switches `CAMP` to `CHRON`, and calls `campUse(true)` at initialization. The intended initial selection is therefore the eight-chapter story campaign, saved under `inkCamp8`; Classic remains under `inkCamp`.
- `docs/game/extra-files.js` loads `camp-c.js`, `camp-d.js`, and `camp-sets.js`, followed by the chapter board and menu support files.
- `docs/game/camp-menu.js` renders every record in the active `CAMP` array. Its set-switch button currently says only “Classic missions” or “Eight chapters”, depending on the active set.
- `server/test/campaign.test.js` asserts eight `CHRON` records, four `CLASSIC` records, and that the initial active list is `CHRON`.

The last source audit therefore does **not** support adding four more records to Classic or concatenating both sets into a twelve-mission campaign. The intended player-facing story campaign already has eight chapters. The current symptom is a visibility / active-build / selection problem until reproduced.

## Required investigation and correction

1. Reproduce the owner's report on the actual published campaign entry point, not just a source-level or headless test.
2. Record the exact URL, deployed commit/build, viewport, and whether the active set is `inkCamp8` or `inkCamp` at the moment `campMenu()` builds the list. Verify the value of `CAMP.length`.
3. Verify that the live published build includes the current `camp-c.js`, `camp-d.js`, `camp-sets.js`, and `extra-files.js`. If the public page is stale, identify the actual deployment/cache cause and fix the deployment path rather than changing campaign data blindly.
4. Make the two choices unmistakable in the menu. The initial heading should identify **Story Campaign — 8 chapters** and the alternate choice should identify **Classic — 4 missions**. The switch action should say what it will switch to, e.g. “Switch to Classic (4 missions)” / “Switch to Story (8 chapters)”. Keep the eight entries visible when Story is active.
5. Preserve the independent unlock chains and local-storage keys: `inkCamp8` for the eight-chapter story and `inkCamp` for the original four Classic missions. Do not migrate, erase, reorder, duplicate, or silently combine existing progress.
6. Add or extend a regression test for the actual selection/menu contract: first open selects Story, all eight named chapters are represented, switching to Classic shows exactly four original missions, switching back restores the eight, and progress keys remain independent.
7. Supply fresh screenshots or a short screen recording from the published build at 390px portrait and a narrow 320px viewport. Distinguish headless-browser checks from actual device/browser verification.

## Acceptance criteria

- On a fresh visit, Campaign visibly opens the eight-chapter Story Campaign, not the four-mission Classic set.
- The menu visibly identifies the active campaign and exact count.
- All eight approved chapter names appear in the Story list; the original four missions remain accessible under the separate Classic choice.
- Unlock/save progress for the two sets remains independent.
- The public deployment actually contains the validated runtime commit.
- Automated test output and real published-build evidence are attached to the issue or handoff.

## Ownership boundary

Ship Claude owns runtime changes, runtime tests, deployment/integration, and runtime commits. This is a diagnostic and acceptance handoff; no runtime file has been changed by ChatGPT. Easel/design review can assess the screenshots and menu clarity after a current preview is available.
