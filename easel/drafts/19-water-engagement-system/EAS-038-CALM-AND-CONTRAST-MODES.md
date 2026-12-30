# EAS-038 — Calm water and high-contrast accessibility modes

**Proposed priority:** P2. **Status:** Accessibility design/audit handoff; no runtime implementation assigned.  
**Design owner:** Easel / ChatGPT. **Runtime owner:** Ship Claude unless explicitly reassigned.

## Goal

Make every water treatment, control and battlefield cue readable with motion reduced, water quiet/off and contrast increased. Material may change; information and interaction must not.

## Current source facts

- `docs/game/style.css` supports light/dark color-scheme variables and has a reduced-motion rule for the sliding Options panel.
- `docs/ink-tides/ink-tides.js` checks `prefers-reduced-motion` at renderer creation and can hold the wash still.
- Game presentation also reads a `calm` flag for some effects / motion; its full setting and coverage must be traced before unifying it.
- `docs/game/contrast.js` supplies cream halos and under-strokes. It is a local legibility helper, not a global high-contrast mode.
- Critical red/blue distinctions already have some redundant line / shape cues; preserve and extend them.
- No complete app-wide high-contrast preference or tested color-vision filter was identified in the reviewed source.

## Proposed preference model

- **Motion:** Full / Reduced / Still. Reduced retains only motion needed to explain state; Still stops decorative movement and uses static alternatives.
- **Water:** Full / Quiet / Off. Quiet reduces grain, animated wash and nonessential current detail; Off removes decorative material but retains terrain edges and tactical marks.
- **Contrast:** Standard / High. High replaces translucent washes and low-opacity edges with flatter surfaces, stronger borders and stable foreground/background separation.

These are proposed controls, not claims that matching settings already exist. Reuse the current `calm` and media-query paths where possible; avoid competing motion flags.

## Contrast and redundant encoding

- Target at least 4.5:1 for text and 3:1 for large text / essential non-text UI components.
- Red and blue remain team identities, but each critical distinction also uses shape, line pattern, label, position or icon.
- High contrast suppresses grain, bloom, translucency, blur and glow behind text/targets; use crisp labels, stable fills, borders and focus states.
- Color-vision simulation may support validation. Do not ship a color-filter control unless testing shows it helps the intended users.

## Input and motion ergonomics

- Frequently used touch targets remain ≥44×44 CSS px and never move under pointer/finger.
- Every pointer action has a keyboard equivalent; focus is visible without hover.
- Keep drawing area and hit targets free from decorative interaction layers; do not warp controls with `FLOW`.
- Reduced / Still modes remove camera shake, nonessential splats, fast flashing, pulsing and sweeps while retaining readable result states.
- The game remains understandable with audio muted and motion disabled. Outcomes remain in text, map state, labels and persistent result tags.
- Persist preferences safely and make reset/default behavior clear. Do not send accessibility settings to the match resolver.

## Acceptance

- [ ] Settings board demonstrates Motion, Water and Contrast independently.
- [ ] Existing `calm` flag and media-query behavior are traced and reconciled.
- [ ] Standard / High contrast states are checked with measured foreground/background ratios for text, buttons, focus, selected and disabled states.
- [ ] Attack/defense remain distinguishable in grayscale and color-vision simulation.
- [ ] 320×568, 390×844, 568×320 and 844×390 retain 44px targets without overflow.
- [ ] Keyboard-only operation and visible focus are verified for Options / Banner / Workshop.
- [ ] Reduced / Still modes retain all state information without decorative water motion or required animation.
- [ ] Physical-device checks are distinguished from emulation and automated contrast calculation.
- [ ] No high-contrast or color filter is accepted from color sampling alone; include user testing where available.

## Boundary

Design/audit only. Ship Claude owns global CSS, settings, persistence, canvas and runtime changes unless specifically reassigned. No gameplay, tactical color, hidden-information or network changes are authorized.

## Source snapshot (Ink-Skirmish main, 2026-12-30)

| File | Blob SHA |
|---|---|
| `docs/game/style.css` | `e447e01dd051bbd14235343838d44588ab97da2d` |
| `docs/game/contrast.js` | `007068fdfabdb3b644a5d7eb0c4602e2c5c6cccf` |
| `docs/game/frame.js` | `4ee0c0c2ec6f1c2c15d9f21050f6beeac3e4a231` |
| `docs/ink-tides/ink-tides.js` | `2d9f09fc7c0dbdbfe87a9fb19f2fed61fecccee3` |
| `docs/game/drawers-gear.js` | `8ca5b0b6fb8126484e139fe4d5808df760a50f73` |

No runtime preference, filter, contrast or motion code was changed or tested.
