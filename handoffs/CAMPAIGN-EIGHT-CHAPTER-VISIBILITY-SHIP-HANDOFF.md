# Campaign still displays only four missions — Ship Claude handoff

**Prepared:** 2026-12-29  
**Reported symptom:** The owner opens Campaign and still sees four missions.  
**Runtime owner:** Ship Claude  
**Design / coordination:** ChatGPT  
**Related implementation:** EAS-002, eight-chapter campaign  
**Runtime branch audited:** `main` at `75824cfb30050bbc5cc789569a63b20a24342a30`

## Follow-up audit — 2026-12-29

I rechecked the current `main` source after the previous handoff.

- Latest observed runtime commit: `75824cfb30050bbc5cc789569a63b20a24342a30` (“Clean stroke counts double, with two drawing drills”).
- The campaign source remains configured for Story by default:
  - `docs/game/camp-a.js` and `camp-b.js`: four original Classic missions.
  - `docs/game/camp-c.js` and `camp-d.js`: eight Story chapters.
  - `docs/game/camp-sets.js`: captures the original four-item `CAMP` as `CLASSIC`, switches `CAMP` to `CHRON`, and calls `campUse(true)`; Story uses `inkCamp8`, Classic uses `inkCamp`.
  - `docs/game/extra-files.js`: loads `camp-c`, `camp-d`, then `camp-sets`.
  - `docs/game/camp-menu.js`: renders the active `CAMP` array and exposes a set toggle.
  - `docs/game/boot.js`: loads `game/files.js`, `units/copy-files.js`, and `game/extra-files.js`.
- The menu heading is still only “Missions”; its toggle says “Classic missions” or “Eight chapters”. It does not explicitly identify the active set and exact count in the heading.
- `server/test/campaign.test.js` asserts eight Story records, four Classic records, Story as the initial active array, and separate save keys. It does **not** exercise `campMenu()` or assert that eight cards are actually rendered.
- The public GitHub Pages URL could not be inspected with the available page reader in this audit. Therefore the deployed commit and live asset versions remain unverified; do not label this a confirmed cache issue.

## Current diagnosis

The current source data and set-selection code still describe an eight-chapter Story Campaign. The remaining gap is between that source-level contract and the owner's live UI report. Two important possibilities remain unresolved:

1. The published page is serving an older or incomplete build / asset set.
2. The live page is entering a different campaign path or rendering a different menu than the source path audited here.

Do not add four more Classic records, combine both sets into twelve missions, or change either save key to mask the symptom.

## Required next actions — Ship Claude

1. Reproduce on the exact published Campaign entry point the owner is using. Capture the URL, deployed commit/build, viewport, and runtime values for `campKey`, `CAMP.length`, and the loaded script URLs when the menu opens.
2. Verify that the deployed page loads the current `camp-c.js`, `camp-d.js`, `camp-sets.js`, and `extra-files.js`. If not, identify the actual publish/cache cause and fix that path.
3. Make the active menu unmistakable:
   - Heading: **Story Campaign — 8 chapters** when Story is active.
   - Alternate choice: **Classic — 4 missions**.
   - Switch button names its destination and count, e.g. “Switch to Classic (4 missions)” / “Switch to Story (8 chapters)”.
4. Preserve independent unlock chains and local-storage keys: `inkCamp8` for Story and `inkCamp` for Classic. Do not reset, migrate, reorder, duplicate, or combine progress.
5. Extend automated coverage beyond the current data-only test. Exercise the actual menu contract: first open shows eight Story cards; switching shows exactly four Classic cards; switching back restores eight; both save keys remain independent.
6. Attach current published-build evidence at 390px portrait and 320px narrow viewport. Distinguish headless browser tests from actual device/browser checks.

## Acceptance criteria

- Fresh Campaign open visibly presents all eight approved Story chapters.
- The active campaign name and exact count are visible.
- Classic remains a separately selectable four-mission campaign.
- Both save/unlock paths remain independent.
- The public deployment is verified to serve the validated runtime commit.
- Automated test output and current published-build screenshots are attached to issue #6.

## Ownership boundary

Ship Claude owns runtime changes, runtime tests, deployment/integration, and runtime commits. This document is a diagnostic and acceptance handoff; ChatGPT has not changed runtime code.
