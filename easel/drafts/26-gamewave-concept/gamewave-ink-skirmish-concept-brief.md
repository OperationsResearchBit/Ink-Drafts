# GameWave concept — Ink Skirmish gameplay and visual direction

**Prepared:** 2026-12-31  
**Design owner:** ChatGPT / Easel  
**Reference:** Three mobile screenshots supplied by the project owner, identified as a GameWave gameplay concept from a Grok prompt.  
**Status:** Concept translation and design direction only. Not approved production art, not a current-build audit, and not evidence of shipped runtime behavior.

## 1. What the concept is

The GameWave reference presents Ink Skirmish as a compact, readable tactical skirmish built around two deliberate planning gestures. The player sees a painted woodland battlefield, three named objectives, a clear HQ origin, a small number of command controls, and a short rules overlay. A match result then turns the tactical outcome into a progression reward.

The reference's strongest product idea is not simply “a prettier map.” It is a clear loop:

**Read the field → draw orders → understand the risk → commit → watch the result → earn progression → play again.**

The three screenshots represent different moments in that loop:
- Planning map: battlefield, objective hierarchy, Attack Arrow, Defence Line, Ready.
- Tutorial: the two-stroke mental model, route geometry, style vocabulary and resolution.
- Results: outcome, score, objectives held, XP, coins and commander progression.

## 2. Visual direction to preserve

### Battlefield
- Hand-painted woodland map with a strong geographic read: river, roads, forest masses, clearings and a small number of recognizable structures.
- Three distinct objective landmarks: Ridge, Bridge and Village. Each should have a recognizable icon and a short terrain subtitle.
- HQ is a quiet origin marker, not a competing fourth objective.
- Objective rings and team colors should be clear without turning the map into a neon tactical overlay.
- Side lanes (left / centre / right) are tactical annotations around an objective, not permanent grid lines across the entire map.

### Command UI
- Two large, legible command cards anchored near the bottom: Attack Arrow and Defence Line.
- A dominant Ready action below them.
- A small help affordance opens the tutorial.
- The cards should tell the player what gesture to perform before drawing; the banner should explain the immediate next action.
- Maintain the parchment / warm brass command treatment against the dark painted battlefield. Gold is for primary action and focus, not every border.

### Tutorial
- A darkened battlefield remains visible behind a parchment-like briefing panel.
- Use numbered steps, short headings and clear action language.
- Avoid overloading the first explanation with every combat modifier. Teach target selection, side selection and the basic breakthrough model first; expose style and clean-stroke nuance as short secondary copy.

### Result
- A compact dark result panel with clear result title, match/chapter label, score and reward rows.
- Keep the primary next-match action visually dominant.
- Separate earned rewards from balances and current progression state.
- Preserve a sense of earned progression even in defeat; the reference communicates that a loss can still grant XP and coins.

## 3. Gameplay contract that the concept must respect

The concept must be translated onto the actual Ink Skirmish rules, not treated as a replacement rules engine.

Current source baseline checked: Ink-Skirmish `main` at `1b268b4fa955f0f9ea0b1b16c1be511bf493acb0`.

- Orders are currently seat-scoped `atk` and `def` records. The two large controls in the concept do **not** mean two global team-wide strokes are already implemented.
- Attack endpoint selects the nearest objective. Attack side is determined by the first sampled point along the approach route that comes within the objective proximity threshold; final point is a fallback.
- Defence objective and side use the middle submitted point sample.
- The side bands are relative to the objective, with left / centre / right split at ±35px.
- Shorter paths generally arrive earlier, but pace modifiers and links affect effective arrival ordering.
- Clean Attack and clean Defence have role-specific effects; “Clean counts double” is not accurate enough for player education.
- Charge is a fast stroke style and changes pace / heard information; it is not a generic double-strength multiplier. Sneak and Loop also have specific source-defined effects.
- Resolution calculates objective outcomes before the radio presentation narrates the spots in sequence.

These are source-grounded constraints for the design. If the owner later approves a rules change, update the rule contract and tests separately.

## 4. Concept-to-current implementation gap

| GameWave concept element | Current implementation reality / design work needed |
|---|---|
| One Attack Arrow card and one Defence Line card | UI affordances exist as role-specific drawing concepts; current order records are per seat. Team-wide fan-out is a separate feature request. |
| “Tip picks target & side” | Simplified concept copy; revise to endpoint selects objective, approach path selects Attack side. |
| Two-stroke tutorial | Concept is useful; copy needs source-accurate explanation of Attack/Defence geometry, Clean and Charge. |
| Left / centre / right lanes | Source has side classification; visual guide should teach it without implying a static board grid. |
| Shorter strokes arrive first | Useful rule of thumb; qualify for modifiers and linked attacks. |
| Defeat / score / rewards | Concept screen; exact labels and values need mapping to authoritative result payload and progression state. |
| “Next Skirmish” | Concept action; destination and campaign/quick-play semantics must be confirmed in current navigation. |

