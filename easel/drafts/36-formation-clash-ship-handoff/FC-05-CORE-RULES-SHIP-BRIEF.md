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

## Static-review risks to address

The prototype passed its current 14-test sandbox suite, but the existing checks are not a production security or schema audit. Ship should explicitly assess:

- save.js currently checks only the outer version/object shape. migrate() returns the version-1 object without validating required nested faction/base/army/resources/units fields. A malformed save can pass migration and later fail in the main loop.
- resolveClash() validates army unit counts through armyPower(), but does not establish that attacker and defender have different canonical owners/factions. Duplicate/unknown owner identities can make winner/attrition semantics ambiguous.
- AllianceRegistry accepts only provisional alpha/beta faction values and stores caller-provided IDs after testing their trimmed form. The production identity/faction contract must be canonical and normalized.
- Repeated score awards can exceed safe numeric bounds even when each individual award is finite.
- trainUnit() uses a callback over a shallow draft and should be replaced or wrapped by a transaction contract that cannot partially mutate nested authoritative state or invoke untrusted spending logic.
- Current resource spending and clash results are in-memory operations. No server persistence, locking, transaction isolation or concurrent command ordering is supplied by this prototype.
- Event cards carry executable functions in memory; network/persistence payloads must use validated data identifiers and server-owned handlers, not serialized callbacks.
- Save serialization has no production size limits, anti-tamper guarantee or account ownership binding.

Ship should extend this list after reviewing the target runtime; do not assume it is exhaustive.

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

## Explicit non-goals

No balance tuning by silent guess, no client-authoritative rewards or combat, no new monetization/progression, no schema migration without backup/rollback, and no port to Ink-Skirmish unless it is named as the target and separately scoped.

## Completion report

Report exact target repo/paths, state/API contract, changed files, commit SHA, migration behavior, test commands/results, CI run, known limitations and rollback notes. Keep #5 open until core and integration acceptance evidence is present.
