# E2-007 follow-up — current art-set visual audit

**Status:** Source-reviewed and visually audited; design recommendations only. Not production-approved.  
**Owner lane:** Easel / ChatGPT. Runtime rendering, asset changes and tests remain with Ship Claude.  
**Source snapshot:** Ink Skirmish main at `a2873180373d9c6cc85bd394adebb6af2cf2fd97` (2026-12-30).  
**Related concept:** [E2-007 Field Atlas art-direction board](E2-007-FIELD-ATLAS-ART-DIRECTION.svg) · [E2-007 brief](E2-007-FIELD-ATLAS-ART-DIRECTION.md)

## Purpose and method

E2-007 identified visual inspection of the original PNG set as the next evidence step. This pass inspected the current source images from the repository, checked their native dimensions and PNG color mode, and traced their current use in the fallback renderer, landmark painter, river, woodland and spot-effect modules.

The audit is intentionally limited to the field-atlas image set. It does not replace assets, edit runtime files, or approve a new rendering treatment.

## Contact review — standalone landmarks

### Bridge — 218 × 125 PNG, RGBA

![Bridge landmark: arched stone bridge with bank contact, rocks and a few water marks](https://raw.githubusercontent.com/OperationsResearchBit/Ink-Skirmish/a2873180373d9c6cc85bd394adebb6af2cf2fd97/docs/game/art-bridge.png)

The arch and both abutments read clearly. A few bank and water marks help it sit in the landscape rather than feel like a floating icon. The light monochrome linework is consistent with the ridge and village. Keep as the bridge landmark; preserve its bank-contact details when positioning it over the river.

### Ridge — 174 × 118 PNG, RGBA

![Ridge landmark: low rolling hill with sparse trees and foreground rocks](https://raw.githubusercontent.com/OperationsResearchBit/Ink-Skirmish/a2873180373d9c6cc85bd394adebb6af2cf2fd97/docs/game/art-ridge.png)

The low hill is quiet and has a distinct profile. The sparse trees provide scale without turning the ridge into a dense forest. Fine contour marks are the first detail likely to disappear at small display sizes; the silhouette should remain the priority. Keep.

### Village — 203 × 140 PNG, RGBA

![Village landmark: clustered homes, central steeple, paths, trees and fences](https://raw.githubusercontent.com/OperationsResearchBit/Ink-Skirmish/a2873180373d9c6cc85bd394adebb6af2cf2fd97/docs/game/art-village.png)

This is the busiest of the four landmarks, but its central steeple and separated roof masses give it a readable silhouette. Paths, fences and trees support the sense of a lived-in place. At the current 135-unit draw width, small window/fence marks should be treated as texture rather than critical information. Keep; avoid adding more detail.

### Headquarters — 157 × 146 PNG, RGBA

![Headquarters landmark: compact stone keep with central tower and flag](https://raw.githubusercontent.com/OperationsResearchBit/Ink-Skirmish/a2873180373d9c6cc85bd394adebb6af2cf2fd97/docs/game/art-hq.png)

The tall central tower and flag make this the strongest vertical landmark. It reads as a fortified HQ rather than another village building. The runtime currently draws it at a narrower 90-unit width, so the smallest battlement details are secondary; preserve the tower/flag silhouette. Keep.

**Landmark-set conclusion:** bridge, ridge, village and HQ share a coherent monochrome pen-and-ink treatment, restrained detail density and similar paper-era line character. No wholesale replacement is justified by this visual audit. The atlas direction should add material richness around these silhouettes, not compete with or redraw them.

## Contact review — effects and tools

### Contested wash / pond swirl — 242 × 137 PNG, RGBA

![Swirl artwork: bridge crossing with red and blue pigment rings and splashes](https://raw.githubusercontent.com/OperationsResearchBit/Ink-Skirmish/a2873180373d9c6cc85bd394adebb6af2cf2fd97/docs/game/art-swirl.png)

This is a combined composition, not a neutral water texture: the bridge, red/blue rings and splash marks are integral to the image. Current source uses it in two different contexts:
- SpotFX draws it at a contested objective as the red/blue ring effect.
- Woodland draws the same image inside an oval pond clip and rotates it when calm mode is off.

That reuse makes the pond inherit a bridge-and-contest visual vocabulary. It also means decorative pond treatment and contested-object feedback are not independent assets. **Recommendation:** retain this file for its contested-spot role; commission or draw a separate quiet pond/eddy asset before further developing the woodland water treatment. Keep fog “heard contact” ripples separate from both.

### Blue splash fragment — 108 × 95 PNG, RGBA

![Blue splash fragment: cropped blue pigment and partial bridge/water marks](https://raw.githubusercontent.com/OperationsResearchBit/Ink-Skirmish/a2873180373d9c6cc85bd394adebb6af2cf2fd97/docs/game/art-splat-blue.png)

### Red splash fragment — 102 × 70 PNG, RGBA

![Red splash fragment: cropped red pigment and partial bridge/water marks](https://raw.githubusercontent.com/OperationsResearchBit/Ink-Skirmish/a2873180373d9c6cc85bd394adebb6af2cf2fd97/docs/game/art-splat-red.png)

Both are small fragments of the red/blue composition rather than clean, isolated pigment shapes. The current landmark preload loop loads them, but repository code search found no MAPART.splat use beyond that preload list. They are not a reliable basis for a new reusable wash system without first confirming whether they are reserved for a future effect. Do not promote them as general-purpose splatter textures in this concept.

### Scribe pen — 129 × 136 PNG, RGBA

![Scribe pen: monochrome feather quill with nib](https://raw.githubusercontent.com/OperationsResearchBit/Ink-Skirmish/a2873180373d9c6cc85bd394adebb6af2cf2fd97/docs/game/art-pen.png)

The quill is a clear tool icon and is used by the scribe-hand effect. It belongs to the interaction/tool layer, not the terrain set. Keep it out of static field backgrounds.

## Composite battlefield image

### battlefield.jpg — 720 × 900 JPEG

![Battlefield composite: portrait parchment scene with isolated ridge, village, keeps, bridge and river](https://raw.githubusercontent.com/OperationsResearchBit/Ink-Skirmish/a2873180373d9c6cc85bd394adebb6af2cf2fd97/docs/game/battlefield.jpg)

This is a pre-composed portrait sheet with several isolated landmarks and a central river/bridge treatment, not a clean landscape field plate. The current fallback renderer draws the full 720 × 900 image into a 660 × 500 destination rectangle for radio/done and the pre-battle march state.

The source aspect ratio is 0.80; the destination is 1.32. Drawing the full image into that rectangle applies horizontal scale 0.917 and vertical scale 0.556, so the artwork is compressed vertically by about 39% relative to its width. This is a definite source-to-destination aspect mismatch in the current call, though a live screenshot is still required to judge its player-visible severity.

**Recommendation:** do not reuse this portrait composite as the field-atlas landscape master. For a future visual treatment, create a composition designed for the destination map ratio (approximately 1.32:1; 1320 × 1000 is a suitable 2× working canvas), or have the runtime explicitly preserve aspect with a considered crop/cover rule. Any renderer correction belongs to Ship Claude and needs screenshot verification.

## Source-use map

| Asset | Current source use | Design disposition |
|---|---|---|
| art-bridge.png | Standalone landmark; also menu bridge | Keep; preserve visible bank contact |
| art-ridge.png | Standalone Ridge landmark | Keep; prioritize broad silhouette |
| art-village.png | Standalone Village landmark | Keep; do not increase detail density |
| art-hq.png | Standalone HQ landmark | Keep; preserve tower and flag read |
| art-swirl.png | Contested objective effect and rotating pond artwork | Retain contested role; separate pond art later |
| art-splat-blue/red.png | Preloaded; no other current code use found | Do not assume reusable or remove without Ship confirmation |
| art-pen.png | Scribe-hand tool effect | Keep in interaction layer |
| battlefield.jpg | Faded fallback backdrop in selected states | Do not stretch as a landscape master; preserve ratio or replace composition |

The river itself is currently drawn as a vector path in r.js. Landmark placement is handled by spotring.js; woodland/pond elements by wb-land.js; team fog and heard contacts by fog-wash.js. The static art should remain subordinate to those live tactical layers.

## Recommendations and priority

1. **Preserve the four landmark PNGs.** Their core silhouette and linework set is already coherent enough to carry the Field Atlas direction.
2. **Resolve the portrait/landscape mismatch in battlefield.jpg.** Ask Ship to verify the current fallback state visually; any code change is Ship-owned. If a new backdrop is commissioned, design it for the actual destination ratio rather than distorting this portrait sheet.
3. **Separate contested and decorative water semantics.** Keep the red/blue bridge-ring composition for contested spots. Use a dedicated neutral pond/eddy illustration for woodland, and keep heard-contact ripples exclusive to fog-of-war feedback.
4. **Treat the splash fragments as unverified inventory.** Confirm intended use with Ship before repurposing or pruning them.

## Evidence limits

- Source inspected: current main commit and current versions of spotring.js, fallback.js, r.js, wb-land.js, spotfx.js, scribe.js and fog-wash.js.
- Native image dimensions and PNG RGBA color mode were read from the source files. Alpha-boundary margins were not measured.
- The images were inspected directly, but no live game screenshots were captured. Runtime scaling, overlay contrast and mobile readability remain unverified.
- No physical-device, performance, regression-suite or human-playtest evidence is claimed.
- No runtime, server, loader, production asset or gameplay file was changed. This is a design review only; no implementation handoff was sent.