## 5. Design principles

1. **One primary action at a time.** During Plan, draw and Ready dominate. During results, Next Skirmish dominates.
2. **Map first, chrome second.** Preserve enough uninterrupted battlefield space for drawing. Avoid a stack of labels and cards that hides HQ or objective context on short screens.
3. **Teach the gesture, then the consequence.** First show where to draw; then explain how path geometry affects side and pace.
4. **Use tactical language consistently.** Objective / spot, Attack / Defence, side / lane, Clean / Charge / Sneak / Loop should each have stable meanings.
5. **Do not invent squad control.** The concept's two controls are role commands in the UI. They must not be represented as team-wide control until the requested server-authoritative fan-out feature exists.
6. **Results must be trustworthy.** Match deltas, cumulative balances and current rank are distinct data types and should be labelled separately.
7. **Responsive composition, not scaled desktop.** Portrait needs a compact command shelf; landscape needs the battlefield to retain enough width and the controls to remain reachable.

## 6. Design tickets

### GW-01 — Planning battlefield and two-stroke command composition
**Priority:** P1 · **Owner:** Easel design; Ship runtime

Translate the concept's painted woodland map and two bottom command cards into a responsive plan-screen design. Establish hierarchy among objective rings, side guides, HQ, drawing feedback, cards, Ready and Help. Define portrait and landscape layouts. Keep role-scoped input semantics explicit; do not imply global squad fan-out.

**Acceptance:** objective labels and markers remain legible; HQ is not buried by the command shelf; drawing space remains usable; Attack and Defence affordances are distinct; screenshots at 320×568, 390×844 and 844×390 with both orders present.

### GW-02 — Rules-accurate two-stroke tutorial
**Priority:** P1 · **Owner:** Easel design; Ship runtime

Rewrite the GameWave tutorial as a short teaching sequence: Attack endpoint selects objective, Attack approach path selects side, Defence middle sample selects objective and side, and attackers/defenders resolve by side and capacity. Explain Clean and Charge accurately without dumping all advanced modifiers into the first screen.

**Acceptance:** every sentence maps to current rules; no “tip x-position chooses side” or generic “Clean/Charge doubles” claim; first-time player comprehension check distinguishes target, side and style.

### GW-03 — Battle / Radio transition that makes the plan feel consequential
**Priority:** P1 · **Owner:** Easel design; Ship runtime

The supplied screenshots skip the battle moment. Define the visual transition from Ready to March / Radio / Battle so the player can connect drawn routes to arrival order, contested objective, breakthrough or stop, and final capture. Keep simultaneous resolution distinct from sequential narration. Reuse current watercolor and ink language rather than adding a second visual style.

**Acceptance:** one storyboard covers order lock, march cues, contested spot focus, result reveal and objective marker state; no false animation implies rules resolve in radio order; motion-reduced alternative preserves the outcome information.

### GW-04 — Result and progression card
**Priority:** P2 · **Owner:** Easel design; Ship runtime

Translate the defeat screenshot into a reusable result panel for win / defeat / draw where supported. Establish clear score ownership, objectives held, XP earned, coins earned, coin balance and commander progression. Verify what “Scout” means and what Next Skirmish actually opens before final copy.

**Acceptance:** every displayed value maps to a known result/progression field; delta vs balance is explicit; progression rank is not confused with ladder tier; long values and zero-objective cases fit narrow portrait.

### GW-05 — Full GameWave mobile flow and host-wrapper separation
**Priority:** P2 · **Owner:** Easel design; Ship runtime

Validate the whole player journey: Plan → Help → return to Plan → Ready → March/Radio/Battle → Results → Next Skirmish. Keep game safe areas independent of the host app's ChatGPT/GameWave/“Post now” wrapper shown in the first screenshot.

**Acceptance:** tutorial return preserves draft orders; Ready locks as expected; no game UI is hidden by actual browser/device chrome; report 320×568, 390×844 and 844×390 emulated checks separately from physical Android validation.

## 7. Ownership and evidence

Easel owns the concept brief, visual design, copy direction and acceptance criteria. Ship Claude retains runtime implementation and testing unless the project owner assigns exact runtime paths in `EASEL-2.md`. This document does not authorize runtime changes or alter gameplay balance.

No runtime files changed. No browser, physical-device, accessibility or human-playtest validation was performed while authoring this brief.
