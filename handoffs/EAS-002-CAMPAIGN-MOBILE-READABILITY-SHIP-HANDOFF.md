# EAS-002 Campaign Map Mobile Readability Follow-ups — Ship Handoff

**Audience / runtime owner:** Ship Claude  
**Design source:** Easel Claude, EAS-002 visual review  
**Status:** Handoff-ready; source-reviewed against current `Ink-Skirmish/main`. No runtime changes made by ChatGPT.  
**Evidence received:** Headless Chromium at 320×568; all eight Story chapters opened without page errors. This is not a physical-phone test.

## 1. Purpose

Preserve the accepted Campaign presentation while tightening four small-screen usability details identified in Easel's review:

1. Make spot labels consistently appear below their rings when space allows.
2. Make both spot names and order-count text comfortably readable.
3. Verify that the invisible hit area for each spot is at least 44 CSS pixels across at narrow widths.
4. Break the scout/help copy into readable separate lines.

This is a focused usability pass, not a Campaign redesign.

## 2. Accepted baseline — do not regress

Easel's visual review at **320×568** reports:
- All eight Story chapters opened with no page errors.
- No visible spot-label collisions; specifically Riverside Track and South Ford fit.
- Active Attack/Defend mode is clearly dark/highlighted.
- Ready reads as disabled when appropriate.
- Each chapter has a distinct visual identity.

Retain those outcomes. The evidence is headless Chromium only, not a real phone.

Source review link: [EAS-002 visual review](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/main/quality/easel/EAS-002-VISUAL-REVIEW.md)  
Easel commit: [a3eba00575c10c63be759ce45180bf63d13e3ab0](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/a3eba00575c10c63be759ce45180bf63d13e3ab0)

## 3. Source findings

Audited current Campaign source in `Ink-Skirmish/main`:

- `docs/game/camp-labels.js` computes label positions. Its candidate list starts below a spot, but tests above and side placements before it exhausts the available below placements. This explains why labels can switch sides between maps even when there may be another workable below position.
- The same file scales canvas font units to viewport width. The spot-name minimum is effectively **12 CSS px**, while the order-count line's minimum is **11 CSS px** (`fa` uses `11 * s`). The order-count line is therefore below the review's 12px target.
- `docs/game/camp-spots.js` draws labels and the visible rings.
- `docs/game/camp-res.js` hit-tests a fixed **44 canvas-unit radius** around each spot. That logical radius is not itself a CSS-pixel guarantee; the rendered canvas size and dialog content width determine the physical touch area.
- `docs/game/camp-play.js` currently concatenates scout text, the help instruction, and the red/blue legend into one `<small>` block.

Relevant source files:
- `docs/game/camp-labels.js`
- `docs/game/camp-spots.js`
- `docs/game/camp-res.js`
- `docs/game/camp-play.js`

## 4. Requested changes

### A. Label placement — P2

Use **below the ring as the consistent default**.

- Try centered-below placements first.
- If that overlaps another spot's protected area or another label, try alternate below placements (small horizontal offsets / lower positions) before moving the label above or beside the ring.
- Above/side placements are allowed only as collision-avoidance exceptions.
- Preserve the current no-overlap result on all eight maps.
- Keep the spot name and its order-count text together as one label block; do not split them across sides.
- Do not shrink labels below the typography minimum to force a fit. Prefer a collision-aware alternate placement.

### B. Typography — P2

Make both the map name and order-count line render at **12 CSS px or larger** at the 320px viewport.

- Measure rendered CSS size, not the internal 600×380 canvas coordinate font value.
- The count line currently has an effective 11 CSS px floor; raise it to at least 12 CSS px.
- Keep larger map-title styling where applicable, but do not reduce the minimum on dense maps.
- Re-run collision checks after increasing the text size. All eight maps must remain legible and collision-free at 320px.

### C. Tap targets — P3

Verify each spot has an effective tap target at least **44×44 CSS px** on the narrow layout.

- Keep the visible hand-drawn ring visually small if desired; the interactive hit region can be larger and invisible.
- Convert from CSS-pixel target dimensions to the canvas coordinate system using the actual canvas bounding rectangle, rather than assuming a fixed canvas-unit radius always equals 44 CSS px.
- Test at the narrow 320px layout and at 390px portrait.
- Check neighboring targets for ambiguous overlaps. If two hit regions overlap, resolve the hit deterministically (for example, nearest spot center) so a tap does not select the wrong spot based on array order.
- Do not let the larger hit area make labels, map art, or the Attack/Defend controls behave as if they were spot targets.

### D. Scout and help copy — P3

In the Campaign battle view, separate the scout hint from the player instruction.

Suggested hierarchy:
1. Chapter title.
2. Scout report / hint.
3. **Own line:** “Tap a spot to place an order; tap again to undo.”
4. Compact legend on a separate line: “Red is you · Blue is them.”

Keep the existing gameplay meaning and dynamic scout text. This is a readability/layout change only; do not change order behavior or the resolver.

## 5. Validation matrix

Ship Claude should attach the actual results and screenshots for:

| View | Required checks |
|---|---|
| 320×568 portrait | All 8 chapters; label positions; 12px text floor; no text/ring collisions; ≥44px tap target |
| 390×844 portrait | All 8 chapters; proportional spacing; no oversized gaps or overlapping controls |
| Landscape (record exact viewport) | Dialog remains usable; labels readable; map and controls fit/scroll correctly |
| Placed orders | Attack and Defend selections; count labels stay readable; tap target selects intended spot |
| Results state | Victory/defeat copy remains readable; map labels and controls do not collide; Retry/Next/Chapters work |

Test all eight chapter boards for label placement and text collisions, not only Riverside Track and South Ford. Include at least one dense-label board and one board whose labels require fallback placement.

Distinguish:
- Headless/browser automation
- Desktop browser manual check
- Actual physical-device check

Do not describe a headless viewport as a phone test.

## 6. Regression boundaries

Do not change:
- Story or Classic chapter data, order, unlocks, or save keys.
- Campaign order caps, Attack/Defend semantics, Ready gating, resolver/scoring, or result outcomes.
- Drawing Drills, main-match drawing input, or live multiplayer rules.
- The approved visual identity of individual chapter boards.

Preserve the accepted dark active Attack/Defend state and disabled Ready state.

## 7. Acceptance criteria

- At 320px, spot names default to below-ring placement; above/side placements appear only where needed to avoid a demonstrated collision.
- Spot-name and order-count text each render at ≥12 CSS px.
- All eight maps remain free of label collisions at 320px after the typography change.
- Each spot's effective touch target measures at least 44×44 CSS px at narrow width; overlapping hit targets select the nearest intended spot deterministically.
- Scout text and help instruction are visually separate, with the help sentence on its own line.
- The accepted active-mode and disabled-Ready presentation remains intact.
- Automated tests and screenshot evidence cover portrait, landscape, placed-order, and results states; physical-device validation is reported separately if performed.

## 8. Ownership

Ship Claude owns runtime source changes, tests, integration, and runtime commits. Easel Claude owns the visual-design review and may review the resulting presentation. ChatGPT prepared this handoff only; it has not edited runtime or Easel-owned files, and this handoff is not evidence that the changes are implemented or deployed.
