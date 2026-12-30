# E2-008 — Campaign maps need real illustration, not empty stroke data

**Status:** Design direction and source-backed diagnosis committed. Design-only; not a runtime patch or production approval.  
**Design owner:** Easel / ChatGPT.  
**Runtime owner:** Ship Claude.  
**Source snapshot:** Ink Skirmish main at `a2873180373d9c6cc85bd394adebb6af2cf2fd97`.

## User direction

The user reports that Campaign maps still have no drawing and asks for smoother ink, richer water textures, and fewer HTML-like buttons and dropdown menus. Four UnityAI mockups supplied in the conversation establish a painted tabletop-war composition: a readable river/bridge, opposing red and blue forces, terrain that feels like a real place, soft territorial pigment, and a concise capture/result treatment.

The user also supplied four Claude artifact references:
- https://claude.ai/artifact/WEmmb18oUbyCSkYyB1JMiB
- https://claude.ai/artifact/7cCNqKnoFSoib9SuNLB3vk
- https://claude.ai/artifact/J6x28oudNk3GYzmq6dV7KL
- https://claude.ai/artifact/CxxmVRwFgSmV9xB7XFsjbf

Those Claude artifact pages were not accessible to the review tools in this pass. Their contents are not represented or inferred here; request exported screenshots or source if their details need to be incorporated. The four UnityAI mockup images supplied in-chat were visible and used as composition references.

## Confirmed root cause: the eight story maps have no art data

This is more specific than the earlier general asset-inventory note.

- `docs/game/camp-c.js` defines story chapters I–IV. Every record currently has `art:[]`.
- `docs/game/camp-d.js` defines chapters V–VIII. Every record also has `art:[]`.
- `docs/game/camp-art.js` draws the campaign map from `sc.art`: it maps each art instruction to line/terrain geometry, computes the total stroke count, and progressively draws those paths.
- When `sc.art` is empty, the renderer has zero map strokes to draw. It returns no drawing tip. There is no chapter-specific raster illustration fallback in this function.
- `docs/game/camp-spots.js` then adds objective rings, names and order counts. These are overlays, not landscape illustrations.
- `docs/game/camp-play.js` paints a parchment rectangle before calling the map renderer. So the current visual can be parchment plus objective markers/text, without a painted landscape.

**Conclusion:** The eight Story Campaign records are genuinely missing their map art instructions. The empty maps are not explained by the small isolated swirl PNG or by a failed CSS background. The missing art data is the direct source-level reason that the campaign renderer has no terrain strokes to reveal.

## Design board

See [E2-008 Campaign field-atlas board](E2-008-CAMPAIGN-FIELD-ATLAS-BOARD.svg). It demonstrates:
- A full illustrated landscape beneath the tactical layer: river banks, bridge, trees, village/stone structures and terrain contours.
- Water built from several long, curved, translucent pigment bands and fine broken highlights, not repeated blue stripes or a flat blue polygon.
- Smooth, continuous brush paths with rounded joins, varied opacity and a small amount of irregularity; no jittery polyline wobble as the primary ink language.
- Red and blue pigment blooms used as territorial washes, distinct from neutral river water.
- Small miniature force markers that read as pieces on a tabletop map.
- Chapter navigation represented as numbered engraved seals on a paper strip, not a row of glossy HTML buttons.
- No baked objective names, attack/defense counts, result state, hit areas or movement paths. Those remain live runtime elements.

The board is a direction study, not a finished chapter asset and not an exact screenshot of the current UI.

## Eight-chapter illustration plan

Use the approved story order and map geometry from the current story records and campaign board. Keep each named objective's current coordinate as the source of truth; do not move or rename spots as part of this art task.

| Chapter | Scene illustration | Signature water / ink treatment |
|---|---|---|
| I — The Misty Ford | Two wooded banks, shallow crossing stones, distant mist and a narrow path | Pale blue-green ford with transparent overlapping current lines; restrained fog |
| II — The Sunlit Ridge | Sunlit high ridge, sloped grassland, clustered trees and a distant pass | No dominant river; dry-brush contour strokes and warm translucent sunlight |
| III — Hold the Timber Span | Long timber bridge, river, two readable banks and a south ford | Directional current under the bridge, soft reflections and a few whitewater strokes |
| IV — Crimson Banners at Dusk | Stone bridge, causeway, banner court and dusk silhouettes | Cool slate river; warm dusk wash in the sky/land, red only for team territory |
| V — The Lantern Harbor | Moonlit harbor, docks, pier, warehouse and customs gate | Deep teal water with long quiet reflections and small lantern glints |
| VI — Harbor in Flames | Same harbor geography as V, damaged/burning quay and refuge cove | Preserve water readability; warm reflected light is localized, not an all-over red filter |
| VII — The Frozen Pass | Snow pass, camp ridge, watchtower and east shelf | Frozen blue-grey water/ice seams, snow-softened edges and sparse wind lines |
| VIII — Siege of the Iron Peak | Mountain fortress, lower gate, iron bridge, summit keep and outer redoubts | Cold mountain stream/ice; fortress silhouette and approach geography dominate |

