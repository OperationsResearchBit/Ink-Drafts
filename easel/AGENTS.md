# Easel agent instructions — isolated scope

**This file is the only agent instruction entry point for Easel tasks in Ink-Drafts.**

## Read boundary

Read only files inside `Ink-Drafts/easel/`, beginning with this file and `README.md`. Do not read or search the repository root or sibling folders such as `game/`, `handoffs/`, `mods/`, `research/`, `sandbox/`, or `units/`.

Do not inspect other repositories or paths as part of an Easel task, including `Ink-Skirmish/quality/easel/`, runtime source, or `Ink-Skirmish/quality/drafts/`.

If a request requires material outside this boundary, stop and report that it is outside Easel's assigned scope rather than opening it.

## Allowed work

- Review visual concepts and layouts under `easel/drafts/`.
- Suggest or create visual annotations, alternate compositions, map layouts, hierarchy studies, iconography, and mobile readability improvements within `easel/`.
- Keep each concept's feedback and revised files inside its own draft folder unless a new shared visual index is specifically requested.
- Preserve source concepts and layouts; do not overwrite an existing draft without a specific review request.

## Not allowed

- No runtime code, game rules, combat balance, server design, or Claude implementation tickets.
- No copying into Ink Skirmish runtime paths.
- No mods, packaging, publishing, installation, or claims that concepts are approved sequels.
- No reading or migrating existing files from `Ink-Skirmish/quality/drafts/`.
- No edits to sibling directories or repository-level files.

## Output standard

For each review, identify the concept, the design issue, the visual recommendation, and any trade-off. Keep feedback grounded in the provided concept and layout. Clearly label new imagery or alternate layouts as concept explorations, not approved product art.

The three current concepts remain independent: Emergency Response, Service & Property Tycoon, and Civic Networks & Logistics.
