# Eight-Chapter Campaign — Easel review and mobile follow-up

**Review date:** 2026-12-29  
**Runtime reference:** Ink-Skirmish `b013a6666351096362d125e6403d9d5be02cb5b7`  
**Status:** Design review draft; not owner sign-off or a request for runtime changes.

## What the runtime commit establishes

Ship Claude's report identifies the following as implemented:

- Eight story chapters in the approved order, split across `camp-c.js` and `camp-d.js`.
- A separate `inkCamp8` save and unlock chain; the original four Classic missions and `inkCamp` remain available.
- Eight board compositions ported into runtime drawing data.
- 44px minimum battle/Close buttons and a guard against negative ink-bleed radius.
- Campaign tests added to the server test runner.

The report records these automated checks as passing:

- `cd server && node test/run.js`
- `node quality/easel/test.js`
- A campaign test comparing the production resolver with all eight balance tables.

It also records headless Chromium coverage at 320px, 390px and 844×390. These are useful implementation checks, but are not physical-device or human playtests.

## Design review

### Accepted as a faithful first implementation

1. **Story order and map identity.** The runtime chapter list follows the approved eight-chapter sequence.
2. **Save separation.** Keeping `inkCamp` for Classic and using `inkCamp8` for the new story is the safest of the options considered in the design handoff. It avoids silently changing the meaning of the old four star indices.
3. **Board-art port.** The commit adds distinct board drawings for all eight chapters. This is a meaningful step beyond procedural placeholder terrain.
4. **Objective-label treatment.** Labels and order counts receive a light outline on the new board backgrounds, improving separation from terrain.

### Remaining visual risks

| Area | Evidence / risk | Design follow-up |
|---|---|---|
| Narrow portrait (320px) | Ship Claude reports that order counts stay small. | Check whether each objective's attack/defense counts can be read without zooming. If not, use a compact two-line count treatment or stronger count chips; do not shrink objective names further. |
| Landscape | The map is taller than the screen and needs scrolling. | Keep the selected objective and its controls visible while the board scrolls. Avoid making the player repeatedly scroll between the map and order controls. |
| South Ford | Its map y-coordinate is 315. The current label branch moves labels above only when y is greater than 316, leaving the count baseline close to the 380px canvas edge. | Inspect the actual 320px and 390px render. If clipped or cramped, move the label/count group above the marker with a small bottom-edge safety margin. |
| Chapter VI difficulty | Report gives 420/700 allocations as wins (60%) for a chapter labelled Hard. | Treat as a balance-review question, not a visual defect. Compare the player's likely decision space and observed human success before changing the label or data. |
| Production art | The commit ports board compositions, but the visual-acceptance note distinguishes these boards from final chapter banners/menu-card art. | Do not describe the current vector boards as finished production illustrations. |

## Suggested visual QA pass

This is a design checklist for the next review, not an implementation ticket.

- [ ] 320×640: all objective names and both order counts remain readable at normal zoom.
- [ ] 390×844: no objective label, count or marker is clipped; bottom-edge labels have breathing room.
- [ ] 844×390: scrolling does not separate the active board decision from the controls needed to complete it.
- [ ] Chapters IV and VI: banner/fire details do not compete with objective names or markers.
- [ ] Chapters VII and VIII: snow and mountain linework remain subordinate to objective markers.
- [ ] Touch targets remain distinct when two nearby objectives are visible; verify on a real device.
- [ ] First-time players can distinguish their own orders, rival orders and the final capture result without relying on color alone.

## Ownership and scope

- Ship Claude owns runtime implementation, tests and device verification.
- Easel/ChatGPT owns this design review and visual follow-up.
- No runtime source, production art, save data or implementation ticket was changed by this review.
- The checklist does not approve changes to the resolver, balance tables, save keys or campaign progression.

## Source references

- Runtime commit: `b013a6666351096362d125e6403d9d5be02cb5b7`
- Ship Claude report: `Ink-Skirmish/quality/SHIP-CLAUDE-REPORT.md`
- Original visual handoff: `Ink-Skirmish/quality/easel/CAMPAIGN-BOARDS-SHIP-CLAUDE-HANDOFF.md`
- Visual acceptance: `Ink-Skirmish/quality/easel/CAMPAIGN-BOARD-VISUAL-ACCEPTANCE.md`
- Missing-assets/runtime note: `Ink-Skirmish/quality/easel/CAMPAIGN-BOARD-VISUAL-ACCEPTANCE-2.md`
