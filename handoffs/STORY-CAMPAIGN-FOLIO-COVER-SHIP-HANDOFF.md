# Story Campaign Folio Cover — Ship Handoff

**Audience / runtime owner:** Ship Claude  
**Status:** Handoff-ready; source-reviewed against current `Ink-Skirmish/main`. No runtime files changed by ChatGPT.  
**User decision:** The uploaded eight-chapter folio artwork is approved as the Story Campaign's promotional cover. Ship Claude said it would finish the Campaign wording push, then mock up the artwork in the Campaign menu for review.

## 1. Goal

Add the supplied **Ink Skirmish · Eight-Chapter Campaign Folio** artwork as an optional, dedicated cover view from the Campaign menu.

The image should feel like the official Story Campaign poster, not replace the playable chapter cards or individual map/battle screens.

The eight names in the artwork match the current Story data:
1. The Misty Ford
2. The Sunlit Ridge
3. Hold the Timber Span
4. Crimson Banners at Dusk
5. The Lantern Harbor
6. Harbor in Flames
7. The Frozen Pass
8. Siege of the Iron Peak

No chapter renaming or data changes are requested.

## 2. Artwork source and handling

Use the exact artwork attached by the user in the conversation. Do not substitute an AI redraw, stock image, crop that removes chapter panels, or newly generated variant.

The inspected upload has:
- Dimensions: **1536 × 1152 px**
- Aspect ratio: **4:3**
- Color mode: RGB
- Actual file encoding: **WebP**, despite the attachment filename ending in `.jpg`.

When adding it to the runtime repository:
- Store it with a truthful extension and MIME type (prefer `.webp`), or convert it to a real JPEG/PNG and verify the converted file.
- Preserve the full poster, border, all eight illustrations, all titles, and footer.
- Avoid unnecessary lossy recompression or stretching.
- Use an explicit descriptive alt text such as: **“Ink Skirmish eight-chapter Story Campaign folio, showing all eight chapter illustrations and titles.”**
- Ensure missing/failed image loading leaves the Campaign menu usable and presents a simple fallback message.

## 3. Current Campaign menu context

Source reviewed:
- `docs/game/camp-menu.js`
- `docs/game/homeextra.js`
- `docs/game/camp-c.js`
- `docs/game/camp-d.js`
- `docs/game/camp-sets.js`

The wording/count correction has already landed in runtime commit **4be0a67ea0bc4abe3e935bbe3c5bd8d9a7b0e178**:
- Home now advertises **“8 story chapters + Classic 4”**.
- The menu heading identifies **“Story Campaign: 8 chapters”** or **“Classic: 4 missions”**.
- The switch button names its destination and count.
- A menu regression test was added.

Current `campMenu()` structure:
1. Active campaign heading and progress summary.
2. Drawing Drills and Field Lab buttons.
3. Story/Classic switch.
4. Active set's playable chapter/mission cards.

The Folio action must fit this existing structure without hiding, replacing, or pushing the drills and chapter list into an awkward position.

## 4. Recommended interaction

### Campaign menu entry point

Add a clearly labelled **“View Campaign Folio”** action directly beneath the active Campaign heading/progress summary.

- Show this action when Story Campaign is active (`campKey === 'inkCamp8'`).
- Do not present the Story Folio as a Classic mission or imply that Classic has eight chapters.
- Keep Drawing Drills visible near the top of the menu.
- Do not require opening the folio to play any chapter.

### Folio viewer

Open the artwork in a dedicated overlay/dialog, not inline as a tiny image above the mission cards.

Required behavior:
- Center the full 4:3 poster, preserve aspect ratio, and provide a visible **Close** control with at least a 44px target.
- Support Escape/back navigation and normal dialog focus behavior.
- Provide a fit-to-view state and a deliberate zoom state with panning/scrolling, so the chapter titles remain readable on a phone.
- Keep the close control visible while zoomed.
- Do not change campaign selection, chapter unlocks, active save key, or progress when opening/closing.
- Keep the user in the Campaign menu after closing the viewer.
- Use safe DOM construction / an image element; do not inject untrusted HTML.

The first view should show the whole artwork. On narrow screens, the zoom action should enlarge the image without stretching it, and allow both horizontal and vertical pan as needed.

## 5. Mockup review before final polish

Ship Claude's promised reviewable mockup should demonstrate:

1. **320px portrait:** menu entry placement, folio open, fit view, zoom/pan and close.
2. **390px portrait:** menu spacing, visible Drawing Drills, chapter list remaining easy to reach.
3. **Desktop / wider viewport:** poster centered at a useful size with no excessive empty space.
4. **Classic active:** no misleading Story Folio label/action unless the action explicitly switches to Story and names that effect.

Attach screenshots or a small browser preview to the implementation issue before calling the UI approved. A headless viewport is not a physical-device test.

## 6. Acceptance criteria

- The supplied poster is used exactly, with correct file encoding/extension and no missing or altered chapter title.
- “View Campaign Folio” is easy to find in Story Campaign and does not obscure the drills or chapter cards.
- The folio opens in a dedicated viewer with fit and zoom/pan states.
- The viewer works at 320px and 390px portrait and at a wider viewport.
- Close, Escape, and browser back behavior are sensible and return to the existing Campaign menu.
- Opening/closing does not mutate progress, unlocks, selected campaign set, or either save key (`inkCamp8` / `inkCamp`).
- Classic continues to show exactly four missions; Story continues to show eight chapters.
- Image failure does not break the menu or make chapters inaccessible.
- Automated/browser validation is reported separately from physical-device validation.

## 7. Non-goals and ownership

Do not:
- Replace playable chapter cards with the poster.
- Change Campaign rules, mission balance, order caps, resolver, unlocks, or saves.
- Mix Classic missions and Story chapters.
- Replace the actual chapter battle maps with this promotional image.
- Add the artwork to the main battle scene or force it to load before the player opens the Folio.

**Ship Claude** owns asset integration, runtime UI, automated tests, deployment, and runtime commits. The user asked Ship to present a mockup for review before the final menu treatment. Easel Claude remains the visual-design owner; this handoff is an implementation brief, not a competing Easel design. ChatGPT has not edited runtime or Easel-owned files.
