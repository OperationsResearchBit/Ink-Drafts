# Chapter-focus viewer — Easel validation record

**Concept:** Eight-chapter Campaign Folio  
**Run date:** 2026-12-30  
**Status:** Headless-browser layout study; not physical-device or runtime validation.  
**Companion:** `FOLIO-CHAPTER-FOCUS-EXPLORATION.html`

## What was tested

The standalone chapter-focus exploration was opened in headless Chromium at:

- 320×568 portrait
- 390×844 portrait
- 844×390 landscape
- 1024×768 wide layout

The browser checks covered:

1. The full embedded 640×480 (4:3) poster loads.
2. The chapter rail has eight correctly named and accessible buttons.
3. All chapter buttons retain visible touch-sized hit areas: at least 44px wide and 42px tall in portrait, with the compact 38px height treatment in short landscape.
4. Selecting each of the eight chapters sets exactly one `aria-pressed=true` state and updates the chapter label.
5. Each selected panel's estimated focus center remains within the visible stage after the scroll has settled.
6. The stage becomes scrollable in both directions in focus mode.
7. Fit all clears the selected chapter and restores the full poster.
8. The document has no horizontal overflow at any tested viewport.
9. Escape and the Close control both close the viewer and return focus to the View Folio action.
10. No uncaught browser page errors occur.

## Observed result

**All checks passed.** Eight focus selections were exercised at each of the four viewport sizes: **32 chapter-focus selections** in total. The selected panel center remained visible in the stage after the browser animation frame completed.

Screenshots were captured locally:
- `evidence-focus/viewer-index-320.png`
- `evidence-focus/viewer-index-390.png`
- `evidence-focus/viewer-index-landscape.png`
- `evidence-focus/focus-misty-ford.png`
- `evidence-focus/focus-iron-peak.png`

## Visual observations and trade-offs

- **320px portrait:** the four-by-two chapter rail uses the available width without horizontal scrolling. The poster stage remains large enough to inspect one panel at a time.
- **390px portrait:** the two-row rail remains orderly; the fit-all state has deliberate breathing room around the centered poster.
- **844×390 landscape:** eight compact tabs fit in a single row. This preserves vertical space for the poster while retaining direct chapter access.
- **1024px wide:** the rail remains a single row and the viewer has more room for the full artwork.

The chapter focus points are estimated from the poster's 4-column × 2-row composition. The center-visibility test confirms that the chosen focus point is on-screen; it does not prove that every chapter title and illustration is optimally framed on a real phone. A human visual review and physical-device check are still needed before deciding whether this navigation is better than the simpler zoom/pan viewer.

## Recommendation

Treat the chapter rail as an optional inspection aid, not a mandatory part of the cover viewer. The original simpler viewer remains the baseline. Keep this alternative only if the eight-button rail feels comfortable during actual touch use and the focus framing is consistently intuitive.

## Scope boundary

This record validates only the independent Easel HTML exploration. It does not change Campaign data, game behavior, the Campaign menu, or runtime code, and it is not an implementation request.