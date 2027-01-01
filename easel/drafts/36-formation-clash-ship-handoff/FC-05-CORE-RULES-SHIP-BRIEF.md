# FC-05 — Formation Clash core rules and authoritative state

**Source ticket:** [Ink-Drafts #5](https://github.com/OperationsResearchBit/Ink-Drafts/issues/5)  
**Depends on:** FC-04 target and rules contract.  
**Implementation owner:** Ship Claude after the product owner confirms the target and Ship records its exact runtime scope.

## Objective

Implement the approved rules as a deterministic, testable domain layer with a clearly defined authoritative state owner. Reuse prototype ideas only where they fit the target architecture; do not copy prototype defaults as approved balance.

## Required implementation approach

1. Keep pure rule calculations separate from I/O, UI, persistence and network transport.
2. Define a validated canonical state model for formations, forces, resources, alliances, events, scenario, turn/tick and save version.
3. Validate at API boundaries and before applying state transitions. Reject non-finite, negative, fractional-where-disallowed, unknown and structurally invalid input.
4. Make multi-resource spending, training, combat resolution, attrition, event scoring and save migration atomic: failure leaves authoritative state unchanged.
5. Use server authority for multiplayer combat, resources, training, event outcomes, alliance membership and progression. Clients send commands, not trusted resulting state.
6. Make random results deterministic/replayable from a server-issued seed or recorded roll. Never trust client-supplied winner/attrition values.
7. Preserve backwards compatibility only through explicit, tested migration steps. Reject unknown future save versions safely.

## Prototype hardening already completed

The disconnected sandbox now includes and tests these defensive improvements on [commit `28047d9`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/28047d906a7930bf50b02c5ccedffa5c0073648d), validated by [Formation Clash Sandbox CI run #11](https://github.com/OperationsResearchBit/Ink-Drafts/actions/runs/53060580344):

- `save.js` validates nested version-1 faction, base, resource/capacity, owner and army/unit fields; rejects malformed structures and unknown unit/resource values; checks owner/faction consistency; and explicitly defaults optional alliance/event containers during the documented version-0 migration.
- Alliance identifiers/names and player membership identifiers reject surrounding whitespace; cumulative alliance score overflow is rejected without changing the score.
- Event cards are validated before removal from the deck; synchronous event effects run against a draft state so a thrown effect does not consume the card or partially mutate the game state.
- Faction-war total overflow is rejected.
- Clash participants require valid distinct owner IDs and cannot share the same mutable unit-state object.
- Regression tests cover these cases. The exact code-bearing commit passed syntax checks and 14/14 tests on Node.js 22.24.0.

These are sandbox-level safeguards, not production security guarantees.

## Remaining production architecture and integrity risks

Ship must still design and implement these against the confirmed target rather than copying the sandbox APIs unchanged:

- The game has no server-authoritative state, authentication/authorization, account ownership, anti-cheat boundary, command idempotency, concurrency control or durable transaction layer.
- Resource spending/training/clash are in-memory operations. The prototype's injected `spendFn` and shallow draft contract are not a substitute for database transactions, locks or safe server command handling.
- Save/load uses browser localStorage, has no authenticated account binding, tamper protection, size/retention policy, backup/restore or production recovery path. The new schema validation prevents malformed structures from entering the demo but does not make local storage trusted.
- Deterministic `seededRoll()` is a local helper. Production random rolls must be generated/recorded by the authoritative game service and replayable from a trusted seed/result log.
- Alliance faction IDs remain provisional `alpha`/`beta`; there is no production roster, authorization policy, membership limit or team/faction ownership contract.
- Event cards still use local executable callbacks. Network and persistence schemas must carry validated event identifiers/data only; the authoritative server must map them to trusted handlers.
- The demo's units, resources, factions and rules values remain provisional and the CRT is illustrative/incomplete until FC-04 resolves the rules source.
- The prototype has no persistence concurrency, migration rollback, operational telemetry, rate limits, abuse handling or security threat model.

Extend this list after source review of the selected target. A sandbox CI pass is not evidence that any of these production requirements are met.

## Additional card, deck and skill APIs — prototype increment

The sandbox now also includes the proposed tactics/skills module family:

- `src/core/tactics-cards.js`: `CARD_TYPES`, `createCard`, `canPlay`, `playCard`. Action affordability and deduction use `state.resources.action`. Card effects operate on a draft state, and the original state/card zone are preserved when an effect throws, returns a promise, or creates invalid data.
- `src/core/more-cards.js`: the expanded quick/passive/hidden card catalogue.
- `src/core/tactics-deck.js` and `src/core/decks.js`: draw/hand/field/discard zones, injected-RNG Fisher–Yates shuffle, independent physical copies, explicit unknown-ID rejection, and Strike/Guard deck templates.
- `src/core/skills.js` and `src/core/more-skills.js`: skill factory, characteristic/rank catalogue and an injected-roll contested check helper.
- `src/core/example-cards.js`: small starter cards used by the deck templates.

**Verified prototype evidence:** full tactics catalogue regression on commit [`75fe885`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/75fe8852797ddd03c74fe0de60c0cdb43a6e52ac), CI [run #36](https://github.com/OperationsResearchBit/Ink-Drafts/actions/runs/53061629079), Node.js 24.24.0. The node-version assertion passed, all 25 syntax checks passed and 23/23 tests passed, including every card effect. See the sandbox [validation report](../../../sandbox/formation-clash-rules/VALIDATION.md).

### Important unresolved resolver work

The new modules are helper APIs, not a complete functioning tactical-card/skill system:

- One-shot flags such as `nextAttackBonus`, `ignoreDefenseBonus`, `movementBonus`, `drawBonus` and `preventBreakOnce` are not consumed by an authoritative action/turn resolver.
- Passive bonuses are applied as state counters; there is no recalculation/reversal when a passive card leaves the field.
- Hidden cards currently set placeholder values; no attacked/zone-entry/break-prevention trigger window or discard lifecycle is implemented.
- Timed effects such as Overwatch do not expire automatically.
- Focus Fire requires `selectedTargetId`, but target authorization, visibility and invalidation are not implemented.
- Draw bonuses, action-income bonuses, resource refresh, discard recycling and skill checks are not wired into the match lifecycle.
- Rank modifiers (0/1/2), card costs/bonuses, deck composition and tie-loss behavior are provisional placeholders.

Ship must implement these only after FC-04 approves the rules contract. Do not treat a green helper-module test suite as proof of complete card play, combat resolution or balance.

## Deliverables

- Target-native domain modules with typed/documented input and output contracts.
- Schema validators for all persisted and network-facing objects.
- Atomic transition functions and explicit error/result types.
- Deterministic combat-resolution interface with server-owned randomness.
- Versioned persistence migration and malformed-save recovery.
- Unit, property/boundary, integration and concurrency tests appropriate to the target.
- A short architecture note showing state ownership, command flow, transaction boundaries and how replay/debugging is performed.

## Acceptance criteria

- [ ] FC-04 approved rules are implemented without unapproved numeric constants.
- [ ] Every public/domain boundary rejects invalid structure and invalid numeric values.
- [ ] Failed spend/train/clash/event/save/migration leaves all authoritative state unchanged.
- [ ] Distinct owner/faction and valid participant constraints are enforced.
- [ ] Resource and scoring overflow is rejected or safely capped by an approved rule.
- [ ] Server-authoritative multiplayer behavior is demonstrated where multiplayer is in scope.
- [ ] Deterministic replay reproduces the same result from the same approved state and seed.
- [ ] All supported save versions migrate through tested steps; malformed/future versions fail closed without data loss.
- [ ] Tests cover zero strength, exact ties, threshold boundaries, max values, simultaneous requests and malformed payloads.
- [ ] Target test suite and required CI pass on the exact candidate SHA.

## Additional acceptance criteria when cards/skills are in release scope

- [ ] Card affordability and spending use the authoritative action-resource contract; failed or duplicate plays cannot overspend.
- [ ] Quick, passive and hidden cards have owner-approved legal play windows, visibility, response/trigger timing, duration and discard/recycle behavior.
- [ ] Quick/one-shot effects are consumed exactly once at the correct resolution event; retries/replays do not double-apply them.
- [ ] Passive effects are derived from active cards and are removed/recalculated correctly when a card leaves play, expires or is replaced.
- [ ] Hidden effects trigger only on authoritative events and reveal no hidden information before the approved trigger/reveal moment.
- [ ] Targeted effects validate ownership, legality, visibility and target lifecycle on the authoritative side.
- [ ] Turn refresh, action income, draw bonuses, hand limits, discard recycling and effect expiry are defined and tested.
- [ ] Skill characteristics/ranks/progression are fully specified; contested-check roll distribution, modifiers, tie behavior and success/failure semantics are approved.
- [ ] Random outcomes are server-generated or deterministically replayable from trusted match state; client rolls are not authoritative.
- [ ] Automated tests cover each card, zone transition, effect timing/expiry, target invalidation, hidden trigger, failed/repeated command and skill-check boundary.
- [ ] If cards/skills are deferred from release, the feature is explicitly disabled/excluded rather than exposed as partially functional.

## Explicit non-goals

No balance tuning by silent guess, no client-authoritative rewards or combat, no new monetization/progression, no schema migration without backup/rollback, and no port to Ink-Skirmish unless it is named as the target and separately scoped.

## Completion report

Report exact target repo/paths, state/API contract, changed files, commit SHA, migration behavior, test commands/results, CI run, known limitations and rollback notes. Keep #5 open until core and integration acceptance evidence is present.
