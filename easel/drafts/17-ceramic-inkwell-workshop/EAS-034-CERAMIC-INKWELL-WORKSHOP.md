# EAS-034 — Ceramic inkwells and live swatch in the Workshop

**Proposed priority:** P3, subject to owner/Ship triage.  
**Status:** Source-grounded visual and integration handoff; concept board attached; no runtime implementation assigned.  
**Design owner:** Easel / ChatGPT. **Runtime owner:** Ship Claude unless explicitly reassigned.  
**Visual source:** Owner-supplied *Ink Skirmish — Technical Blueprint: Fluid Grid & Ink Workshop* image (Dec 30, 2026).

## Goal

Make the four existing line textures feel like tactile ceramic inkwells in the Options / Banner customization Workshop. Let a player test the selected line texture on a small vellum swatch before entering a match. Show earned emblem rewards as circular wax stamps, without inventing new rewards or changing battle controls.

This is a redesign of the existing skin selector—not a new skin system.

## Current source facts

The live customization UI is in the Banner modules:

- `docs/banner/data.js` defines `BN.SKN = ['Ink','Crayon','Pencil','Powder']`, `BN.cfg.skin`, the option list and the saved selection.
- `docs/banner/chip.js` draws the current skin sample and returns a native `button`.
- `docs/banner/pane-chips.js` renders the existing color, pattern, emblem and skin rows. The skin row is already four native buttons; there is **no HTML `<select>` in this path**.
- `docs/banner/mount.js` mounts the Banner pane and calls the existing row builder.
- `docs/skins/skins.js` provides `Skins.line(ctx, points, skin, width)`, used by the real order and share-card renderers.

The existing selection also has important behavior to preserve: offline selection is saved in `BN.cfg`; online purchases/equips use the existing `sendFn` path; ownership and price/XP checks come from the wallet. The supplied minimal helper does not implement those account states, so it must not replace them with a second local-only selection model.

## Reuse the existing material and line systems

See the [Ink Tides / Ink Flow source integration note](EAS-034-SOURCE-INTEGRATION-NOTE.md).

Use `Skins.line()` as the production line-texture renderer. Ink Tides may add a bounded, pre-rendered wet-paper wash behind the vellum sample, but its default 120×150 pixel renderer is not assumed to be free at 60 FPS; profile before continuous repaint. Do not repurpose the existing team-red/blue/violet palette as neutral water.

Do not use Ink Flow for well hover, tap, ripple or menu hit testing. It changes the cloth displacement mapping; `FLOW.hand()` is defined but its invocation was not found. The live source's river mask gates the cloth shader rather than creating solver obstacles, and the current solver contains no vorticity-confinement pass.

The pots, wax stamps and Workshop actions remain semantic DOM buttons. Canvas is limited to a decorative, pointer-transparent sample. Canvas does not contain live DOM widgets, and `drawElementImage()` is not a standard Canvas API.

## Visual direction

Use the attached [responsive Workshop / inkwell board](EAS-034-INKWELL-TRAY-BOARD.html) as the design reference.

1. Replace only the **skin** chip row with four top-down ceramic inkwells, in this exact order: Ink, Crayon, Pencil, Powder.
2. Give each pot a 52 px circular selection target. The equipped pot has a clear `#d4af37` gold-leaf ring. Show the material character inside the pot: glossy dark ink, granular wax/crayon, soft graphite, and loose blue pigment.
3. On selection, give the pot a short 220 ms ripple/settle response using the proposed `cubic-bezier(.22, 1, .36, 1)`. Respect `prefers-reduced-motion`; the interaction must still be obvious through the persistent selected ring and swatch update.
4. Add a live vellum sample strip. Render one solid red Attack arrow with a clear arrowhead and one dashed blue Defend stroke. Both use the selected texture while preserving the live team's existing colors, solid/dashed semantics, line widths and arrowhead readability. This is a preview only; it must not create or send a battle order.
5. Put earned emblem seals directly below or adjacent to the inkwell shelf. Each is a circular 44 px wax stamp, not a rectangular reward card. At 320 px widths, use a second compact row rather than forcing four 52 px pots and three 44 px stamps into one line.
6. Keep the Workshop hierarchy and current Options navigation. This ticket does not add the Tactics / Units / Map header tabs, replace the bottom HUD's Units button, or change EAS-019's Attack / Ready / Defend command seals.

## Award and economy boundary

