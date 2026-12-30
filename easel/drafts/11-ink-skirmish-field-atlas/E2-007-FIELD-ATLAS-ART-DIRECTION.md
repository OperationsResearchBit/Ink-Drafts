# E2-007 — Field Atlas: terrain and landmark art direction

**Status:** Design exploration; not production-approved.  
**Owner lane:** Easel / ChatGPT — visual design and acceptance criteria only.  
**Runtime owner:** Ship Claude for all unassigned rendering, loader, asset, and test changes.

## Why this study exists

E2-006 established the smoother ink / richer water direction. This follow-up applies that material language to the battlefield as a whole: landforms, riverbanks, woodland, village clusters, bridge and HQ. The goal is to make the map feel like one illustrated place rather than a flat field with separate decorative stamps.

This is a visual proposal, not an assertion that the current raster assets were inspected or replaced. The source-backed observations below come from current main source and the production-art inventory.

## Source-backed current structure

- docs/game/spotring.js loads art-bridge.png, art-ridge.png, art-village.png, art-hq.png, art-pen.png, art-swirl.png and the two splat images as separate MAPART images. Its landmark() function draws a selected landmark at a supplied position and width.
- docs/game/r.js draws the tactical river separately from the landmarks, with separate bank/water strokes and current marks. The visual study proposes a softer layered wash treatment; it does not authorize a change to that renderer.
- docs/game/wb-land.js adds woodland trees, cabins, trails, the citadel and an ink-swirl pond around the existing land drawing. The proposed art language should visually harmonize with these independently rendered elements.
- docs/game/fog-wash.js renders a team-tinted visibility wash and heard-contact ripples. Those are gameplay information and must remain distinct from decorative water blooms or terrain texture.
- The existing art inventory lists terrain/object imagery (art-bridge.png, art-hq.png, art-ridge.png, art-village.png), effect/tool imagery (art-splat-blue.png, art-splat-red.png, art-swirl.png, art-pen.png), and general scenes (battlefield.jpg, desk.jpg). It cautions that current use should be checked before reuse or repurposing.

## Visual direction

### Terrain
Use broad watercolor land masses, broken ridge contours, irregular woodland canopy groups, and village clusters with a readable lane. Avoid dense topographic grids, rows of identical trees, or equal-contrast detail everywhere. Keep the central play area relatively quiet so squads and orders remain prominent.

### Water and crossings
Build the river from an under-wash, restrained bank edge, translucent body color, broad highlight and a few broken ripples. Place pigment blooms near bends and banks, not as evenly distributed noise. A bridge must visibly contact both banks and receive a subtle grounding shadow. Preserve the existing river course and crossing semantics; no pathfinding or map-geometry changes are proposed.

### Landmark and objective hierarchy
Existing landmark art should remain independently placed and scalable. Objective rings, names, order counts, result halos, flags and unit markers remain live overlays; never bake them into a static terrain/background image. Keep landmark silhouettes readable at smallest supported size and avoid heavy sticker outlines.

### Tactical marks and visibility
Order paths should be smooth and pressure-aware, with restrained contrast across bright water or dark woodland. Do not reuse water ripples as fog contacts: heard-contact feedback in fog-wash.js is gameplay evidence and must remain distinct. Team ownership must remain unambiguous, and terrain texture must not reduce the contrast of squads, objectives, orders or touch targets.

## Asset treatment recommendation

Harmonize existing landmarks and terrain layers before commissioning a wholesale replacement:

1. Review the source PNGs at actual in-game scale and on a phone-sized viewport.
2. Compare silhouettes, light direction, outline weight, palette and transparent padding as a set.
3. Bring water, land washes and contact shadows into one consistent lighting/material system.
4. Replace an individual landmark only when review demonstrates a concrete mismatch or readability problem.
5. Keep gameplay labels, flags, order marks and fog outside static map art.

The board is an illustrative direction sample and does not claim to be a direct edit of current PNGs.

## Guardrails / acceptance checks for any later runtime proposal

- Gameplay untouched: no change to movement, map geometry, spot locations, objective logic, sight ranges, fog state, targeting, order semantics or server data.
- Layer separation: static terrain art contains no dynamic labels, order arrows, team ownership, counters, flags, outcome marks or fog contacts.
- Readability: squads, objectives and orders remain legible over every terrain material at desktop and smallest supported phone scale.
- Terrain hierarchy: landform and landmark silhouettes read first; texture stays subordinate.
- Water restraint: river is recognizable at a glance and avoids repeated patterns, glossy gradients or noisy decorative splatter.
- Bridge grounding: bridge-to-bank contact is clear; no floating or disconnected silhouette.
- Accessible states: selection is not communicated through color alone; any new controls retain keyboard focus, screen-reader names and dependable touch targets.
- Reduced motion: decorative water/ambient movement can be disabled while gameplay state remains fully communicated.
- Performance: no per-frame generation of large noise textures or unbounded particle effects; profile before runtime adoption.
- Fallback: missing image assets must not prevent the battlefield from drawing; verify current loader/fallback behavior before integration.

## Explicit scope boundary

Design-only. This does not edit or approve any file in Ink-Skirmish/docs/, replace existing raster art, or assign a runtime ticket to ChatGPT. Ship Claude retains implementation, integration and tests unless the project owner explicitly reassigns a precisely scoped task in EASEL-2 first.

## Evidence limitations

- Current source use was inspected for spotring.js, r.js, wb-land.js and fog-wash.js.
- The PNG source files themselves were not visually audited. No claim is made about their current visual quality, transparent margins, consistency or export dimensions.
- The art inventory notes the file names and warns that current use should be confirmed before reuse. A visual asset-by-asset audit is the next evidence step before any production art decision.
