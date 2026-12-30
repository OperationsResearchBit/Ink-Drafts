# Folio viewer — chapter-focus navigation exploration

**Concept:** Eight-chapter Campaign Folio  
**Status:** Separate Easel visual interaction study; not a runtime ticket, product approval, or change request.  
**Companion:** `FOLIO-CHAPTER-FOCUS-EXPLORATION.html`  
**Preservation:** The original `FOLIO-COVER-EXPLORATION.html` remains untouched.

## Design question

The cover-and-viewer concept solves the scale problem by keeping the full poster out of the narrow Campaign menu. A second question remains: once the viewer is open, how quickly can a phone user inspect a specific chapter panel and read its title without manually panning around the full poster?

This exploration adds an eight-item chapter rail to the viewer. Each item focuses the existing poster image on one panel; it does not create eight separate images, alter the artwork, or change campaign selection.

## Interaction

- The viewer opens in **Fit all** state, with the entire 4:3 poster visible.
- Eight chapter buttons provide direct access to a panel, using Roman numerals and short names.
- Selecting a chapter enlarges the original poster and scrolls the chosen panel into the viewing stage.
- The chosen chapter is indicated with both a clear selected state and a descriptive status line.
- Selecting another chapter jumps to that panel without requiring the player to pan back to the start.
- **Fit all** restores the complete poster and clears the selected chapter.
- Close and Escape return to the menu; focus returns to the “View Folio” action.
- The chapter rail is four columns by two rows on narrow portrait widths, and one row on wider screens. In short landscape, it remains compact.

## Visual hierarchy

1. The viewer header owns identity, current focus and Close.
2. The chapter rail is an index, not a second title block competing with the artwork.
3. The poster remains the largest element.
4. A small helper line explains the panel focus and makes clear that selecting a panel does not start a mission.

Short labels are used in the rail to keep targets readable on a 320px screen. Full chapter names remain in each button's accessible label and in the artwork itself.

## Trade-offs

| Choice | Benefit | Cost / risk |
|---|---|---|
| Eight direct chapter buttons | One tap to inspect a chosen panel | Consumes vertical room in the viewer |
| Four-by-two layout on phones | Avoids horizontal chip scrolling | Two rows reduce poster stage height |
| Focus the original single image | Preserves poster integrity and avoids duplicate art | Panel focal coordinates are estimates; each needs visual tuning |
| Scrollable zoom stage | Uses native touch and scroll behavior | Very wide focus image may need careful initial centering |
| Short visual labels + full accessible names | Keeps the rail compact without losing meaning | Visible titles are abbreviated in the rail, not in the poster |

## Review checklist

- [ ] At 320px portrait, all eight chapter buttons remain legible and comfortably tappable.
- [ ] At 390px portrait, the rail does not overpower the poster or reduce the stage excessively.
- [ ] At 844×390 landscape, the rail does not consume the available viewer height.
- [ ] Each of the eight buttons brings the correct panel into the center of the stage.
- [ ] The top and bottom row focus points do not hide the relevant poster title beneath the sticky header or rail.
- [ ] Fit all restores the entire 4:3 poster in one view.
- [ ] Close and Escape always return to the menu and restore focus.
- [ ] Keyboard focus and pressed state are visible and understandable.
- [ ] Real touch testing confirms swipe/scroll behavior and avoids accidental page scrolling behind the viewer.

## Recommendation

Keep this as an optional enhancement to the basic cover viewer. The simpler viewer remains a valid baseline. Adopt the chapter rail only if its eight targets remain easy to use at 320px and if focus alignment is accurate enough that each title and illustration appear together. If the rail feels cramped, the fallback is a single chapter selector with Previous / Next controls.

## Scope boundary

This is a visual and interaction study only. It does not specify runtime integration, alter the Campaign menu, modify mission behavior, or assign implementation work. Runtime decisions remain outside Easel's scope.
