# Ink Skirmish: Community Map & Sequel Sandbox

**Status:** New concept sandbox / modding proposal  
**Owner:** Ink-Drafts (design and prototype only)  
**Runtime ownership:** Claude retains ownership of Ink-Skirmish runtime files. Easel retains ownership of `quality/easel/`.  
**Scope:** New experiments only. Do not migrate existing `quality/drafts/` files.

## Direction

Ink Skirmish can become a moddable tactical-simulation platform rather than a single fixed battlefield. Community creators with ordinary CLI access should be able to author, validate, preview, package, and share new maps and scenario packs—similar to how players create and install mods for established games.

The first goal is **data-driven map mods**, not arbitrary executable plugins. Keep the initial format declarative and reviewable: map geometry, terrain, objectives, units, scenario rules, events, and presentation metadata. This makes community content easier to validate and safer to load.

## Three sequel families

### 1. Emergency Response Orders

A police / fire / EMS incident-command sequel built around dispatch, prioritization, staging, coordination, and time-critical response.

**Map settings**
- Dense downtown incident grid: intersections, alleys, high-rises, transit entrances, hospitals.
- Suburban response district: schools, homes, road closures, hydrants, wooded edges.
- Industrial waterfront: warehouses, rail sidings, fuel storage, docks, hazardous-material zones.
- Wildland–urban interface: access roads, evacuation points, water sources, changing fire perimeter.

**Core orders**
- Dispatch, stage, contain, evacuate, rescue, secure, establish perimeter, clear route, request mutual aid, hand off command.
- Police units manage access, traffic, scene security, search and evacuation support.
- Fire units manage attack/containment, exposure protection, rescue and water supply.
- EMS units triage, extract, transport and establish treatment areas.

**Strategic tension**
- Limited crews and apparatus; travel time; uncertain information; escalating incidents; fatigue; blocked routes; competing calls; command bandwidth.
- Reward coordination and sensible staging, not simply sending every unit directly to the nearest incident.
- Scenario outcomes should emphasize lives protected, hazards contained, response coverage and resource readiness rather than spectacle.

**Candidate mode:** *Incident Command* — several simultaneous incidents compete for a finite pool of units and specialist capabilities.

### 2. Service & Property Tycoon Orders

A management/tycoon sequel where players build and operate places that generate demand, congestion, staffing needs, supply flows and service failures.

**Map settings**
- Fast-food strip / drive-through cluster: kitchen, counter, parking, delivery pickup, waste, suppliers.
- Shopping mall: anchors, small shops, food court, loading dock, parking, entrances, escalators and shared services.
- Hotel district or resort: lobby, rooms, housekeeping, kitchen, conference space, maintenance, parking and guest flows.
- Mixed-use town center: retail, lodging, restaurants, transit and public realm.

**Core orders**
- Build, open, close, restock, reassign staff, clean, repair, promote, route deliveries, manage queues, resolve complaints, expand capacity.
- Customers and deliveries move through the map; bottlenecks emerge from layout and operating decisions.
- Income is not the only score: reputation, wait time, staff load, cleanliness, stockouts, safety and resilience matter.

**Strategic tension**
- Demand peaks, staffing constraints, supplier lead times, perishable inventory, queue spillback, maintenance downtime, rent and cash-flow pressure.
- Different layouts should create different operating strategies; avoid a single optimal building template.

**Candidate mode:** *Opening Weekend* — launch a new property with limited cash and staff while demand surges and unexpected disruptions occur.

### 3. Civic Networks & Logistics

A third sequel candidate focused on keeping a city functioning through infrastructure, transport and supply disruptions. This is intentionally a proposal, not a locked direction.

**Map settings**
- Airport / cargo hub: terminals, gates, baggage, runway access, fuel, maintenance and cargo staging.
- Rail-and-road interchange: depots, crossings, platforms, freight yards, bus connections and road bottlenecks.
- Port and distribution district: docks, warehouses, truck gates, rail spurs and last-mile delivery zones.
- Regional utility corridor: substations, water facilities, repair depots, roads and vulnerable connections.

**Core orders**
- Route, schedule, prioritize, inspect, repair, reroute, stage, transfer, restore, allocate and protect.
- Units can be crews, vehicles, freight, maintenance teams or mobile service teams.
- Network disruptions propagate: a blocked interchange or unavailable depot changes the whole plan.

**Strategic tension**
- Throughput versus resilience; scarce repair crews; time windows; cascading failures; demand peaks; uncertain restoration times.
- Score service continuity, recovery time, equitable coverage and resource efficiency.

**Candidate mode:** *Keep the City Moving* — respond to a sequence of disruptions while maintaining essential service levels.

## Shared modding model

