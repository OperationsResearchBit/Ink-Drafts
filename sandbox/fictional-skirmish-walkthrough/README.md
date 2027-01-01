# Ink Skirmish Replay Studio — disconnected prototype

> **Prototype status:** local, fictional game replay UI. This is not a real-world training or tactical simulator and is not connected to Ink Skirmish production.

Replay Studio is a small UX study for stepping through a sample six-token board-game match. It preserves the reusable parts of the supplied walkthrough architecture—ordered replay records, previous/next, autoplay, pause, bounded speed, board pan/zoom, a current-event HUD and accessible controls—while replacing the source content with fictional game events.

## What it demonstrates

- Six immutable public replay beats with validated IDs, event types, summaries and board snapshots.
- A deterministic playback controller with previous, next, jump, play, pause, replay and speed controls.
- A board-only viewport with pointer panning, wheel zoom, scale limits and optional fullscreen.
- A replay HUD built with safe DOM text rendering and a restrained live announcement.
- Semantic buttons, a labelled speed selector, scoped keyboard shortcuts and reduced-motion CSS.
- No external libraries, CDN requests, server API or account dependency.

## What it deliberately does not do

- It does not reproduce or paraphrase any real-world attack-drill sequence, roles, procedures, checklists or tactical instructions.
- It does not model real terrain, geography, routes, formations, operational positions, firing, timing or signals.
- It does not calculate or recommend real-world actions.
- It does not simulate authoritative gameplay, mutate a live match, connect to a server, read saves or inspect hidden enemy orders.
- It does not change Ink Skirmish runtime, root README, public Wiki, deployment configuration or any production data.

All token coordinates are normalized illustrative positions on a fictional board. All six sample events are marked `visibility: "public"`; the schema rejects anything else. The visible sample log contains no hidden opponent orders or private player information.

## Run locally

Requires Node.js 20 or newer. No package installation is required.

```sh
npm run check
npm test
python3 -m http.server 8000
```

Open `http://localhost:8000` and choose `index.html` if your server does not open it automatically. Use Previous/Next to step; Play starts the automatic replay; Replay restarts and plays from the beginning. Drag the board to pan and use the mouse wheel to zoom. Focus the replay controls panel to use ← / →, Space, Home and End.

## Prototype boundaries

This repository path is `sandbox/fictional-skirmish-walkthrough/`. It is intentionally disconnected from production loaders and services. Passing automated tests certifies only the local data/controller/helper behavior. It does not establish production compatibility, gameplay balance, browser/device accessibility, or acceptance by players. See [RULES-AND-ASSUMPTIONS.md](RULES-AND-ASSUMPTIONS.md) and [VALIDATION.md](VALIDATION.md).
