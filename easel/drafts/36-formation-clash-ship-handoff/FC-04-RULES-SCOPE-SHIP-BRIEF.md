# FC-04 — Formation Clash product and rules scope

**Source ticket:** [Ink-Drafts #4](https://github.com/OperationsResearchBit/Ink-Drafts/issues/4)  
**Owner:** Project owner for product/rules decisions; Ship Claude for technical assessment and implementation planning; Easel for source/rules documentation.  
**Dependency:** This is the prerequisite for FC-05, FC-06 and production deployment.

## Objective

Freeze the target product and a complete, reviewable rules contract before any runtime port. Convert the prototype's provisional constants and invented defaults into either sourced rules or an explicitly owner-approved new ruleset.

## Inputs required from project owner

1. Target product name and repository; clarify whether this is a standalone Formation Clash game or a feature for an existing game.
2. Deployment destination (for example, the named hosting environment and staging/production URLs) and intended browser/device support.
3. Authoritative rulebook, CRT, game reference or source links; otherwise an explicit decision that this is a new ruleset rather than a historical simulation.
4. Decisions on the provisional values listed below, plus any intended player count, match lifecycle and online/offline expectations.

## Provisional rules inventory to resolve

The current rules register lists the supplied defaults. Ship should not silently promote any of them to product facts:

- Formation hit thresholds (worn at 3, broken at 6), SP loss, status stacking and status duration.
- CRT contents and the meaning/range of its 1–14 columns; combat die/row semantics; broken-formation behavior.
- Rifled/smoothbore range and assault modifiers.
- Movement points, terrain costs, road-march bonus, artillery adjacency/disengage and skirmish-order semantics.
- Unit attack/defense/speed values, resource costs, training limits and legal unit compositions.
- Resource production cadence/rates, starting stores, capacity, overflow and offline production.
- Clash formula, randomization source, winner/draw policy, attrition formula/rounding and zero-strength behavior.
- Faction IDs, alliance membership limits, duel pairing, event durations, event scoring, ties and fallback effects.
- Scenario identities and legal forces; purchase timing multiplier semantics.
- Save schema/version, migration policy, data-retention and recovery rules.
- Tactics card types (quick/passive/hidden), each card's cost/effect/target/timing/stacking/expiry/trigger/discard behavior, Strike/Guard deck composition, shuffle/draw/discard recycling and action-resource refresh.
- Full skill list, characteristic mapping, rank progression/modifiers, contested-check roll distribution and tie policy. The current helper's rank bonuses (0/1/2), normalized rolls and tie-loss behavior are placeholders only.

## Deliverables

- A product/scope decision note identifying repository, branch, runtime, deployment destination and supported clients.
- A rules specification with a source/provenance column for every rule and constant.
- A decision log for every unresolved behavior. Mark each as sourced, owner-approved new rule, or deferred.
- A compatibility contract for state, API boundaries and migrations to be used by FC-05/06.
- A list of excluded mechanics/features for the first release.

## Write/read boundary

**Easel write scope:** easel/drafts/36-formation-clash-ship-handoff/ only, plus this coordination register when consolidating status.  
**Ship write scope:** target runtime repository only after owner confirms it and Ship records exact implementation paths in its own queue/register.  
**No implied Ink-Skirmish permission:** do not assume Ink-Skirmish is the target or edit its runtime/docs/deployment from this brief.

## Acceptance criteria

- [ ] Target game/product and owning repository are named by the project owner.
- [ ] Deployment destination and supported clients are explicit.
- [ ] Every numerical rule is sourced or explicitly owner-approved as a new rule.
- [ ] CRT contents and edge-case behavior are complete; no fabricated CRT rows.
- [ ] Status, recovery, movement, tie, draw, attrition and fallback semantics are unambiguous.
- [ ] Save/state compatibility and multiplayer authority expectations are documented.
- [ ] FC-05/06 API contract and exclusions are clear.
- [ ] Ship confirms the target and scope are compatible with existing work and deployment constraints.

## Completion report

Record the decision-source links, owner approvals, target repo/branch, unresolved items, relevant runtime paths, compatibility risks, and exact review commit. Do not close #4 while target or rules authority remains unresolved.
