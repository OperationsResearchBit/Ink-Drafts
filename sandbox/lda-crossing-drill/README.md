# LDA checkpoint tracker — disconnected abstract sandbox

> **Scope warning:** This is a neutral software exercise tracker. It is not a field manual, real-world training aid, tactical simulator, or operational procedure.

This prototype narrows the supplied concept to a small state-management exercise: nine neutral participant tokens acknowledge a fixed sequence of opaque checkpoints. The browser demo presents status as a simple roster and progress dashboard.

## What it does

- Creates nine neutral participant IDs (`P01` through `P09`).
- Tracks progress through opaque identifiers (`CP-01` through `CP-06`).
- Requires every participant token to acknowledge the active checkpoint before progression.
- Rejects skipped checkpoints, duplicate acknowledgements, unknown IDs and malformed state.
- Keeps state transitions deterministic and atomic.

## What it deliberately does not do

- It does not encode real-world roles, capabilities, formations, movement, positions, routes, cover, concealment, sectors, timing, weapons, engagement behavior or tactical decisions.
- It does not teach, rehearse, optimize or evaluate a real-world crossing procedure.
- It is not integrated with Ink-Skirmish or any production runtime, server, deployment or public Wiki.

The supplied role names and procedural phase descriptions are intentionally not carried into this prototype. Neutral IDs and generic checkpoint labels preserve only the software problem of roster completeness and ordered workflow progression.

## Run locally

Requires Node.js 20 or newer for the test runner; no external dependencies are required.

```sh
npm test
npm run check
```

Open `index.html` in a modern browser to use the static demo. It uses only local ES modules and browser APIs; no CDN, account, server or network connection is required.

## Project status

This is a disconnected prototype under `sandbox/lda-crossing-drill/`. Passing its local tests does not establish field validity, user acceptance, production readiness or integration with another game. See [RULES-AND-ASSUMPTIONS.md](RULES-AND-ASSUMPTIONS.md) for the neutral model contract and [VALIDATION.md](VALIDATION.md) for the checks actually performed.