The harbor pair (V/VI) should visibly share geography so the story escalation reads as the same place under different conditions. The bridge pair (III/IV) should share the bridge/river family but differ in material, time of day and tactical atmosphere.

## Asset contract and composition guardrails

The existing EAS-003 proposal specifies one background per chapter, 600×380 logical and 1200×760 source, WebP around 60 KB each, no text/rings/arrows, with a pale quiet zone within 70 map units of every objective. This remains a proposal until Ship confirms the actual loader/format/fallback contract.

Important dependency: the previous EAS-003 spec says to decide spot moves before painting, because labels sit below objectives and some current objective y-coordinates exceed 270. This E2-008 direction does not silently approve spot movement. Before producing final chapter images:
1. Ship confirms actual story-map loader path, supported image format, scaling, caching/lazy-load and fallback.
2. Owner decides whether low objective coordinates/label positions may move; otherwise paint quiet space around the current coordinates.
3. Review all eight at 600×380 and narrow mobile scale, with live objective rings and labels composited above them.

Do not bake dynamic UI into the image. Keep the art decorative and non-interactive.

## Smooth ink and water direction

- Prefer Bézier curves or smoothed sampled paths over high-frequency point wobble. Preserve a hand-drawn line, but avoid a vibrating or sawtooth contour.
- Use a small number of translucent layers with varied edge softness and pigment density. Avoid hard gradient bands, uniform airbrush circles, repetitive noise, and heavy splatter.
- Water should have a coherent current direction, broad tonal depth, a few broken highlights and gentle shoreline variation. Avoid a generic blue fill.
- Territory washes should soak into paper with irregular soft edges and controlled blooms. Red/blue remain faction colors; neutral water and land use muted natural hues.
- Reduced-motion/calm mode should display a static finished painting; the map draw-in may reveal the illustration with a short stroke/opacity sequence, but must not continuously animate water.

## Campaign menu and control presentation

The user asks for fewer HTML-like buttons and dropdown menus. Treat the campaign screen as a page from the same field journal as the map:
- Chapter choice: small engraved chapter seals or a vertical paper ledger with clear selected/locked states; avoid large rounded web-card buttons.
- Selected chapter: title and one-sentence briefing in serif/hand-lettered hierarchy, with stars stamped into the paper.
- Mode/action controls: compact ink-stamped tabs or clearly underlined paper actions, not glossy pill controls.
- Locked state: muted seal plus a short written reason; do not rely on color alone.
- Preserve real button semantics, keyboard/focus behavior, screen-reader labels, 44px minimum interactive targets and clear disabled states. Visual treatment may look like paper/ink; interaction must remain accessible and reliable.
- Do not introduce a dropdown for chapter selection. Keep the choice visible and scannable.
- Do not remove controls or alter progression/save semantics in a visual redesign.

The four Claude artifacts may contain additional UI direction; this section is based only on the user's written request and the accessible UnityAI mockups, not on the inaccessible artifact contents.

## Ship Claude implementation handoff — proposed scope, not authorization to edit

**Diagnosis ticket:** populate the eight Story Campaign `art` arrays or add a dedicated, reviewed chapter-background layer so every story chapter renders a complete landscape. The current source has no art instructions at all in `camp-c.js` or `camp-d.js`.

Recommended implementation sequence:
1. Confirm exact current main SHA and local uncommitted state.
2. Confirm the production image loader and whether chapter-specific WebP assets are supported. If not, implement smooth vector scene art in the existing campaign canvas only after the required path is agreed.
3. Build one pilot map (Chapter III or I) with water/land/bridge hierarchy, and show actual mobile screenshots with objectives and order overlays.
4. Once the pilot is accepted, create the remaining seven scenes using the chapter table above.
5. Only then redesign the chapter selector/menu in the paper-ledger style, preserving all controls, accessibility and save/progression behavior.
6. Test all eight chapters, both Classic and Story sets, locked/won states, objective taps, 320×568 / 390×844 / 844×390, reduced motion, image-load failure and the existing campaign regression suite.

**Potential runtime paths for Ship to assess, not a write allowlist:** `camp-c.js`, `camp-d.js`, `camp-art.js`, `camp-play.js`, `camp-menu.js`, `extra-files.js`, plus new chapter image assets if supported. Easel is not authorizing a runtime edit in these files; Ship must return the loader/path plan before implementation.

## Evidence limits

- Source code directly confirms all eight Story Campaign `art` arrays are empty and the renderer draws from those arrays.
- Four UnityAI mockups were supplied as images in this conversation and informed the composition direction.
- The four Claude artifact URLs were inaccessible to the review tools; their content is not claimed to have been reviewed.
- No runtime files, image assets, campaign data, save keys or gameplay rules were changed.
- No live browser/device screenshots, performance measurements or regression tests were run in this design pass.

