# EAS-039 — Put the missing drawings back on all eight campaign maps

**Priority:** P1 · **Status:** Eight-map visual atlas, standalone SVG masters and renderer integration note committed; runtime implementation retained by Ship Claude.  
**Design owner:** Easel / ChatGPT. **Runtime owner:** Ship Claude.  
**Related:** EAS-003 campaign production art, EAS-016 flowing water and tactile interface, EAS-035 water material, EAS-038 calm / contrast modes.

## Player problem

The eight-chapter Story Campaign maps currently have no terrain drawing. This is not a request for more polish around the map: the map itself is visibly missing its illustration. Chapter cards have paintings, but those paintings are not the map artwork.

## Verified source diagnosis

Inspected Ink-Skirmish `main` at `203b8cc1c2f0af9cead0728c59bb927e84176137` on 2026-12-30:

- `docs/game/camp-c.js` and `camp-d.js`: all eight `CHRON` mission records have live spot coordinates but each declares `art: []`.
- `docs/game/camp-art.js`: `drawMap()` renders `sc.art`; with an empty array, there are zero terrain strokes to draw. It supports the existing `r` water, `p` path, `h` hill and `t` tree stroke vocabulary, plus the `b` board-art path through `drawBoard()`.
- Classic campaign records in `camp-a.js` and `camp-b.js` demonstrate populated `art` data. The chapter-card paintings under `docs/art/ch1-8.webp` are separate from the map drawing.
- The Story Campaign data is selected by `camp-sets.js`; preserve the separate `inkCamp8` save and all existing mission records, order counts and spot coordinates.

This confirms the empty story-art arrays as the immediate cause of the missing terrain drawing in the inspected source. Ship should still verify the live rendering path in the actual campaign screen before closing the ticket.

## Visual atlas delivery — 2026-12-30

See [EAS-039 Eight-Map Atlas](EAS-039-EIGHT-MAP-ATLAS.html). It contains eight custom 600×380 SVG landscape studies, one per Story Campaign chapter, presented in a responsive field-atlas board. Each has a distinct geographic reading: ford, ridge, timber span, dusk causeway, moonlit harbor, damaged harbor, frozen pass and summit fortress.

The Chapter V and VI illustrations deliberately share the same shoreline silhouette and pier placements; Chapter VI changes the conditions with damaged timber, smoke and ash rather than becoming a different harbor. The board keeps tactical labels, objective rings, counters, team colors, routes and controls out of the paintings. Chapter VIII's mountain approach visually connects the outer slopes, lower gate, bridge and summit keep.

**Scope note:** this is a visual concept atlas, not production-ready raster export, not a runtime asset bundle, and not connected to the campaign screen. The map images remain design-only until Ship confirms the loader/layer contract and owner approves production treatment. It does not change the live `art: []` data.

## Direction: a hand-painted field atlas

Each map should feel like a small watercolor field sketch made on vellum—not a blank tactical board, a dashboard, or a photorealistic satellite map.

- **Water first:** one connected river, ford, harbor or frozen-water body shaped to the chapter geography. Use broad translucent washes, layered current strokes, broken soft banks and tapered brush marks.
- **Land second:** a few coherent terrain masses, ridges, wooded edges, docks, walls or fortress silhouettes. Avoid repeated icon-like trees and uniform polygon outlines.
- **Atmosphere third:** restrained mist, dusk wash, smoke, snow or reflected light appropriate to the chapter. Keep all effects subordinate to terrain and objectives.
- **Tactical layer stays crisp:** objective markers, names, order counts, attack/defense strokes, fog and result cues remain runtime overlays above the painting.
- **Color discipline:** parchment and neutral water establish the surface. Red and blue remain reserved for live team/order meaning; background art must never imply ownership or an objective.
- **One continuous material language:** use the EAS-016 flowing-water sample and EAS-003 Misty Ford sample as art-direction references. The supplied Claude artifact URLs are recorded in the EAS-016 handoff, but were not accessible in this review; do not claim those external artifacts were inspected.

## Eight chapter art briefs

| Chapter | Required landscape reading | Weather / material |
|---|---|---|
| I — The Misty Ford | Broad crossing river, shallow stones, soft near/far banks | Cool mist, pale blue-grey wash |
| II — The Sunlit Ridge | Long ridge spine, tree line and lower trail | Warm dry paper, light ochre and green |
| III — Hold the Timber Span | Timber bridge over a narrow river, wooded banks | Damp timber, cool river wash |
| IV — Crimson Banners at Dusk | Stone causeway / bridge, open banner court, river edge | Dusk violet and warm paper; no baked red banners |
| V — The Lantern Harbor | Harbor basin, piers, sheltered water and customs shore | Moonlit blue-grey with small warm lantern reflections |
| VI — Harbor in Flames | Same harbor geography as V, visibly damaged docks and smoke | Soot / ember atmosphere; no red ownership-like fields |
| VII — The Frozen Pass | Snow pass, ridge walls and watch point | Pale ice wash, graphite rock, restrained snow texture |
| VIII — Siege of the Iron Peak | Fortress summit, bridge, lower gate and outer approaches | Cold high-altitude paper, dark stone and snow |

The art must correspond to the current map's actual geography and preserve each chapter's current spot positions. Chapters V and VI should read as the same harbor before and during the siege, not unrelated maps.

## Composition and safe zones

Logical map remains **600×380**. Treat the current `sp` coordinates in `camp-c.js` / `camp-d.js` as authoritative.

