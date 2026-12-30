# E2-010 — EAS-019 live-HUD wax-seal review

**Status:** Source-grounded design review and responsive concept board committed; no runtime assignment.  
**Reviewed:** 2026-12-30  
**Ink Skirmish source snapshot:** main at cad08062fc05c04f84623bd979791a51ef531a41  
**Easel disposition:** Keep the wax-seal direction, but constrain EAS-019 to the existing bottom action row. Defer Codex tabs and the landscape rail.

## Decision

The proposed wax seals are directionally consistent with EAS-016's paper-and-ink visual language. The production ticket is narrower than the Codex concept board: **replace only the Attack, Ready and Defend button presentation in the current live HUD**. Keep the Units and Options controls, the bottom tray, button order, order handling, map hit areas and pointer mapping unchanged.

EAS-019 remains **waiting for owner approval** and explicitly follows EAS-017 and EAS-018. This review does not approve production use or assign runtime files to ChatGPT.

Use the [live-HUD seal integration board](EAS-019-LIVE-HUD-SEAL-BOARD.html) to inspect the proposal in the actual control-row hierarchy rather than the separate Codex page concept.

## What the current source actually renders

The latest runtime commit, cad0806, adds the EAS-019 proposal files under quality/easel; its diff does not change the live game UI. The current HUD source still shows:

- One persistent bottom row, with a slide-up field tray above it.
- The row order is **Units → Attack → Ready → Defend → Options**. hud-render.js builds the action list as Attack / Ready / Defend, then moves Units to the front.
- Attack and Defend are mutually exclusive planning tools. hud.js sets the selected tool to atk or def; hud-render.js exposes their selected state through the on class.
- Ready is different: it sends tx({t:'ready'}). It is an action, not a selected/toggle tool.
- Existing action colors in hud-style-b.js / hud-art.js are Attack red #b8292f, Defend blue #1f5aa6, and a warm gold Ready treatment #d4af37.
- Existing action buttons are 52px high; Units and Options are 48px square. The existing on styling raises the selected Attack/Defend button and draws an underline-like mark.

These source facts matter more than the standalone preview's layout. EAS-019 should restyle the current controls, not replace the HUD architecture.

## Recommended production treatment

### 1. Preserve the live row

Keep the bottom row and its order exactly as it is. Do not move the seals to a 92px right rail in landscape, add a second dock, or replace the field-tray handle. The current HUD already adapts through the bottom row; changing its location would turn a visual task into a layout and interaction change.

The new board intentionally keeps the seals in the bottom row in both portrait and landscape. It is a visual preview only and has no game actions or server connection.

### 2. Make the hit area real, not just a CSS minimum

The concept says 56px seal art in a 64px target. In practice, the label below a 56px drawing adds roughly another 14–16px to the button's height. Specify the actual interactive box as approximately **64px wide × 72–74px high**, not as a 64px square.

At 320px viewport width, the existing dock has 8px side insets, leaving 304px for the row. Keeping Units and Options at 48px each and retaining four gaps means the three command controls can each be 64px wide only when the row gap is reduced from 7px to 4px:

48 + 64 + 64 + 64 + 48 + (4 × 4) = 304

That exact fit is why the board changes the row gap only at widths up to 360px. Acceptance must check for zero horizontal overflow at both 320px and 390px. Do not shrink Units or Options to make the seals fit.

### 3. Preserve the distinction between tools and action

- **Attack:** a red sword seal. Expose aria-pressed="true|false" from the actual selected tool state; keep the existing on class for visual compatibility.
- **Defend:** a blue shield seal. Expose aria-pressed="true|false" from the actual selected tool state; keep the existing on class.
- **Ready:** a copper/gold fleur-de-lis seal with a persistent “Ready” text label. Do **not** give it aria-pressed, aria-selected or a persistent selected state. It submits the Ready action; only show a temporary press response while the pointer/key is down.

The current seal CSS applies selected lift after the generic active press rule. A selected button can therefore remain lifted while pressed. Add an explicit selected-plus-active state so it visibly depresses, without changing the selected tool. Reduced-motion mode should remove movement and use a simple tonal change.

### 4. Keep the visual language coherent

Use the established red and blue action tones unless the owner approves a palette change. Keep the Ready treatment warm copper/gold, but preserve high contrast between its icon, wax and label. The label remains visible at every viewport; the icon is never the only indication of action.

The seal artwork should be decorative SVG inside the existing native button, not an independent hit target. Preserve visible keyboard focus. Apply a disabled treatment only when the real action is disabled; do not use a strike-through as an ornamental state.

### 5. Defer tabs

The Codex board's Tactics / Units / Map tabs are not part of the EAS-019 implementation ticket. The Map destination is undefined, and the current seal-board.js changes aria-selected without implementing the full tab keyboard/content relationship. Keep that section as an unapproved future concept; do not ship it with EAS-019. If tabs return as a separate ticket, define each panel and keyboard navigation (including arrow-key movement and roving tab focus), or use ordinary buttons if they are navigation rather than tabs.

