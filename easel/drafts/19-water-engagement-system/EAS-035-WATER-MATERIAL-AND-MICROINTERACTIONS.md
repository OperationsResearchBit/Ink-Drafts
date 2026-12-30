# EAS-035 — Water material system and tactile micro-interactions

**Proposed priority:** P2. **Status:** Design-only, source-grounded handoff.  
**Design owner:** Easel / ChatGPT. **Runtime owner:** Ship Claude unless explicitly reassigned.  
**Related:** EAS-016, EAS-019 command seals, EAS-034 ceramic inkwells, EAS-033 mobile fluid-solver guardrails.

## Goal

Make Ink Skirmish feel like one material world: dry paper, shallow wash, pooled pigment, deep writing ink and a clear meniscus edge. Apply this to controls and transitions without making the map, orders or hit targets harder to read.

The target is satisfying and expressive, not compulsive. No friction, fake urgency, streak pressure or animation that delays an action.

## Source-grounded facts

- Banner Options already uses real DOM choice buttons/chips for color, pattern, emblem and line skin. `pane-chips.js` creates buttons; `chip.js` paints small canvas swatches.
- EAS-019 command seals are a separate bottom-HUD treatment; they do not replace the Options skin row.
- Ink Tides renders at 120×150 and uses red / blue / violet pigment that carries team identity. It is not a neutral river/control palette.
- Ink Flow is coupled to cloth displacement and the river mask; it is not a general-purpose widget-hover engine.
- The menu is a DOM/canvas hybrid. It is not native “HTML inside Canvas”. `drawElementImage()` and `canvas.onpaint` are not standard Canvas APIs.

## Material hierarchy

| Material | UI role | Rule |
|---|---|---|
| Dry paper | Resting surface | Warm vellum, low texture, no busy grain behind text |
| Shallow wash | Secondary panels / drawers | Broad translucent wash, restrained contrast |
| Mid pigment | Primary action / selection | Deeper pool of an existing semantic color |
| Deep ink | Text / critical marks | Sharp edges, high contrast |
| Meniscus rim | Hover / focus / selected emphasis | Crisp inner rim or edge, never fuzzy glow |

Red remains attack ink, blue remains defense/opponent ink, and neutral paper remains the surface. Gold may indicate selection/earned seals but never replaces tactical meaning.

## Motion and response

- A tap gets immediate visual acknowledgement; it never waits for an animation or server response.
- Proposed timing: 80–120 ms hover/press acknowledgement; 180–220 ms selection, easing `cubic-bezier(.22,1,.36,1)`.
- Keep click boxes stable; do not animate layout or hit areas.
- Hover is optional decoration. Touch, keyboard focus, selected and disabled states must be equally legible.
- No sound on hover/focus and no splat on every pointer movement.
- Reduced motion removes ripples, pulsing, overshoot and displacement but retains static selection/focus.

## Engine reuse rules

1. Use `Skins.line(ctx, points, skin, width)` for skin samples.
2. If using a vellum wash, use a separate neutral palette and cache/pre-render it. Do not mutate Tides' team colors.
3. Do not paint multiple full `TIDE.pixel()` canvases every frame; it is per-pixel work with short-lived color arrays.
4. Do not attach `FLOW.splat()` or `FLOW.unwarp()` to Workshop controls. Flow changes cloth displacement and pointer mapping.
5. Keep inkwells, command seals, choices and settings as real DOM controls. A canvas sample may be decorative and pointer-transparent.

Possible future material presets: Tide, Rain, Deep, Frost, River, Night Tide. These are concepts, not an approved theme catalogue or new shop inventory.

## Acceptance

- [ ] Responsive component board shows rest, hover, pressed, selected, focus-visible and disabled states.
- [ ] Red/blue tactical meanings remain unchanged; neutral water never resembles a team or objective.
- [ ] Skin samples match the live `Skins.line` renderer.
- [ ] DOM semantics, accessible names, keyboard activation and visible focus remain intact.
- [ ] Frequent targets remain ≥44×44 CSS px; no hitbox shifts.
- [ ] Check 320×568, 390×844, 568×320 and 844×390.
- [ ] Reduced-motion and high-contrast states work without water motion, grain or glow.
- [ ] No continuous full-canvas Tides repaint or Flow coupling is introduced without a separate review.
- [ ] Browser screenshots and physical-device checks are reported separately.

## Boundary

Design-only. Ship Claude owns Banner/CSS/loader/runtime edits and tests. No control renderer, dependency, gameplay, wallet or engine change is authorized.

## Source snapshot (Ink-Skirmish main, 2026-12-30)

| File | Blob SHA |
|---|---|
| `docs/banner/data.js` | `041599b62c00e9d64587ce8fe69f2b8038cf89fb` |
| `docs/banner/chip.js` | `b1d57ea6f25c92c08f9ee79616cff94daf7e976a` |
| `docs/banner/pane-chips.js` | `110f100d303bc16cba41a1c0fcad89d0867c96fd` |
| `docs/banner/css-a.js` | `af29858135faf35a99757ff4ec694e0e8fa577f2` |
| `docs/banner/css-b.js` | `6daa0df482e5790d1ab071e2a44a300e63097231` |
| `docs/game/dom.js` | `5b8d51109b79897ba5422e299610dae460f0f559` |
| `docs/game/render.js` | `e4c74b00da0be136f16309cec18a742670b0f70b` |
| `docs/game/f.js` | `c9f25c6d2ad630bb5c21ae33a14545d9b37d4ce8` |
| `docs/ink-tides/ink-tides.js` | `2d9f09fc7c0dbdbfe87a9fb19f2fed61fecccee3` |
| `docs/ink-tides/pixel.js` | `20a300c768d4e817dcdbb8bbac627bf63b33f1f5` |

No runtime files, tests or production art are included.

## Platform clarification — HTML-in-Canvas (2026-12-30)

HTML-in-Canvas is no longer merely an unshipped proposal in every browser: Chrome 157 shipped the API in stable. It remains browser-specific rather than a cross-browser baseline. See [Chrome Developers: HTML-in-Canvas in Chrome 157](https://developer.chrome.com/blog/html-in-canvas) and the [WICG explainer](https://wicg.github.io/html-in-canvas/).

The earlier rule against treating drawElementImage() / canvas.onpaint as existing general-purpose Canvas APIs still stands for this codebase: there is no current Ink Skirmish HTML-in-Canvas integration, and its DOM structure is not prepared for one. Any future pilot must use a real drawable subtree inside the opted-in canvas and retain the ordinary semantic DOM fallback. This clarification does not authorize a runtime change.
