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


## Tactics cards, decks and skills (prototype extension)

The card/skill modules are plain-data helpers added as a disconnected rules experiment:

- `src/core/tactics-cards.js`: `CARD_TYPES`, `createCard()`, `canPlay()` and `playCard()`. Action costs use `state.resources.action`; the effect runs against a draft state, so a thrown/invalid/async effect leaves the original state and card zone unchanged.
- `src/core/tactics-deck.js`: `TacticsDeck` with injected-RNG shuffle, draw, play and discard operations.
- `src/core/example-cards.js` and `src/core/more-cards.js`: sample cards and the expanded quick/passive/hidden list.
- `src/core/decks.js`: `buildDeck()`, `buildStrikeDeck()` and `buildGuardDeck()`. Unknown card IDs and invalid copy counts are rejected rather than silently omitted.
- `src/core/skills.js`: `createSkill()`, `SKILL_RANKS` and an injected-roll `resolveSkillCheck()` helper.
- `src/core/more-skills.js`: expanded skill catalogue.

Example:

```js
import { buildStrikeDeck } from "./src/core/decks.js";
import { MORE_SKILLS } from "./src/core/more-skills.js";
import { resolveSkillCheck } from "./src/core/skills.js";

const deck = buildStrikeDeck();
deck.shuffle();
deck.draw(5);

const state = { resources: { action: 3 }, health: 10, maxHealth: 10 };
deck.play(0, state);

const acting = MORE_SKILLS.find(skill => skill.id === "marksmanship");
const opposing = MORE_SKILLS.find(skill => skill.id === "scouting");
const result = resolveSkillCheck(acting, opposing, Math.random(), Math.random());
```

**Important unresolved game behavior:** the cards currently write flags/counters into state. This sandbox does not yet have a combat/turn/zone resolver that consumes one-shot flags, expires timed effects, removes passive bonuses when cards leave play, or executes hidden-card triggers. For example, `Overwatch` sets an until-next-turn marker but no turn scheduler clears it; `Ambush Fire` sets zone-trap damage but no zone-entry resolver fires it. `Focus Fire` requires `state.selectedTargetId`. Do not describe these cards as fully playable tactical rules until those hooks are implemented and tested.

**All card costs, bonuses, skill-rank modifiers, characteristics, starter deck lists and tie behavior are provisional placeholders.** The contested skill helper adds rank and normalized-roll values and treats a tie as a failed acting check; this is an engineering example only, not a sourced tabletop rule. See [RULES-AND-ASSUMPTIONS.md](./RULES-AND-ASSUMPTIONS.md).
