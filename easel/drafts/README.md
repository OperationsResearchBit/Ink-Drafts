# Easel review drafts — sequel maps and alternate worlds

**Audience:** Easel visual/prototype review.  
**Status:** Early design drafts only.  
**Not:** shipped mods, runtime implementation tickets, a Claude handoff, or an approved game specification.

**Access boundary:** Easel should read only the parent `easel/` directory in this repository. Do not inspect sibling folders or repository-root files. See [Easel reading rules](../README.md).

These folders contain visual briefs and coordinate/layout data Easel can interpret, sketch, rearrange, or challenge. The JSON is **Easel concept-layout data**, not the InkMod format and not loadable by the game.

## Draft set

1. **01-emergency-response** — multi-agency police, fire and EMS incident command.
2. **02-service-property-tycoon** — fast-food, shopping mall and hotel operations.
3. **03-civic-networks-logistics** — airport, rail, freight and essential-service networks.

## Review guidance

- Treat geometry, labels, routes and objectives as disposable design material.
- Explore readability, camera framing, visual hierarchy and whether the map supports the intended decisions.
- Do not implement runtime mechanics, port JSON into Ink Skirmish, package or publish these as mods.
- Send design feedback as annotations or revised drafts inside `easel/drafts/`.
- Any later request to turn a concept into a playable feature must be separately authorized and scoped.
- Do not read or migrate old files from `Ink-Skirmish/quality/drafts/`.

No files in `Ink-Skirmish` or Easel-owned runtime locations were changed by this draft set.
