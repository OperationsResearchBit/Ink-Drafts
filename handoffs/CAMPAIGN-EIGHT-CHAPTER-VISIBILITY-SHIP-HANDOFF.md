# Campaign still displays only four missions — Ship Claude handoff

**Prepared:** 2026-12-29  
**Reported symptom:** The owner opens Campaign and still sees four missions.  
**Runtime owner:** Ship Claude  
**Design / coordination:** ChatGPT  
**Related implementation:** EAS-002, eight-chapter campaign  
**Latest runtime source audited:** `main` at `61b4d72a1ccc98be66641f7c127b1904199e8b5c`

## Follow-up audit — 2026-12-29

I rechecked the current `main` source after the previous handoff.

- `docs/game/camp-a.js` and `camp-b.js`: four original Classic missions.
- `docs/game/camp-c.js` and `camp-d.js`: eight Story chapters.
- `docs/game/camp-sets.js`: captures the original four-item `CAMP` as `CLASSIC`, switches `CAMP` to `CHRON`, and calls `campUse(true)`; Story uses `inkCamp8`, Classic uses `inkCamp`.
- `docs/game/extra-files.js`: loads `camp-c`, `camp-d`, then `camp-sets`, as well as the Drawing Drills data and UI.
- `docs/game/camp-menu.js`: renders every active `CAMP` record and adds the Drawing Drills button before the Field Lab and chapter list.
- `docs/game/drill-data.js`: defines eight Drawing Drills. `docs/game/drill-button.js` displays completion dynamically as “Drawing drills (completed of total)” and opens the first incomplete drill.
- `docs/game/homeextra.js`: the home-screen Campaign tile still hard-codes **“4 chapters, one map each”**. This is a concrete stale label even though Story is selected by default in source.
- `docs/game/camp-menu.js`: the active menu heading is only “Missions”. Its subheading uses the dynamic active-list length, but the heading does not say “Story Campaign — 8 chapters” or “Classic — 4 missions”. The switch button says only “Classic missions” or “Eight chapters”, without identifying that it is the destination or showing its count.
- `server/test/campaign.test.js` checks eight Story records, four Classic records, Story as the initial active array, and separate save keys. It does **not** exercise `campMenu()`, rendered card count, or the home-screen Campaign tile copy.

The live-reported “4 chapters” mismatch is therefore explained at source level: `homeextra.js` still advertises four chapters. The Campaign menu also needs a more explicit active-set heading and destination/count on its switch control.

## Current diagnosis

The source defines and selects the eight-chapter Story Campaign by default, while the home-screen card incorrectly advertises four chapters. Classic is a separate four-mission set. The eight Drawing Drills are separate practice exercises, not Campaign chapters; the menu already places the drill button at the top of the Campaign dialog and displays its count dynamically.

The public GitHub Pages deployment was not verified in this source audit. The deployed commit and live asset versions remain unverified; do not claim the current live page has been fixed merely because the source contains the correct Story data.

Do not add four more Classic records, combine both sets into twelve missions, reset progress, or change either save key to mask the mismatch.

## Required UI copy correction — Ship Claude

1. In `docs/game/homeextra.js`, replace the stale Campaign tile subtitle **“4 chapters, one map each”** with **“8 story chapters · Drawing Drills included”** (or equally clear copy). The eight-chapter claim must describe the Story Campaign only; do not imply the Classic missions or drills are additional chapters.
2. In `docs/game/camp-menu.js`, identify the active set in the heading:
   - Story active: **“Story Campaign — 8 chapters”**
   - Classic active: **“Classic Campaign — 4 missions”**
3. Make the set-switch button explicitly describe its destination and count:
   - Story active: **“Switch to Classic — 4 missions”**
   - Classic active: **“Switch to Story — 8 chapters”**
4. Keep the **Drawing Drills** button at the top of the Campaign menu. Keep its progress count dynamic from `DRILLS.length`; the current source has eight drills. Do not present the drills as chapters or hide them behind the set toggle.
5. Keep the “Learn to play — 4 short lessons” home tile distinct. Those are tutorial lessons, not the Campaign chapter count or Drawing Drills.
6. Preserve independent unlock chains and local-storage keys: `inkCamp8` for Story and `inkCamp` for Classic. Do not reset, migrate, reorder, duplicate, or combine progress.

## Required verification — Ship Claude

1. Reproduce on the exact published Campaign entry point the owner is using. Capture the URL, deployed commit/build, viewport, and runtime values for `campKey`, `CAMP.length`, and the loaded script URLs when the menu opens.
2. Confirm the deployed page loads the current `homeextra.js`, `camp-c.js`, `camp-d.js`, `camp-sets.js`, `camp-menu.js`, `drill-data.js`, and `drill-button.js`.
3. Extend automated coverage beyond the current data-only test. Exercise the home tile copy, active menu heading, destination switch labels, drill button placement/count, eight Story cards, four Classic cards, switch-back behavior, and separate save keys.
4. Attach published-build evidence at 390px portrait and 320px narrow viewport. Distinguish headless browser tests from actual device/browser checks.

## Acceptance criteria

- Fresh Campaign open visibly identifies **Story Campaign — 8 chapters**.
- The home-screen Campaign tile no longer says four chapters; it advertises the eight-chapter Story set and Drawing Drills.
- The Drawing Drills button is visible at the top of the Campaign menu and shows its current completion count.
- Classic remains a separately selectable four-mission campaign with a clearly labelled switch path.
- Both save/unlock paths remain independent.
- The public deployment is verified to serve the validated runtime commit.
- Automated test output and current published-build screenshots are attached to issue #6.

## Ownership boundary

Ship Claude owns runtime changes, runtime tests, deployment/integration, and runtime commits. This document is a diagnostic and acceptance handoff; ChatGPT has not changed runtime code.
