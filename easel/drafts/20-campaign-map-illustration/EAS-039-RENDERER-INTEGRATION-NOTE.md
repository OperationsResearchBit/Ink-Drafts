# EAS-039 — Campaign map renderer integration note

**Status:** Source-grounded implementation proposal for Ship Claude. Design-only; no runtime authorization or runtime code changes.

## Current source contract (Ink-Skirmish main, 2026-12-30)

Latest reviewed runtime main: `ed6c3d6639ecbf7f039a05fc8b7b60edfd53ccf7`. That head adds Easel review documents; the campaign-rendering paths below are unchanged from the previously inspected source.

| File | Current blob SHA | Role |
|---|---|---|
| `docs/game/camp-c.js` | `9d26edfb1365bc15f32c4fd2268cb42b6254e022` | Story chapters I–IV; all four `art: []` |
| `docs/game/camp-d.js` | `1780a1c00fab10935801832ca77c34d0781a3187` | Story chapters V–VIII; all four `art: []` |
| `docs/game/camp-art.js` | `dc5582575fd81dceec11ff16c45f67391ff27160` | Existing line/terrain drawing from `sc.art` |
| `docs/game/camp-board.js` | `cbc6afc580b35b061802354e00fc81c8a77fc774` | `Path2D` board-shape drawing |
| `docs/game/camp-spots.js` | `1ff5a2c759e468357fafed7356d009aceb641536` | Clears the 600×380 canvas, calls `drawMap`, then reveals tactical spots |
| `docs/game/camp-play.js` | `91c2524914b66fc93fe7f77c77332a722bbc4782` | Creates the 600×380 canvas and animation loop |
| `docs/game/extra-files.js` | `710c939f66852b9dba91f0347926e33bfe8d52aa` | Loads campaign JS modules; no chapter-background module currently listed |

The latest Ship queue and ticket index still do not contain EAS-039. The visible open PR is repository onboarding work; no campaign-art PR or EAS-039 issue was found. Ship owns the implementation.

## What the current renderer actually does

1. `campPlay()` creates a 600×380 canvas and calls `campFrame()` inside `requestAnimationFrame`.
2. `campFrame()` computes `p = min(1, (now - t0) / 1800)`, paints the paper base, then calls `drawMap(c, sc, p)`.
3. While the map is drawing, a returned point drives `markerHand()`. Once progress reaches 1, `drawSpots()` paints objective rings, labels, order counts and results.
4. `drawMap()` reads `sc.art`. It supports the existing `r` water, `p` path, `h` hill and `t` tree strokes. An initial `b` item switches to `drawBoard()`.
5. `drawBoard()` constructs `Path2D` values and paints flat fills/strokes one shape at a time. It does not provide gradient, blur, turbulence/grain, or image-background support.
6. `drawSpots()` also checks whether `sc.art[0][0] === 'b'` to select its alternate label treatment. Do not repurpose the first `art` item as a background-image descriptor.

This is why the atlas should not be pasted into `art` as an SVG string or treated as a current `drawBoard` record. The watercolor assets use gradients and filters that the existing line/Path2D vocabulary cannot represent.

## Recommended integration shape

Use the eight standalone SVG masters in [`maps/`](maps/), keeping the current tactical canvas and spot geometry authoritative.

- Add a separate background key / asset lookup for each `CHRON` record. Keep it separate from `sc.art`; preserve the existing `b` sentinel and all `drawSpots()` assumptions.
- Let Ship confirm whether the runtime should draw same-origin SVGs directly to the 600×380 canvas, or export optimized 2× WebP files from these SVG masters. The SVGs have a 600×380 viewBox and a 1200×760 output size. No external resource is referenced. Do not assume an image loader exists today.
- Resolve and cache each chapter image once, outside the per-frame render path. Draw it behind every marker, label and order overlay. Do not regenerate noise, gradients or pixel textures every frame.
- Keep non-empty, simple `sc.art` strokes as a visible fallback and as the animated ink/detail pass. If the background image fails, the supported `r/p/h/t` strokes must still communicate the basic landscape; leaving `art: []` would make the fallback blank.
- Preserve the current 1.8-second progression and `markerHand()` behavior where feasible by progressively drawing the existing deterministic ink/detail strokes above the already painted geography. If Ship chooses a different reveal, show the fully illustrated map and the draw-in state in evidence; do not make the map appear permanently blank during the reveal.
- The static art must remain behind the current `drawSpots()` layer. Do not move spot centers, change hit radius, or bake labels, rings, counters, ownership colors or orders into the backgrounds.
- Preserve Classic campaign rendering and the independent `inkCamp` / `inkCamp8` saves.

## Asset source package

| Chapter | Standalone vector master | Geographic identity |
|---|---|---|
| I | [01-misty-ford.svg](maps/01-misty-ford.svg) | Broad river crossing, ford stones and mist |
| II | [02-sunlit-ridge.svg](maps/02-sunlit-ridge.svg) | Long ridge spine, woodland and lower trail |
| III | [03-timber-span.svg](maps/03-timber-span.svg) | Timber bridge, narrow river and wooded banks |
| IV | [04-crimson-banners-at-dusk.svg](maps/04-crimson-banners-at-dusk.svg) | Stone causeway, water and distant court at dusk |
| V | [05-lantern-harbor.svg](maps/05-lantern-harbor.svg) | Sheltered harbor, hooked shore and piers |
| VI | [06-harbor-in-flames.svg](maps/06-harbor-in-flames.svg) | Same shoreline / pier placement as V; damaged docks and smoke |
| VII | [07-frozen-pass.svg](maps/07-frozen-pass.svg) | Snow saddle, ice and ridge walls |
| VIII | [08-iron-peak.svg](maps/08-iron-peak.svg) | Summit keep, bridge, lower gate and outer approaches |

The visual contact sheet remains [EAS-039 Eight-Map Atlas](EAS-039-EIGHT-MAP-ATLAS.html). Each card links to its standalone 2× SVG source.

## Required checks before acceptance

- All eight Story maps load their matching background; each remains identifiable if its image is unavailable.
- Chapter V and VI have the same recognizable shoreline and pier geometry, with distinct damage/smoke states.
- Objective rings, labels, order counts, player input and result marks remain crisp above artwork.
- `campFrame` draw-in is checked at the start and at full progress; verify the 1.8-second reveal and pointer/hit mapping at 600×380.
- Classic campaign maps and `inkCamp` progress are unchanged; Story keeps `inkCamp8`.
- Image success, delayed load, failed load, cache reuse and reduced-motion behavior are checked.
- Check all eight chapters at 568×320, 320×568 and 390×844, with landscape and narrow portrait evidence. Distinguish headless browser, real device and human-playtest evidence.
- Measure frame cost on a representative phone before making performance claims.

**Out of scope:** combat, balance, chapter order, save migration, objective coordinates, hit radius, network/server behavior, ranked play, and production deployment. The eight SVGs are concept masters pending owner approval and Ship's runtime format / loader decision; they are not yet installed in the game.