- Keep a low-detail halo of roughly 70 logical map units around every objective center and its label lane.
- Do not draw a river crossing, bridge silhouette, fortress gate or other strong landmark directly under a spot unless it is intentionally the landmark being contested and the label remains legible.
- Keep the map edges visually connected; avoid large empty rectangles that make the drawing feel unfinished.
- No text, objective rings, numbers, team marks, order paths, winners, controls or UI-shaped ornaments baked into the art.
- The illustration is atmosphere and geography, not an alternate source of tactical truth.

## Implementation guidance for Ship

1. Start by populating the eight `CHRON[].art` entries using the current campaign drawing contract. Prefer the existing renderer and data format where they can achieve the art direction; do not introduce a raster asset loader just to solve empty arrays.
2. If the existing stroke vocabulary cannot produce smooth layered water and coherent landforms, propose the smallest backward-compatible renderer extension and provide a static preview before implementing it.
3. Preserve Classic campaign rendering, the existing chapter-card paintings, objective coordinates, map dimensions, hit testing, save keys and all combat/order behavior.
4. Keep art data deterministic and cached; do not run per-frame procedural noise or full-canvas Tides pixel painting for these static campaign backgrounds.
5. Do not attach `FLOW.splat()` / `FLOW.unwarp()` to campaign controls. Ink Flow is the cloth displacement system, not a generic control or map-art engine.
6. Preserve the existing draw-in progression where feasible, but make sure the completed map is fully illustrated. If the current reveal animation makes the terrain look like it never finishes drawing, fix the presentation and test the final state.

## Acceptance evidence

- [ ] All eight Story Campaign maps visibly contain their own coherent terrain and water illustration; none remain blank.
- [ ] Chapter V / VI show related harbor geography with distinct conditions.
- [ ] All live objective markers, labels and order overlays remain readable over the art.
- [ ] Objective centers, hit radius, map size, campaign order, saves and tactical semantics are unchanged.
- [ ] Classic campaign maps remain visually unchanged.
- [ ] Map art is deterministic and does not add a per-frame full-resolution painting loop.
- [ ] Check all eight chapters at 568×320, 320×568 and 390×844; include landscape and narrow portrait screenshots.
- [ ] Verify the fully drawn state and the in-progress draw-in state.
- [ ] Report headless/browser evidence separately from physical-device and human-playtest evidence.

## Boundary and ownership

This is a design handoff, not permission for Easel to edit runtime. Ship Claude owns `camp-c.js`, `camp-d.js`, `camp-art.js`, any approved map-art data and relevant tests. Any renderer extension must be called out before it expands the runtime file scope. No gameplay, balance, save, objective or network changes are authorized.

## Source snapshot

| File | Blob SHA |
|---|---|
| `docs/game/camp-c.js` | `9d26edfb1365bc15f32c4fd2268cb42b6254e022` |
| `docs/game/camp-d.js` | `1780a1c00fab10935801832ca77c34d0781a3187` |
| `docs/game/camp-art.js` | `dc5582575fd81dceec11ff16c45f67391ff27160` |
| `docs/game/camp-board.js` | `cbc6afc580b35b061802354e00fc81c8a77fc774` |
| `docs/game/camp-a.js` | `6ecf4e25539c5f1c27e4d1ec5700696ba2862363` |
| `docs/game/camp-b.js` | `86a61ded319c5cce9f7ca8caac6b3e81a859f97e` |

No runtime files, production art, tests or deployment settings were changed by this ticket.


## Current-main refresh — 2026-12-30

Rechecked the current Ink-Skirmish `main` head `e94dfa1cea03d8a3829af7c1d1e3e168e2bd89b6`. The eight Story records in `camp-c.js` / `camp-d.js` and `camp-art.js` remain at the same source blob SHAs listed above; all eight still have `art: []`, and the renderer still consumes those arrays. The current Ship ticket index and queue do not list EAS-039, and no EAS-039 issue or PR is visible. This atlas is ready for Ship / owner triage; it is not an implementation authorization and no runtime paths were changed.

## Renderer integration handoff — 2026-12-30

See [EAS-039 Renderer Integration Note](EAS-039-RENDERER-INTEGRATION-NOTE.md). This source review checks the live canvas path instead of assuming that the concept SVGs can be placed into the current `art` arrays.

- The campaign canvas is 600×380. `campFrame()` runs the 1.8-second map drawing sequence, calls `drawMap()`, and only then paints the objective/label/order layer.
- `drawMap()` consumes the existing `r/p/h/t` stroke records or the `b` / `drawBoard()` Path2D path. `drawBoard()` has flat fills and strokes; the atlas's gradients, filters and grain require a separate background-image path.
- `drawSpots()` uses the `sc.art[0] === 'b'` sentinel for label styling. Background-image identity must be kept separate from `sc.art`.
- The eight SVG masters now exist as individual 1200×760 output / 600×380 viewBox files under [maps/](maps/). The atlas preview links directly to each master.
- Recommended integration: one static same-origin background per chapter, resolved/cached outside the frame loop and drawn beneath tactical overlays; retain non-empty supported vector strokes for fallback and progressive brush detail. Ship must choose SVG-vs-WebP after browser/device validation and confirm loader/failure behavior.
- No image hook currently exists in `extra-files.js`; Ship owns any new loader, runtime module, campaign data references and tests.

**Updated runtime main:** `ed6c3d6639ecbf7f039a05fc8b7b60edfd53ccf7`. It is an Easel review commit; campaign source blobs remain as recorded in the integration note. EAS-039 is still absent from Ship's live queue and there is no campaign-art PR/issue. Owner / Ship triage is required before runtime implementation.

**Validation performed on this design package:** eight standalone SVG roots checked for 600×380 viewBox, 1200×760 output, title and description, no scripts / foreignObject / external hrefs; atlas has eight linked cards. Structural checks only; browser rendering, raster export, canvas integration, device performance and live-game tests have not been run.
