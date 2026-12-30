# Sliding field tray — source review and design brief

**Status:** Source-grounded design refinement; prototype only, not production-approved.  
**Purpose:** Advance the existing sliding-menu design pack without introducing a second, conflicting menu architecture.

## What the current source does

This review checked the live main source files in OperationsResearchBit/Ink-Skirmish on 2026-12-30. The blob SHA values below identify the exact snapshots reviewed.

| Source | Blob SHA | Observed responsibility |
|---|---|---|
| docs/game/hud.js | 80f40a340cec12e6fc3345889589586ad589900b | Creates the top status area, bottom HUD/dock, field-tray handle and persistent action row; wires drawer and pen-duck behavior. |
| docs/game/hud-drawer.js | 4434d53b3916c1a87a6058cf321d12f2817e2f8e | Owns the single field tray's collapsed / peek / expanded states and handle gesture. |
| docs/game/hud-duck.js | 50d5764a49f7bfadb90dd021d35b085f82864e8c | Matches the active pen pointer ID; ducks the tray on pen-down; restores at Peek after pointer-up/cancel/lost capture if it was open before. |
| docs/game/menus.js | 5c0133dc7d4fb0fe8f82952b1268f0c232e46e1e | Places Radio, My dots and conditional Ability sections inside the tray. |
| docs/game/hud-render.js | cd02a2b15f22ae7c0839d448ff314c1d2f337726 | Keeps Attack / Ready / Defend and Units / Options in the persistent action row, changing presentation by phase. |
| docs/game/drawers-playback.js | 49c6a35384d313f85b0a797af0a96cd0c4bb5f08 | Gives playback its own narrow left-edge drawer. |
| docs/game/tray-now.js | 0f8128a934507def3103fd93ca28d230106e2661 | Shapes the six-dot Units shelf and current attacker / defender presentation. |

## Source-aligned architecture

The preview therefore uses this hierarchy:

1. **Battlefield:** remains the dominant full-screen surface.
2. **Top status:** a compact read-only field report, not a second Command drawer.
3. **Persistent action row:** Attack, Ready, Defend and Units remain immediately available.
4. **One field tray:** collapsed / peek / expanded. Radio, My dots and Ability are sections inside it; Ability appears only when planning and available.
5. **Playback rail:** separate, view-only controls during playback; not a tactical command drawer.

The earlier two-primary-drawer sketch in the original ticket pack is not a verified description of the current runtime. This source-aligned prototype does **not** authorize replacing the live hierarchy with two drawers. A separate top Command drawer would be a product/layout decision, not something implied by these files.

## Preview

Open [SLIDING-FIELD-TRAY-BOARD.html](SLIDING-FIELD-TRAY-BOARD.html) for the responsive interaction sample.

- Phone / landscape / desktop frame selector.
- Three tray states and direct Radio / My dots / Ability section selection.
- Pen-down simulation: tray collapses immediately; lift restores at Peek only if the tray was open before.
- Separate playback-rail open/close.
- Keyboard-operable native buttons, visible focus, minimum 44px control height, reduced-motion styling.
- River wash and tapered order marks are decorative material studies. Labels, squad marks and radio copy are illustrative, not live game data.

The sample's CTA buttons only change local preview state. They do not place commands, call the server, or simulate the rules engine.

## Design recommendations

- Keep the fixed battlefield stage as the main visual anchor; let the tray overlay it rather than cause layout reflow.
- Retain the three-state tray. Make Peek useful but restrained: one line of meaningful content, not a mini dashboard.
- Replace heavy rectangular chrome with paper tabs, ruled separators, engraved seals and hand-drawn underlines. Use direct visible choices for the short fixed section list.
- Keep Attack, Ready and Defend visually distinct and stronger than decorative navigation. Do not soften tactical actions into indistinct handwritten labels.
- Let the river material stay behind labels, objective rings, squad markers and order lines. Neutral water must not look like red/blue team control.
- Keep the playback drawer visually and semantically separate from planning commands.
- Preserve semantic DOM controls, focus visibility, accessible names, keyboard operation, non-color-only state cues and at least 44 CSS px touch targets. A canvas-painted treatment must not remove the aligned DOM interaction layer.

## Acceptance checks for a future runtime review

- [ ] At 320×568, 390×844, 844×390 and desktop, the map remains dominant and important objective labels stay inside the safe visible region.
- [ ] Collapsed tray reserves no large empty band; opening it does not reflow or resize the battlefield.
- [ ] Peek exposes one useful cue and has a clear route to Expanded.
- [ ] Expanded Radio stays scannable; Units content fits without clipping; Ability is conditional.
- [ ] Pen-down from a matching active pointer immediately ducks the tray and does not begin a delayed menu action.
- [ ] Pointer-up, pointer-cancel and lost capture restore at Peek only if the tray was previously open.
- [ ] Playback remains independent and never captures planning input.
- [ ] Controls remain usable with touch, mouse and keyboard; focus, accessible names and reduced-motion behavior are verified.
- [ ] No objective, squad, order or radio information is invented or exposed beyond current server-authoritative data.

## Evidence boundary

This is a source review and a design prototype. No runtime files were changed. No live game screenshot, browser integration test, automated runtime test, physical-device touch test, performance measurement or human playtest is claimed. Ship Claude retains runtime implementation and testing. The reviewed SHA snapshots should be rechecked before implementation because main can move.
