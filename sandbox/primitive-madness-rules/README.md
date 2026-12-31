# Primitive Madness — isolated rules-module sandbox

**Status:** Prototype-tested candidate modules. This folder is deliberately disconnected from every production runtime.

## Why this lives here

The supplied code names `src/rules/` and `src/ui/`, but no matching `A Primitive Madness` / `Black Swan` repository is available in the linked GitHub account. `GameSmithStudio` is a pseudocode visualizer with a different `src/` layout, and `Ink-Skirmish` has a different server-authoritative objective/route combat system plus a current 1.0 runtime freeze. Dropping these CRT / formation rules into either production project would be an unsafe architecture and rules mismatch.

This sandbox preserves the requested module layout under its own isolated project directory. It is not imported by Ink-Skirmish, GameSmithStudio, GitHub Pages, or a deployment workflow.

## Layout

- `src/rules/formations.js` — formation hit thresholds and non-stacking SP loss.
- `src/rules/combat.js` — CRT resolution, status column shifts, weapon range and assault modifiers.
- `src/rules/movement.js` — maneuver costs, artillery restrictions and Skirmish Order.
- `src/rules/scenarios.js` — supplied scenario records, tournament cost formula and sandbox force builder.
- `src/rules/events.js` — event draw / effect handling.
- `src/ui/easel.js` — canvas command controls with pointer hit testing.
- `src/ui/ink-stroke.js` — tapered multi-point ink stroke renderer.
- `src/ui/noise.js`, `water-texture.js` — standalone procedural water texture for this sandbox (not an imported Ink Tides implementation).
- `tests/` — Node built-in tests.

## Run

Requires Node 18+; no dependencies.

```sh
npm test
```

## Values that remain provisional

The supplied text did not include the printed CRT body or source page for the movement / tournament values. This sandbox therefore does not invent a historical table:

- `resolveCombat` requires a caller-provided 6×14 CRT and validates its shape.
- Default `shaken` / `disrupted` shifts remain the supplied `-1` / `-2` assumptions and can be replaced via an injected rules profile.
- `marchColumnBonus: 1`, artillery disengage `+3 MP`, and the tournament entry multipliers are explicitly marked provisional configuration.
- Only four scenario entries were supplied, although the text says eight plus an add-on. The registry is labelled partial rather than claiming completeness.

## Corrections made before acceptance

- The empty-deck event path now applies the default event effect before returning it.
- Ink strokes draw through the final point (the supplied implementation omitted that segment).
- Water texture writes actual pixel values and calls `putImageData` once after filling the frame (the supplied implementation wrote no pixels and uploaded inside the row loop).
- Input validation covers unknown weapons, invalid die / column / CRT shapes, malformed formations, movement parameters and unsupported scenario sides.
- Canvas buttons scale pointer coordinates and guard missing handlers / contexts. This remains a canvas prototype, not a complete accessible DOM control system.

## Integration boundary

These modules must not be copied into a production application until the owner identifies the intended repository, supplies the printed CRT / campaign reference, approves the provisional values, and reviews the actual target architecture. A successful sandbox test only proves this isolated package's stated checks.


## Validation record

On 2026-12-31, a local mirror of the committed sandbox sources was checked with Node v22.16.0:

- `npm run check` — PASS (all source modules syntax-checked).
- `npm test` — PASS (24 tests, 0 failures).

No GitHub Actions workflow or browser/device playtest has been run for this sandbox package. The tests use mock canvas contexts and a synthetic CRT fixture; they do not verify printed-rulebook values.