## Runtime integration risks for Ship

- hud-render.js currently builds each native button from ART[n], the action name, and its selection state. Prefer to keep the current INK.hudArt() contract rather than introducing an unrelated global such as window.SEAL_ART.
- The production CSS is concatenated from hud-style-a.js, hud-style-b.js and hud-style-c.js into HUD_CSS; it is injected by hud.js. The standalone seal.css is not automatically loaded by the game.
- ARCHITECTURE.md requires client files to stay below 2KB. Current docs/game/files.js is 2,046 bytes, so appending another script name to it is not a safe default. boot.js loads files.js before extra-files.js, and the main game/HUD modules are already loaded from files.js; adding a dependency only to extra-files.js would be too late for code needed during HUD initialization.
- Ship should either fold the small art/style additions into existing HUD modules while keeping each file under the size ceiling, or document and verify a pre-HUD loading path for every affected entry point. Do not increase the loader beyond its limit or assume the late extras list is early enough.

These are integration findings, not permission to edit runtime files.

## Acceptance evidence for the eventual Ship implementation

| Area | Required check |
|---|---|
| Layout | 390×844, 320×568, 844×390 and 568×320; no horizontal scroll or clipped labels |
| Targets | Attack, Ready and Defend each have an effective hit area at least 44×44 CSS px; Units and Options remain unchanged |
| Selection | Attack and Defend report accurate pressed state; switching tools updates both; only one is pressed |
| Ready | No toggle/pressed state; sends the same Ready message as before |
| Pointer safety | Map hit areas, order placement and pointer-coordinate correction are unchanged |
| Accessibility | Native buttons, visible focus, accessible names, keyboard activation; reduced-motion behavior verified |
| Visual hierarchy | Labels remain legible; seals remain below the map/field-tray hierarchy; no collision with the tray handle |
| Source budget | Every changed client module remains below 2KB |
| Evidence | Browser results reported separately from physical-phone results; include screenshots for all four viewports |

No combat, message, order, selection or hit-test behavior should change.

## Ownership and current queue

Ship's new quality/easel/SHIP-EAS-019.md says the live integration is seal-only, waits for owner approval, and comes after EAS-017 and EAS-018. The current visible Ship report still says EAS-017 and EAS-018 have not started. The latest queue and branch/PR checks show no EAS-019 runtime implementation branch or open implementation PR. The only open PR found is repository contributor/safety maintenance.

Accordingly:
- Ship Claude retains EAS-017, EAS-018 and the EAS-019 runtime implementation unless the owner explicitly reassigns a scoped task.
- The owner must approve the seal look before implementation begins.
- EAS-019 does not authorize Codex tabs, a new right-side rail, river changes or other menu work.

## Source snapshot checked

| File | Blob SHA | Finding |
|---|---|---|
| quality/easel/EAS-019-CODEX.md | 66e899e234e01300af2af7b76de3e8bd440361ac | Proposed seal / tab direction and unresolved Map concept |
| quality/easel/SHIP-EAS-019.md | 11ced34c6393adb0ea015473e25c3c396b8bc204 | Seal-only runtime ticket; approval and EAS-017/018 dependencies |
| quality/easel/seal-art.js | 8b4f8f76e79267bef549a26e726fe6683b2125f1 | 56px SVG seal artwork |
| quality/easel/seal.css | c5a5bcbc317905f73e1ad9bc308f4f0ea984de0b | Button state styles; standalone only |
| quality/easel/tabs.css | e888943260031d5760dfdf2fbca8d4c0a0836be7 | Standalone Codex layout / landscape rail |
| docs/game/hud-render.js | cd02a2b15f22ae7c0839d448ff314c1d2f337726 | Existing action row and selected on state |
| docs/game/hud-style-b.js | 7d22c92f1822331a05d7c1266282b5541140d5d8 | Current action dimensions and colors |
| docs/game/hud-style-c.js | fb959bdadb3c3a4aef232e40e0846b0233712853 | Existing selection motion and reduced-motion rules |
| docs/game/hud-art.js | 49a9e37b5719c05e404d8660a43872a0795bf89b | Current button artwork / CSS composition |
| docs/game/files.js | e0f41ce5461d1c00ec6d413894b04ac045f02c18 | 2,046-byte loader near the 2KB cap |
| docs/game/extra-files.js | ec2acb3b329883da9d44970cd0ab3bd37b179d47 | Optional modules loaded after the base game list |
| docs/game/boot.js | d997cfd0cc1a2717fbcf209c0be5b6143e8bcfc9 | Confirms loader execution order |
| ARCHITECTURE.md | 5be306a0be46aaf70f0b63b9920b5c7e8d7980a8 | Client source-size ceiling |

## Evidence boundary

This is a static source review plus a responsive HTML concept board. The board is not loaded by the game and does not send orders. No runtime, server, production art, loader or deployment file was changed. No browser automation, physical-device test, live-server test or human playtest was run for this review.