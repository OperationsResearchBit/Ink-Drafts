# Rules and assumptions register

**Status: Draft — no historical or source verification performed.**

The source proposal describes formations, a combat-results table (CRT), hex movement, unit training, resource production, alliances, timed events, scenarios, local saves, and a canvas interface. It does not identify a target game, cite a rulebook, provide a CRT, or establish historical provenance. The values below therefore remain prototype defaults only.

| Area | Supplied/default value | Status | Decision needed |
|---|---:|---|---|
| Formation hits | worn at 3; broken at 6 | Provisional | Confirm intended damage steps and recovery rules. |
| Status shifts | shaken -1; disrupted -2 | Provisional | Confirm stacking and whether statuses expire. |
| Combat columns | 1–14 | Provisional | Supply actual CRT and column semantics. |
| Rifled weapon | range 3; assault bonus 0 | Provisional | Confirm range units and weapon categories. |
| Smoothbore weapon | range 1; assault bonus +1 | Provisional | Confirm assault modifier. |
| Movement | artillery disengage cost 3; road march +1 | Provisional | Define base movement points, terrain costs, and adjacency rules. |
| Unit stats | infantry 10/12/1; cavalry 14/8/3; artillery 20/6/1 | Provisional | Confirm meaning of attack/defense/speed. |
| Unit costs | infantry 80/20/5; cavalry 120/30/10; artillery 60/60/20 | Provisional | Confirm resource economy and training limits. |
| Base production | food 1.0, wood 1.2, iron 0.6, gold 0.3 per second per level | Provisional | Confirm tick cadence, level scaling, and offline production. |
| Initial resources/capacities | 500/500/200/50 and 2000/2000/1000/500 | Provisional | Confirm starting economy and storage rules. |
| Clash formula | random multiplier 0.75–1.25; winner/loser attrition multipliers 0.3/0.6 | Provisional | Replace with sourced combat resolution or approved design. |
| Alliances | alpha/beta pairing | Provisional | Confirm faction identities, membership limits, and pairing rules. |
| Events | faction war 48 hours; alliance duel 24 hours | Provisional | Confirm event lifecycle, tie policy, and reward rules. |
| Scenarios | historical, compact, sandbox, tournament | Provisional | Define scenario behavior and legal force composition. |
| Purchase timing | 1.25 through turn 1; 1.0 through turn 3; 0.8 later | Provisional | Confirm whether this is intended as a price multiplier. |
| Save format | version 1; key `game-save` | Provisional | Confirm compatibility and whether browser storage is appropriate. |
| Factions | `alpha` and `beta` | Provisional | Replace with approved faction IDs when known. |

## Engineering decisions made for this sandbox

These are defensive API decisions, not claims about the underlying game rules:

- Invalid numeric inputs and unknown identifiers are rejected instead of silently coerced.
- Spending and unit training are atomic with respect to the provided in-memory base/army state.
- Equal clash scores produce a draw with no attrition; zero-strength forces cannot win by default.
- An empty event deck returns and applies the documented fallback event.
- Faction-war ties return `winner: null`.
- Save/load is local browser storage only and tolerates an unavailable storage API.
- UI helpers are presentation-only and have no combat authority.

## Before any integration

1. Identify the actual target game/repository and its owner.
2. Supply authoritative rulebook/wiki/source links or approve a clearly labeled new ruleset.
3. Resolve the open values above and define missing rules such as CRT content, recovery, status duration, terrain costs, and tie behavior.
4. Have the owning runtime developer assess architecture and implement any desired integration independently.
