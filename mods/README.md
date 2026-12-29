# InkMod — archived technical sandbox (not a deliverable)

> **DRAFT ONLY — NOT FOR RELEASE, NOT AN INSTALLABLE GAME FEATURE, AND NOT A CLAUDE RUNTIME HANDOFF.**

This folder preserves an early CLI/data-format experiment. It is not the community mod kit, not approved for distribution, and not part of Ink Skirmish. Do not copy it into the game, publish it as an official mod tool, or assign it to Claude or Easel as implementation work.

The actual sequel/map design material for Easel review lives separately under **`easel/drafts/`**. Those drafts are visual/design references, not runtime specifications.

The experiment is intentionally kept here for reference. It does not modify or load into the live game. It uses declarative JSON rather than arbitrary executable JavaScript.

## Local experiment commands

Requires Python 3.9+; no third-party packages.

```sh
python3 mods/inkmod.py validate mods/examples/downtown-incident
python3 mods/inkmod.py preview mods/examples/downtown-incident --out /tmp/downtown.svg
python3 mods/inkmod.py pack mods/examples/downtown-incident --out /tmp/downtown-incident.zip
```

These commands exercise the prototype only. A successful validation or ZIP build does **not** certify compatibility, security, playability, release readiness, or acceptance as a community mod.

## Prototype format

A pack has a `mod.json` manifest and map JSON files. The validator checks basic structure, safe relative paths, IDs, coordinate bounds, actor spawn references, and objective references. It is not a full schema, route solver, simulation engine, or runtime security boundary.

## Non-goals

- No integration with the live Ink Skirmish runtime.
- No automatic transfer to Claude or Easel implementation queues.
- No official publishing, distribution, installation, dependency system, or compatibility promise.
- No migration of files from `quality/drafts/`.
