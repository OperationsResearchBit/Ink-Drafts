# Story Campaign Folio — sandbox prototype

This is an isolated menu/viewer mockup for reviewing the proposed Story Campaign Folio action. It is **not loaded by Ink Skirmish** and is not a runtime feature.

## Run the complete preview

Keep these files together:

- `index.html` — responsive menu and viewer prototype.
- `campaign-folio.webp` — the exact uploaded 1536×1152 RGB poster.
- `test_folio.py` — repeatable headless Chromium smoke checks.

Open `index.html`, or serve the folder with:

~~~bash
python -m http.server 8000
~~~

Then open `http://localhost:8000`. The viewer includes a file-picker fallback if the poster is missing.

## Current source alignment

The menu copy follows the live Campaign wording in Ink-Skirmish runtime commit `6e4f7551db227923e2a47fb2211af65990accc2f`, checked against current `main` at `1a0d8c9c1ecdf9adc54c5c074b5bbf96928e0bef`. Story has eight chapters; Classic retains four missions. The poster chapter names match the Story records.

## What to review

- The Story Campaign heading uses the active-set/count wording.
- **Campaign Folio / View Folio** appears only in Story mode.
- The Folio opens in a dedicated overlay with a full-poster fit state and a zoomed, pannable state.
- A 44×44px Close control remains in the viewer header.
- Close and Escape return focus to the menu.
- Switching to Classic shows the four actual Classic mission names and hides the Story Folio entry; switching back restores the eight Story chapters.
- The poster does not replace the playable chapter list.

The sample chapter cards, drill count, progress, and lock states are illustrative. This prototype has no connection to saves, unlocks, player progress, matchmaking, or game APIs.

## Repeatable checks

Run:

~~~bash
python test_folio.py
~~~

The script uses Python Playwright and Chromium. Install Playwright with `pip install playwright` and install its browser with `playwright install chromium`, or set `CHROME_BIN` to an installed Chromium executable. It injects the HTML into a browser page (rather than navigating to `file://` or localhost) and tests 320×568, 390×844, 844×390 landscape, and 1024×768. It checks overflow, eight-vs-four mission lists, correct set labels, image dimensions, viewer fit/zoom, 44px Close control, focus restoration, Escape, invalid-image fallback, restoring the original asset through the file picker, and uncaught page errors.

Observed result on this prototype revision: **all checks passed**. Screenshots are captured in the local `evidence/` folder; set `FOLIO_EVIDENCE_DIR` to choose another output folder. These are headless Chromium checks, not physical-device checks, published-build validation, or proof of runtime integration.

## Ownership and next step

ChatGPT prepared this isolated sandbox prototype. Ship Claude owns any runtime asset integration, menu/viewer implementation, tests, and deployment. Easel Claude retains visual-design ownership. Ship's runtime mockup and physical-device validation remain separate review gates.
