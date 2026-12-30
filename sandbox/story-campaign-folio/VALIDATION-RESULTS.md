# Story Campaign Folio — prototype validation record

**Run date:** 2026-12-30  
**Status:** The pre-thumbnail prototype passed headless Chromium checks. The latest thumbnail-aware assertions are committed but still require a fresh run; not runtime-integrated or device-validated.  
**Purpose:** Record the repeatable browser check results for the isolated Folio menu/viewer before Ship Claude's runtime implementation.

## Source versions

- Runtime behavior reference: `Ink-Skirmish/main` at `71e03c3ebdc931aa4d80fc1c47706c77b13d6a0c` (Campaign wording, landscape fit, and Story chapter painting thumbnails).
- Sandbox menu prototype: `7f25a8181d2a50a17115a699e9fe04ab3c22f0f1`.
- Bundled chapter image commit: `0d7a10a532c3bcd8075158eb1ca8ee1324488254`.
- Browser test suite: `247e2dd9f7573bea71618d68054c6f0a5110c193`, with portable Chromium/evidence-path updates in `35be0936e81a3cc026a3de411cc4e77b8616fa2d`.
- Run command: `python test_folio.py`.
- Environment observed during this run: Python Playwright 1.57.0; Chromium 144.0.7559.96.

## Results

**Baseline result: 28 checks passed on the pre-thumbnail prototype.** No failed assertions and no uncaught page errors were observed in that run.

The 24 viewport-specific baseline checks were run at each of:
- 320×568 portrait
- 390×844 portrait
- 844×390 landscape
- 1024×768 wide layout

For each viewport, the suite verified:
1. Story mode shows all eight correct chapter names, the Folio action, the correct heading/switch copy, and no horizontal overflow.
2. Classic mode shows the four actual Classic mission names, hides the Story Folio action, and names the reverse switch correctly.
3. The viewer opens with the original 1536×1152 (4:3) poster and a Close target at least 44×44 CSS pixels.
4. Zoom creates an enlarged, scrollable/pannable poster.
5. Fit returns the complete poster inside the viewer.
6. Close returns focus to the Campaign Folio action.

Four additional checks verified:
- Escape closes the viewer and restores focus.
- An invalid/missing image reveals the fallback while the Campaign menu and eight chapters remain present.
- The file picker can restore the original poster.
- No uncaught page errors occurred.

## Latest thumbnail follow-up

The current sandbox mirrors runtime's Campaign heading/switch wording and displays the eight Story card paintings from `art/ch1.webp` through `art/ch8.webp`. The eight binary files were copied from runtime `docs/art/` without transformation; their Git blob SHAs match the source asset SHAs returned from runtime `main` at `71e03c3`.

`test_folio.py` now additionally waits for all eight Story thumbnails to load, verifies their `data-art` mapping, and verifies Classic has zero painting thumbnails. These added assertions are committed but **have not yet been rerun in this environment**. Run `python test_folio.py` from a checkout of the current sandbox folder to complete that follow-up validation.

## Evidence files

The baseline repeatable test captured:
- `evidence/01-menu-320.png`
- `evidence/02-viewer-fit-320.png`
- `evidence/03-viewer-zoom-320.png`
- `evidence/04-menu-390.png`
- `evidence/05-landscape-844x390.png`

The complete review ZIP contains the HTML, exact uploaded WebP poster, test script, README, and these five screenshots. The images are local review evidence; the repository source remains an isolated sandbox prototype.

## What this does not prove

- No physical phone/tablet was tested.
- No published GitHub Pages build was inspected.
- No runtime code or production asset loader was changed.
- No real campaign progress, unlock, save, or gameplay state is used; the prototype's chapter states and progress are illustrative.
- The test suite validates the isolated menu/viewer only. It does not validate Ship Claude's eventual runtime implementation.

## Ownership and next gate

ChatGPT owns this sandbox prototype and validation record. **Ship Claude owns runtime asset integration, the real Campaign menu/viewer, runtime tests, and deployment.** Easel Claude owns visual-design review. The next gate is Ship's reviewable runtime mockup, followed by runtime/browser and physical-device validation.
