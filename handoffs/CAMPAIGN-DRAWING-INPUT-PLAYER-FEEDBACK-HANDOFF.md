# Campaign drawing input — player-feedback handoff

**Date:** 2026-12-29  
**Status:** Source-reviewed; handoff-ready; runtime change not made  
**Runtime owner:** Ship Claude  
**Draft owner:** ChatGPT  
**Source commit audited:** Ink-Skirmish `main` at `61b4d72a1ccc98be66641f7c127b1904199e8b5c`

## Player feedback and why it matters

A player reached the opening screen but did not get around to the Drawing Drills. The drills are already placed at the top of the Campaign menu, so the response should simply point them there as an optional practice path.

A separate and more important usability report is that **Campaign does not let the player draw**. This is not just a discoverability problem: Campaign currently uses a different interaction model from the core game and from the Drawing Drills. The player is told Ink Skirmish is about drawing orders, then enters Campaign and is asked to tap objectives.

Relevant existing player-learning material:
- `quality/PLAYTEST.md` — physical-device drawing, touch, and order-confirmation checks.
- `quality/drafts/game/LEARN-TO-PLAY-AND-PEN-CONTROL-TICKET-HANDOFF.md` — optional drills and pen-control ownership.
- `quality/drafts/game/PEN-CONTROL-FIRST-SLICE-AUDIT.md` — verified pointer/order path and UI-only first-slice guardrails.
- `quality/drafts/game/NEW-PLAYER-ORIENTATION-ATTRACTION.md` — the product promise: draw orders, then watch the battle unfold.

## Current source finding

The Campaign interaction is intentionally tap-to-place in the current source:

- `docs/game/camp-play.js` registers `cv.onclick` and calls `campTap(...)`.
- `docs/game/camp-res.js` maps a click coordinate to a nearby spot, then increments/decrements the selected attack or defense count. It does not collect a stroke.
- `docs/game/camp-play.js` tells the player: “Tap a spot to place an order; tap again when out to undo.”
- Campaign uses its own offline spot-count resolver (`campResolve`); it is not the live 5v5 route-combat resolver.
- By contrast, `docs/game/drill-pad.js` uses pointer down/move/up, pointer capture, and collected stroke points. The main match also has a drawn-stroke path.

**Conclusion:** the reported inability to draw in Campaign is confirmed by source. It is not evidence of a broken pointer handler: Campaign currently has no drawing input. It is a product/interaction inconsistency that needs an explicit runtime decision.

## Recommendation

Make Campaign accept drawn orders while preserving its current offline mission rules and save data. Do not turn this into a combat rewrite.

### Proposed interaction

1. Keep the existing Attack and Defend mode buttons.
2. In Attack mode, the player draws an arrow; its **tip** must land on a campaign objective to place the order.
3. In Defend mode, the player draws a guard line; its **middle** must land on a campaign objective to place the order.
4. Show the stroke as it is drawn, using the existing red/blue team palette and the same visual language as the Drawing Drills.
5. On pointer-up, validate the stroke and add exactly one order to the selected objective. A tap or too-short stroke must not silently count as a drawn order.
6. Preserve the existing order caps, undo behavior, Ready gating, campaign result calculation, star scoring, and local save keys unless the owner separately approves a change.
7. Keep a clear non-drawing way to undo an order (for example, tap the already-selected objective only when no stroke is in progress), and explain that behavior in the UI.

This is a compatibility proposal, not a claim that Campaign already uses the main game's server-side attack-side, route-arrival, or guard-interception mechanics. The Campaign resolver should remain unchanged for this first slice.

### Alternative if drawing cannot be added now

Do not disguise tap placement as drawing. Label the mode plainly as a simplified Campaign command board, explain that it uses taps, and give the player an obvious route back to the main drawing practice/match mode. This is a fallback, not the preferred experience, because it preserves the mismatch the player noticed.

## Acceptance criteria

### Input and feedback
- [ ] Campaign Attack accepts a visible drawn stroke and selects the objective from its tip.
- [ ] Campaign Defend accepts a visible drawn stroke and selects the objective from its middle.
- [ ] Pointer capture keeps the stroke active when the pointer moves outside the canvas bounds.
- [ ] Pointer cancel, lost capture, dialog close, and orientation change cannot leave a stuck/invisible partial order.
- [ ] Too-short or off-target strokes are rejected with a clear message and do not consume an order.
- [ ] A valid stroke visibly confirms the objective and order type.
- [ ] Touch and mouse both work; the canvas prevents page scrolling only while drawing.
- [ ] The player can distinguish drawing, undoing, switching Attack/Defend, and Ready.

### Preserve Campaign behavior
- [ ] Attack/defense order caps remain unchanged.
- [ ] Ready remains disabled until the required orders are placed.
- [ ] Existing mission resolver, win/loss, stars, Retry, Next, and unlock rules remain unchanged.
- [ ] Existing `inkCamp` and `inkCamp8` save data remain readable and are not migrated or reset.
- [ ] No changes to live 5v5 combat, server rules, rewards, progression, or balance.

### Device validation
- [ ] Test physical phones at 320px and 390px portrait and in landscape.
- [ ] Test a mouse/desktop browser separately.
- [ ] Record actual device, OS, browser, deployment commit, and evidence using `quality/PLAYTEST.md`.
- [ ] Do not call emulation a physical-device pass.

## Implementation notes for Ship Claude

- Inspect current `main` before implementation; do not assume this handoff's source snapshot is still current.
- Reuse the pointer-input approach from `docs/game/drill-pad.js` where appropriate, but map coordinates to Campaign's 600×380 canvas and the mission-specific `sc.sp` coordinates.
- Be explicit about the different hit rules: Attack uses the final point; Defend uses the stroke midpoint. Keep the mission's existing per-spot count model; do not import route/side combat rules accidentally.
- Consider a small campaign-specific input helper rather than coupling Campaign to the full online match state.
- Render a live stroke preview and a persistent placed-order mark so the player can tell what was accepted.
- Update the instructional text so it says “Draw an arrow…” and “Draw a guard line…” only after the corresponding behavior is actually implemented.
- Add focused tests for hit-testing, attack tip, defense midpoint, too-short/off-target strokes, pointer cancel, order caps, undo, and Ready gating.
- Run the focused tests, full relevant test suite, and client-size guard. Report exact commands and results.
- No runtime changes are made by this handoff. Ship Claude owns implementation and runtime testing.

## Related drill count note

At the audited source commit, `docs/game/drill-data.js` defines **eight** drawing drills, and `drill-button.js` displays the count dynamically. Keep player-facing copy count-neutral (“the Drawing Drills”) unless the current deployed build has been verified to contain a different number.

## Suggested player-facing reply

“Thanks for trying it! The Drawing Drills are right at the top of the Campaign menu if you want to practice the pen controls. You also spotted a real inconsistency: Campaign currently uses taps to place orders instead of letting you draw them. We’re reviewing that so the Campaign experience better matches the core game.”

Do not say this has been fixed or promise a release date until runtime implementation and validation are complete.
