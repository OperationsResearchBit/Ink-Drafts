# Formation Clash Rules Sandbox

**Status: Draft / disconnected prototype.** This is an isolated rules and UI experiment in Ink-Drafts. It is not Ink-Skirmish runtime code, is not loaded by any production game, and has not been historically source-verified.

## Run locally

Requires Node.js 18 or newer. No third-party packages are used.

```sh
npm test
npm run check
```

Open `index.html` in a modern browser for the static canvas demo. The demo is illustrative: it does not provide multiplayer, a server, campaign persistence, or a complete game loop.

## Layout

- `src/core/`: dependency-free rules, state transitions, deterministic clash resolution, and local save helpers.
- `src/ui/`: canvas drawing helpers and a small local noise implementation.
- `src/main.js`: demo orchestration only.
- `tests/`: Node built-in test-runner coverage with no external dependencies.

## Prototype boundaries

All numerical constants are **provisional design values** copied or derived from the supplied sketch. They are not historical facts or approved balance values. See [RULES-AND-ASSUMPTIONS.md](./RULES-AND-ASSUMPTIONS.md). Do not use these modules as an integration contract until a target game, rules provenance, and owner are confirmed.

This folder intentionally remains separate from `sandbox/primitive-madness-rules/`. Do not import either sandbox into Ink-Skirmish or treat a passing test as runtime validation.
