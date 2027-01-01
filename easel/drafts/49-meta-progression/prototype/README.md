# Painter Hub — connected portrait prototype

**Status:** Disconnected Easel concept prototype. Not approved for production and not connected to Ink Skirmish runtime systems.

## Open it

From the repository root, start any simple static file server, for example:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000/easel/drafts/49-meta-progression/prototype/
```

No build step, package installation, CDN, account or network service is required by the prototype.

## What to explore

The persistent dock is arranged **Army · Road · Battle · Studio · Folio**. Battle is the larger central action; the other four are secondary destinations.

- **Battle:** start the illustrative first-session practice, continue into the introductory campaign, enter a sample match state, review the sample result, then use the central Battle Again action.
- **Army:** inspect the placeholder commander and practice-earned skill choice.
- **Road:** see guaranteed milestones and the separate competitive-rating/account-progress distinction.
- **Studio:** choose Ink, Crayon, Pencil or Powder and watch the swatch preview change.
- **Folio:** inspect profile, awards, settings and disconnected account/recovery placeholders.

The concept intentionally represents the full tutorial → campaign → sample match → result → Battle Again bridge while keeping match behavior illustrative. It omits chest slots/timers, daily claims, shards, duplicate conversion, premium currency, paid acceleration and numerical power upgrades.

## Source map

- `index.html` — semantic shell and persistent destination dock.
- `styles.css` — paper/wood visual system, responsive layout, focus and reduced-motion styles.
- `app.mjs` — pure state transitions and DOM rendering.
- `tests/prototype.test.mjs` — automated contract/regression checks (added by META-12).
- [Validation record](VALIDATION.md) — exact validation evidence and remaining manual checks (added by META-12).

## Status boundary

All reward labels, progression beats and character/loadout content are illustrative. The prototype does not prove actual game rules, unlock thresholds, matchmaking behavior, server reward delivery, responsive rendering on a physical phone, assistive-technology behavior or player comprehension.

## Responsive layout intent

This is a portrait-first layout specification based on the committed CSS breakpoints, not a screenshot-verified device matrix.

| Viewport width | Intended treatment | Current CSS behavior |
|---:|---|---|
| 320px | Narrow portrait | Uses the `max-width: 380px` rules: tighter shell padding, 9px dock labels, smaller central Battle seal and compact medium selector. |
| 360px | Narrow portrait | Same compact breakpoint as 320px; content cards wrap within the parchment panel. |
| 390px | Common portrait | Uses the default mobile rules; fixed five-position dock spans the viewport with safe-area-aware bottom placement. |
| 430px | Wide portrait | Uses the same default mobile rules; shell and dock remain capped to the viewport and content panels remain fluid. |
| Landscape | Fallback, not a separate navigation model | Preserves the same dock order and fixed Battle action; content may scroll. Widths above 700px use the wider shell rule. This fallback has not been visually validated. |

Do not interpret the table as proof of rendered fit, thumb reach or hardware safe-area behavior. Those still require browser and representative-device review.