# EAS-007 — Chapter VIII label-layout specification

**Owner:** Easel — visual design specification and review  
**Runtime implementation owner:** Ship Claude  
**Status:** Proposed visual fix; owner approval and visual confirmation are still required  
**Source:** User-pasted Unity AI review  
**Scope:** Chapter VIII map labels at 568×320, especially “Lower Gate” and “East Redoubt” and their counts  
**File boundary:** This document is a design artifact only. It does not change runtime files, map coordinates, game rules, or tests.

## Problem

The Unity AI review reports that at 568×320 the “Lower Gate” and “East Redoubt” labels and their counts visually run together. The review recommends moving only the affected spots so each label can sit below its own spot.

The issue is currently documented from the supplied review; Easel has not independently inspected a current Chapter VIII screenshot or reproduced the collision.

## Design intent

At the narrow landscape viewport, every objective label should read as a distinct annotation belonging to one map spot. A player should be able to identify the spot, read its name, and distinguish its count without tracing through a crowded cluster of text.

The map should remain the primary visual surface. Do not solve the collision by shrinking all map text, hiding counts, or adding persistent UI panels.

## Recommended composition

Use the following treatment only for the Chapter VIII spots that actually collide:

1. Keep the spot marker visually primary.
2. Place its label directly below its corresponding spot, with a clear visual gap between marker and text.
3. Keep the name and count together as one label unit. Separate the count with spacing or a compact count treatment so adjacent labels cannot read as one continuous string.
4. Reposition the affected spot anchors only as much as needed to create distinct label areas. Preserve the relative map composition and avoid moving unaffected spots.
5. Keep each label close enough to its marker that the association is immediate. Do not use long leader lines as the default fix.

### Label hierarchy

- **Spot marker:** strongest visual anchor.
- **Spot name:** primary text within the annotation.
- **Count:** secondary but fully legible; it must remain visually attached to the correct spot name.
- **Nearby paths and terrain:** remain visible, but must not run through the text or reduce its contrast.

Do not abbreviate “Lower Gate” or “East Redoubt” as the first response. Retain the full names unless a later owner-approved design review establishes that the available map area cannot support them.

## Responsive behavior

### Required narrow viewport: 568×320

- Both labels sit below their own spots.
- The labels and counts have distinct, non-overlapping reading areas.
- Neither label is clipped by the map boundary or covered by a path, marker, or other annotation.
- The two labels remain distinguishable without relying on hover, zoom, or tooltips.

### Other supported sizes

- Preserve the existing layout where no collision occurs.
- Do not apply the Chapter VIII adjustment globally to every chapter.
- Check that the adjusted spots and labels remain legible at the other supported viewport sizes; avoid introducing a new collision when the viewport grows or changes orientation.

## Alternatives considered

| Option | Assessment |
|---|---|
| Move only the colliding spots | **Recommended.** Directly addresses the reported cause while limiting visual changes. |
| Shrink all labels | Not recommended. It reduces readability across the whole map to solve a local collision. |
| Abbreviate the names | Not recommended as the first fix; it weakens place recognition and does not guarantee count separation. |
| Hide counts or reveal them on tap | Not recommended. It removes information from the map's immediate reading. |
| Add long leader lines | Fallback only if a spot cannot be positioned close to its label without ambiguity. Lines can add clutter and cross paths. |

## Acceptance checklist

- [ ] At 568×320, “Lower Gate” and “East Redoubt” each sit below their own spot.
- [ ] Each count is clearly separated from the neighboring label and visibly associated with the correct name.
- [ ] The full names remain visible and legible.
- [ ] Labels do not overlap one another, spot markers, paths, or important terrain details.
- [ ] Each label remains visually close to its own spot; no ambiguous label-to-marker association is introduced.
- [ ] Only Chapter VIII elements with an actual collision are moved.
- [ ] Other supported viewport sizes are checked for regressions.
- [ ] A current screenshot at 568×320 is reviewed before the item is marked accepted.

## Evidence still needed

The source review reports the collision but does not include a screenshot in this handoff. Before exact spot offsets or final placement are approved, review the current Chapter VIII map at 568×320 and compare it with at least one larger supported viewport. The precise positions should be chosen from that visual evidence rather than guessed in this document.

## Ownership and non-goals

- Easel owns this visual recommendation, specification, and review record.
- Ship Claude owns any runtime implementation and runtime tests after the design is approved and handed over.
- This document does not authorize changes to Chapter VIII map data or coordinates.
- This document does not alter campaign balance, objective behavior, map semantics, or other chapters.
- No runtime source, assets, or tests were inspected or changed for this design specification.
