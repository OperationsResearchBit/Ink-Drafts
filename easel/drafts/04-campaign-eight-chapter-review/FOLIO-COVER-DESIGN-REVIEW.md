# Eight-Chapter Campaign Folio — Easel visual exploration

**Concept:** Ink Skirmish · Eight-Chapter Campaign Folio  
**Status:** New visual concept exploration; not product approval, runtime implementation, or a Claude ticket.  
**Review basis:** The user-supplied 4:3 Campaign Folio poster and the existing Easel Campaign review in this folder.  
**Artifact:** `FOLIO-COVER-EXPLORATION.html` — a standalone, responsive menu/viewer layout study with the supplied artwork embedded as-is.

## Design issue

The poster has the visual density and finish of a complete illustrated folio: eight chapter paintings, individual labels, ornamental framing, and a footer line. At phone-menu scale, reducing the whole poster to a small banner makes its chapter names unreadable. Placing the full poster inline above the mission list also risks pushing the actual chapter choices down the screen.

The design should give the artwork an unmistakable presence without turning it into a substitute for the chapter list.

## Recommended composition

### Campaign menu

1. **Campaign identity first.** A clear campaign heading and one short descriptive line establish the current section.
2. **Folio feature second.** A contained 4:3 thumbnail, the title “Campaign Folio,” one sentence explaining its role, and a distinct “View Folio” action form a single feature card.
3. **Utility actions remain separate.** Drawing Drills and Field Lab stay in their own row, rather than being folded into the Folio card.
4. **Set switch has its own visual row.** Classic remains a distinct choice rather than part of the Folio artwork.
5. **Playable chapters remain the primary task.** The chapter list is still visible directly below the feature and controls.

The thumbnail should act as a recognizable cover, not a miniature reading surface. The viewer is where the full titles and illustrations can be comfortably examined.

### Responsive behavior

- **320px portrait:** use a compact horizontal feature card. Keep the small complete poster preview at the left; stack the “View Folio” action across the card below the text so it retains a comfortable target. Let chapter cards form one column.
- **390px portrait:** preserve the same hierarchy, with slightly more breathing room around the preview and explanatory text.
- **Landscape:** keep the feature compact and avoid forcing the full poster into the menu flow. The viewer should use available height and scroll within its own content region when zoomed.
- **Wide screens:** enlarge the feature card proportionally and retain the full two-column chapter list. Avoid scaling the poster preview so large that it competes with the Campaign heading.

## Dedicated viewer

The exploration uses a separate dialog-like viewer:

- Initial state fits the entire 4:3 image inside the available stage.
- A single zoom control enlarges the poster; the stage then scrolls in both directions, allowing the reader to inspect individual paintings and titles.
- The close action remains in the header and is designed as a 44px square target.
- Escape closes the viewer and returns keyboard focus to the “View Folio” action.
- A lightweight 640×480 WebP preview rendition of the user-supplied poster is embedded in the HTML as a data URI. It preserves the complete composition and all eight panels without cropping or repainting; the original 1536×1152 upload remains the master artwork.

## Visual trade-offs

| Choice | Benefit | Trade-off |
|---|---|---|
| Small complete thumbnail | Recognizable as the actual folio; preserves poster context | Chapter lettering is not readable until opened |
| Separate full viewer | Protects menu space and gives the poster room | Requires one extra action to inspect the art |
| Explicit zoom / fit toggle | Predictable and easy to understand | Less discoverable than pinch gestures; gesture support can be considered in a later study |
| One-column phone chapter list | Strong title readability and generous touch rows | Longer vertical scroll |
| Two-column wide chapter list | More compact use of desktop space | Long chapter titles need careful wrapping |

## Review observations

The isolated HTML was rendered with headless Chromium at:

- 320×568 portrait
- 390×844 portrait
- 844×390 landscape
- 1024×768 wide layout

The checks observed no horizontal page overflow, confirmed the embedded poster dimensions (1536×1152), exercised viewer fit/zoom and scrollability, and verified Escape/focus return without page errors. These are layout/browser observations only; they are not a physical-device or human usability test.

## Design recommendation

Keep the Folio as a **cover-and-viewer feature**, not as a replacement for campaign navigation. The small preview should establish the visual identity; the dedicated viewer should reveal the complete poster; the chapter list should remain the unmistakable route into play.

## Scope boundary

This file and its companion HTML are Easel-only visual exploration. They do not specify game mechanics, alter campaign rules, establish progression behavior, or request runtime changes. No existing draft has been overwritten. Any later runtime use requires a separate request and the appropriate owner's review.