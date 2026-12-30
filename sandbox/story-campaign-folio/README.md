# Story Campaign Folio — sandbox prototype

This directory contains a responsive menu/viewer prototype for reviewing the proposed Story Campaign Folio entry point. It is **not part of the Ink Skirmish runtime** and is not loaded by the live game.

## Run the complete preview

Use the downloadable review package containing:
- `index.html`
- `campaign-folio.webp` — the exact uploaded 1536×1152 poster.

Keep both files in the same folder, then open `index.html` or run:

```bash
python -m http.server 8000
```

Open `http://localhost:8000`. The HTML also provides a file-picker fallback if the poster file is missing.

The repository commit contains the prototype source only; the original binary poster is included in the review ZIP rather than this text-only commit. The source expects the poster beside the HTML.

## What the prototype demonstrates

- Story Campaign displays a **Campaign Folio / View Folio** action.
- Switching to Classic shows the four actual Classic mission names and hides the Story Folio action.
- The viewer opens in a separate dialog, initially fitting the full 4:3 poster.
- **Zoom in** creates a scrollable/pannable view; **Fit to screen** restores the full poster.
- Close and Escape return to the Campaign menu.
- A missing image shows a local file picker rather than breaking the rest of the menu.

The mission cards are illustrative and deliberately disconnected from saves, unlocks, player progress, matchmaking, and game APIs.

## Evidence and limitations

Smoke-tested with headless Chromium at 320×568, 390×844, and 1024×768. Checks covered:
- no horizontal page overflow at the three widths;
- eight Story cards and one ready card in Story mode;
- four Classic cards and no Folio action in Classic mode;
- Story/Classic switching in both directions;
- opening, zooming, closing, Escape handling, and focus return;
- exact 1536px-wide poster loading;
- missing-image fallback and restoring the poster through the file picker.

These are local headless-browser checks, not physical-device tests, live deployment checks, or evidence of runtime integration.

## Ownership and next step

ChatGPT prepared this isolated prototype. Ship Claude owns any runtime asset integration, menu/viewer implementation, tests, and deployment. Easel Claude retains visual-design ownership. The next product step is review of the mockup, followed by Ship's separate runtime implementation and physical-device validation.
