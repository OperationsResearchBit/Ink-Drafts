# InkMod — CLI-first community map starter

This is a standalone **sandbox prototype** for community-authored Ink Skirmish map packs. It does not modify or load into the live game. The first milestone deliberately uses declarative JSON only: no arbitrary JavaScript, plugins, or executable code from downloaded packs.

## Quick start

Requires Python 3.9+; no third-party packages.

```sh
python3 mods/inkmod.py validate mods/examples/downtown-incident
python3 mods/inkmod.py preview mods/examples/downtown-incident --out /tmp/downtown.svg
python3 mods/inkmod.py pack mods/examples/downtown-incident --out /tmp/downtown-incident.zip

python3 mods/inkmod.py validate mods/examples/mall-opening-weekend
python3 mods/inkmod.py preview mods/examples/mall-opening-weekend --out /tmp/mall.svg
```

Open the generated SVG in a browser. A pack contains `mod.json` and the map files listed by its `maps` field.

## Pack layout

```text
my-map/
  mod.json
  maps/
    my-scenario.json
  assets/                 # optional; referenced asset support is future work
```

## Format v1

A map has a fixed rectangular coordinate space and these data-driven collections:

- `terrain`: named rectangular terrain/features with `x,y,w,h`.
- `nodes`: points such as entrances, hydrants, dispatch, kitchens, depots.
- `actors`: units or operating teams, spawn node, capability tags, available orders.
- `objectives`: named outcomes attached to nodes.
- `events`: scenario triggers and declarative effects.

Domain-specific mechanics are expressed with tags and data, not executable callbacks. The first adapter can interpret a small shared core and ignore unknown `metadata` keys safely.

## Validation and trust boundaries

`validate` checks JSON shape, supported format version, safe relative map paths, IDs, coordinates, references, actor spawn nodes, and objective node references. It is a starter validator, not yet a full JSON Schema implementation or gameplay simulator.

`pack` revalidates before packaging and refuses path traversal. It packages only the manifest and listed map JSON files. Asset packaging, dependency resolution, signatures, publishing, and game-version negotiation are later milestones.

Never run code from a community pack. Treat all imported data and asset paths as untrusted. Runtime integration must independently validate content; this prototype is not a security boundary for the live game.

## Current limitations

- SVG preview is schematic and not the in-game renderer.
- Reachability, route connectivity, objective satisfiability, balance, and deterministic replay are not yet simulated.
- No runtime loader or compatibility promise exists.
- No existing `quality/drafts/` content was migrated.
