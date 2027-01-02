# GROW-05 — Shareable battle moment storyboard

**Audit date:** 2027-01-02  
**Status:** Storyboard only; no gameplay recording or publication performed.

## Existing visual assets and experience

The repository contains:
- `docs/og-preview.png` (referenced by both Classic and 5v5 Open Graph metadata).
- A waving banner, drawn attack/defense orders, battle spotlighting, capture plaques and result tags described in the README.
- A separate Ink Tides preview at `/ink-tides/`.

The README says spots resolve one at a time (Ridge, Bridge, Village), with a spotlight; a captured spot advances the front line, and the result plaque later shrinks to a tag. This is a natural short demo arc.

## 15-second silent-first storyboard

| Time | Shot | On-screen caption |
|---|---|---|
| 0–2s | Full hand-inked map/banner; title appears | “INK SKIRMISH” |
| 2–5s | Genuine capture of player drawing an attack arrow | “Draw an attack” |
| 5–7s | Draw defense line on a different/appropriate approach | “Set your defense” |
| 7–9s | Tap Ready; brief transition | “Lock your orders” |
| 9–12s | Real match resolution spotlight/capture plaque | “Outguess the other team” |
| 12–15s | Clean end card with actual play URL | “Play in your browser” |

Use a real match capture. Do not fabricate opponents, room counts, outcomes or UI. If a suitable full match cannot be staged, use a clearly labeled “gameplay preview” recorded in a local test session.

## Capture specification

- Primary: 1920×1080, 16:9, 30 fps.
- Alternate vertical crop: 1080×1920, but only if the game UI remains readable; do not crop away the drawn order or result.
- GIF fallback: 960×540, 12–15 fps, short loop, optimized under 8 MB if practical.
- Burned-in captions; no essential narration/audio.
- Keep cursor/touch indicator subtle and visible only while drawing.
- Avoid rapid flashes, strobing ink effects or fast zooms; honor reduced-motion design in any edited sequence.
- Record from the actual deployed game or a clearly marked local build. State which one.

## Capture checklist

1. Confirm server is reachable and match completes reliably.
2. Use a fresh test account/session with no personal information visible.
3. Capture a valid order and a complete outcome.
4. Check that no recovery code, invite token, private room ID or player-identifying data is exposed.
5. Review at phone width and with captions only.
6. Link to Classic or 5v5 according to the footage actually shown.

## End-card copy

**INK SKIRMISH**  
Draw your orders. Outguess the other team.  
Play Classic: https://operationsresearchbit.github.io/Ink-Skirmish/  
Play 5v5: https://operationsresearchbit.github.io/Ink-Skirmish/5v5/

**Status:** Storyboard complete. No authentic footage was available in this audit, so no GIF/video is claimed.
