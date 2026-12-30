# Story Campaign Folio — prototype validation record

**Run date:** 2026-12-30  
**Status:** Prototype-tested in headless Chromium; not runtime-integrated or device-validated.  
**Purpose:** Record the repeatable browser check results for the isolated Folio menu/viewer before Ship Claude's runtime implementation.

## Source versions

- Runtime behavior reference: `Ink-Skirmish/main` at `1a0d8c9c1ecdf9adc54c5c074b5bbf96928e0bef` (Campaign wording update and Easel landscape-fit follow-up).
- Sandbox menu prototype: `87d16988c6733f384efb9ac97766b4588f81fba1`.
- Browser test suite: `247e2dd9f7573bea71618d68054c6f0a5110c193`, with portable Chromium/evidence-path updates in `35be0936e81a3cc026a3de411cc4e77b8616fa2d`.
- Run command: `python test_folio.py`.
- Environment observed during this run: Python Playwright 1.57.0; Chromium 144.0.7559.96.

## Results

**Result: 28 baseline checks passed on the pre-thumbnail prototype.** No failed assertions and no uncaught page errors.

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

## Evidence files

The repeatable test captures:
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