The art-team labels **First Splat**, **Top Brush** and **Old Master** are concept labels, not verified achievement IDs. The current Banner code receives server-owned `wal.cheevos` and `wal.ach` records and displays them in the Awards pane. Before using these three labels, Ship must map each one to an existing authoritative award ID and earned state. If no such record exists, show only verified existing awards or return the proposed new names/conditions to the owner for approval.

Do not add new unlock conditions, coins, XP, server messages, purchase paths, or achievement IDs as a styling change. Do not show locked stamps as if earned.

## Integration contract

- Reuse `BN.cfg.skin` as the one selected index and the current `BN.SKN / BN.LIST.skin` order. Do not introduce a parallel `InkWellTray.activeId` source of truth.
- Keep the existing online equip/buy and offline persistence paths, including disabled/unavailable states. A selection callback may delegate to the existing `pane-chips.js` action logic; it must not bypass wallet ownership checks.
- Use native HTML `button` elements with visible focus, accessible names, and `aria-pressed` reflecting the actual equipped state. The entire hit target must remain at least 44×44 px; the visible pot itself is 52 px.
- The proposed helper interface is `InkWellTray.mount(host, activeIndex, onPick, options)`. It may live at the art-team-suggested `docs/game/inkwell-tray.js` only if Ship verifies load order before Banner mounting. Keeping this Workshop-specific helper beside `docs/banner/` may be a better fit; Ship chooses the path and updates the loader without exceeding the client-file size guard.
- Any helper starts with `/* System: UI. ... */`, stays below 2 KB, uses no `innerHTML`, and uses no ES module import/export. The supplied `textContent` + `createElement('button')` approach is a suitable starting pattern, not a complete production integration.
- Keep the preview swatch local and cosmetic. Reuse `Skins.line` or the same renderer path; do not fork skin algorithms or mutate server/gameplay state.

## Acceptance criteria

- [ ] The Workshop skin row presents four tactile ceramic inkwells in the existing order and reflects the actual equipped `BN.cfg.skin`.
- [ ] Selecting an owned skin updates the real existing selection, persists offline, and follows the existing server equip/buy contract online. Locked/unavailable states remain accurate.
- [ ] The vellum preview updates immediately and visibly distinguishes solid Attack from dashed Defend while preserving the current red/blue team colors and arrowhead.
- [ ] The 220 ms pot response is suppressed or made static under reduced-motion settings; selection remains understandable without animation.
- [ ] Earned wax stamps are derived only from verified server-owned award records. The three proposed names are not treated as new achievements without owner approval.
- [ ] Native buttons expose accessible names, selected state, keyboard focus and minimum touch target. No HTML dropdown is introduced.
- [ ] At 320×568, 390×844, 568×320 and 844×390, no well, swatch, seal label or Options control clips or overlaps. The 320 px layout uses two rows where required.
- [ ] Existing color, pattern and emblem rows; banner choices; coin/XP checks; online/offline behavior; bottom HUD controls; and EAS-019 command order remain unchanged.
- [ ] The new client helper is under 2 KB and passes the client size guard. Run `quality/easel/test.js` and focused Banner selection tests; report browser and physical-device evidence separately.

## Explicit exclusions

No runtime changes are included in this Easel ticket. It does not authorize edits to `docs/banner/`, `docs/skins/`, `docs/game/files.js`, server wallet/award logic, the battle HUD, pointer mapping, deployment or production art. Ship Claude owns implementation and tests after owner/Ship triage.

## Source snapshot

| File | Blob SHA | Relevance |
|---|---|---|
| `docs/banner/data.js` | `041599b62c00e9d64587ce8fe69f2b8038cf89fb` | Existing names, cfg, skin state and persistence |
| `docs/banner/chip.js` | `b1d57ea6f25c92c08f9ee79616cff94daf7e976a` | Current skin chip preview/button |
| `docs/banner/pane-chips.js` | `110f100d303bc16cba41a1c0fcad89d0867c96fd` | Existing option and equip/buy row logic |
| `docs/banner/mount.js` | `7b340c351e6b3c1308237747c9b3d9f6f5f0b902` | Banner-pane assembly |
| `docs/skins/skins.js` | `2f4a61551d256e93282cea897019e60089e40089` | Shared line-texture renderer |
| `docs/game/files.js` | `6b8f948d75e59ed2665a1c30b0ea06e2a74e96c6` | Script load order / size-sensitive loader |
| `docs/banner/pane-awards.js` | `d4c3d4c5284d137f7821c7d1038635a56559214f` | Existing server-owned award projection |

The board is a static design prototype, not the production Workshop. No runtime file or game behavior changed.