### Authoring principle

A map pack should be creatable with a text editor and CLI. A contributor should not need access to the game source tree or a special editor to create a basic scenario.

Suggested package layout:

```text
my-map-pack/
  mod.json
  README.md
  maps/
    downtown-incident.json
    mall-opening-weekend.json
  assets/
    preview.png
    optional-art/
  tests/
    validation.json
```

### Proposed manifest

```json
{
  "format": "ink-map-pack",
  "formatVersion": 1,
  "id": "community.downtown-incident",
  "name": "Downtown Incident Command",
  "author": "Your handle",
  "description": "Coordinate response units across a dense city grid.",
  "gameVersion": ">=1.0.0",
  "maps": ["maps/downtown-incident.json"],
  "license": "CC-BY-4.0"
}
```

### Proposed map data concepts

- **Bounds and layers:** grid or coordinate space, named layers, spawn zones and camera framing.
- **Terrain:** roads, buildings, water, vegetation, access restrictions, hazard areas and movement costs.
- **Nodes and links:** entrances, intersections, doors, loading areas, hydrants, depots, service connections and routes.
- **Objectives:** capture/secure/serve/repair/evacuate/operate objectives with explicit completion conditions.
- **Actors:** unit archetypes, capability tags, movement profiles, capacity and scenario-specific state.
- **Orders:** allowed verbs and their preconditions, targets, duration and completion effects.
- **Events:** timed or condition-triggered incidents, demand surges, closures, equipment failures and scenario transitions.
- **Presentation:** map title, short description, legend, palette, icon keys and preview art.

The schema should permit domain-specific extensions without forcing emergency-response and tycoon maps into identical mechanics. Shared primitives can coexist with named rule modules.

## CLI-first contributor workflow

Proposed commands (names are illustrative until a CLI is implemented):

```sh
inkmod init my-map-pack
inkmod validate ./my-map-pack
inkmod preview ./my-map-pack/maps/downtown-incident.json
inkmod test ./my-map-pack
inkmod pack ./my-map-pack
inkmod install ./my-map-pack.zip
inkmod list
inkmod remove community.downtown-incident
```

### Validation gates

1. Manifest schema and supported format version.
2. Unique IDs; valid references; no missing assets.
3. Map bounds, spawn points, objective reachability and route connectivity.
4. Valid unit capabilities and order preconditions.
5. No impossible or contradictory objective conditions.
6. Resource and event bounds to prevent runaway scenarios.
7. Preview generation and deterministic seed/replay checks.
8. Package size and asset-type limits.

### Trust and compatibility

- Start with declarative JSON data; do not execute arbitrary mod JavaScript in the game page.
- Treat imported packs as untrusted input. Validate paths, sizes, IDs and references; reject traversal paths and unsupported file types.
- Version the schema independently from the game version.
- Keep mods isolated from official campaign data.
- Provide clear dependency and compatibility errors.
- Let players disable or remove a pack without changing their base installation.
- Use explicit licenses and attribution metadata for community assets.

## Sandbox milestones

### M0 — Concept maps
Create three small greybox maps: one incident-command district, one mall or fast-food property, and one logistics interchange. Use the existing game only as a visual/interaction reference; do not alter runtime code.

### M1 — Declarative format
Define the first JSON schema for bounds, terrain, nodes, objectives, actors, orders and events. Include one valid and several intentionally invalid fixtures.

### M2 — CLI validator and preview
Build a standalone prototype CLI that validates a pack and renders a static map preview. Keep it outside the runtime repository until the interface is agreed.

### M3 — Playable sandbox adapter
Demonstrate one small map loaded through a controlled adapter. Do not couple the map format to existing runtime internals prematurely.

### M4 — Community kit
Add templates, examples, documentation, packaging, version compatibility and a review/publishing workflow.

## First prototype recommendation

Start with **Emergency Response Orders: Downtown Incident Command**. It tests the hardest shared systems early: heterogeneous unit capabilities, route access, staging, multiple objectives, timed events and multi-agency coordination. Then build a compact mall/fast-food tycoon map to test whether the shared map primitives support a very different game loop.

Keep *Civic Networks & Logistics* as the third candidate until the first two prototypes reveal which shared systems are genuinely reusable.

## Boundaries and next decisions

- This document is a design sandbox, not a commitment to change Ink Skirmish's current runtime.
- New prototypes belong in Ink-Drafts. Do not move existing files out of `quality/drafts/`.
- Runtime implementation remains Claude-owned; Easel remains the visual/prototype review space.
- The third sequel's final theme is open. Civic networks/logistics is the current working candidate.
- Before implementing the CLI, inspect the current repository and agree on the minimal schema and adapter boundary.
