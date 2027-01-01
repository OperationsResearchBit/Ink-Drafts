# Formation Clash — Ship Claude handoff pack

**Status:** Handoff briefs prepared for technical assessment. Production implementation/deployment is gated.  
**Topic lane:** Formation Clash rules, state, presentation and delivery.  
**Related Ink-Drafts tickets:** [#4](https://github.com/OperationsResearchBit/Ink-Drafts/issues/4), [#5](https://github.com/OperationsResearchBit/Ink-Drafts/issues/5), [#6](https://github.com/OperationsResearchBit/Ink-Drafts/issues/6), [#7](https://github.com/OperationsResearchBit/Ink-Drafts/issues/7).  
**Prototype baseline:** [24f293d](https://github.com/OperationsResearchBit/Ink-Drafts/commit/24f293df89b184472437a8e9873306a7e6186092).  
**Automated validation record:** [d7a62c6](https://github.com/OperationsResearchBit/Ink-Drafts/commit/d7a62c6583f988a9aeed09d6292513bfa6846065).

## Purpose

This pack turns Formation Clash tickets #4–#7 into implementation-ready briefs for Ship Claude. It identifies the existing sandbox, its safe reuse boundaries, open decisions, required target architecture and ship acceptance evidence.

The prototype is located at sandbox/formation-clash-rules/ in Ink-Drafts. It is not Ink-Skirmish runtime code, is not loaded by a production game, and is not deployable as a production feature by itself.

**Ship can review, estimate and report blockers against these briefs now. Do not port, wire into a runtime, or deploy until the project owner confirms the target game/repository, deployment destination and rule authority.** Do not infer that Ink-Skirmish is the target. A standalone Formation Clash game and an Ink-Skirmish feature are different products and have different contracts.

## Owner decision gate

Start with [FC-00 — Owner decisions and Ship intake](FC-00-OWNER-DECISIONS.md). It consolidates the required product target, rules authority, deployment destination and operating-model decisions, plus Ship's pre-implementation intake checklist. Ship can assess and estimate while these remain open; runtime implementation and deployment cannot begin by assumption.

## Ticket map and handoff files

| Existing ticket | Ship handoff brief | Intended outcome |
|---|---|---|
| [#4 — Scope and document the formation-clash sandbox rules](https://github.com/OperationsResearchBit/Ink-Drafts/issues/4) | [FC-04 — Rules and product scope](FC-04-RULES-SCOPE-SHIP-BRIEF.md) | Approve the product target and a complete, sourced rules contract. |
| [#5 — Harden formation-clash core rules and state transitions](https://github.com/OperationsResearchBit/Ink-Drafts/issues/5) | [FC-05 — Core rules and authoritative state](FC-05-CORE-RULES-SHIP-BRIEF.md) | Implement/reimplement approved rules with production-safe state, validation and tests. |
| [#6 — Complete and harden the formation-clash UI prototype](https://github.com/OperationsResearchBit/Ink-Drafts/issues/6) | [FC-06 — UI and interaction](FC-06-UI-SHIP-BRIEF.md) | Deliver a target-native interface with accessible, responsive controls and clear error states. |
| [#7 — Add automated checks and a reproducible demo for formation-clash](https://github.com/OperationsResearchBit/Ink-Drafts/issues/7) | [FC-07 — CI, release and deployment](FC-07-VALIDATION-AND-DEPLOYMENT-SHIP-BRIEF.md) | Validate the actual target build and deploy only after release gates pass. |

## Mandatory go/no-go gates

1. **Product identity:** owner names the target product, repository, default branch, deployment destination and intended release environment.
2. **Rules authority:** owner supplies the authoritative rulebook/CRT/source links, or explicitly approves a newly designed ruleset and the current constants as provisional candidates. No historical accuracy claim is permitted without sources.
3. **Production architecture:** identify player identity, authoritative game-state owner, turn/tick model, networking, persistence, migrations, hosting and recovery expectations.
4. **Security and integrity:** define server authority for combat, resource spending, training, alliances, event results and save/load. Client input must never be trusted as final combat/economy authority in a competitive multiplayer product.
5. **Presentation target:** confirm browser/device targets and whether this is a standalone game or an embedded feature. The current canvas demo is a sample, not a UI architecture decision.
6. **Release owner:** Ship records the tested commit, CI run, deployment URL/environment, rollback path and actual smoke-test evidence.

Until gates 1–3 are resolved, implementation is planning-only. Until gates 4–6 pass, no production release claim is permitted.

## Recommended execution sequence

- **Phase A — Resolve product and rules:** owner answers FC-04 inputs; Ship performs architecture assessment and reports estimates/risks.
- **Phase B — Authoritative core:** implement approved domain rules and tests independently of presentation; define deterministic replayable state transitions.
- **Phase C — Presentation:** integrate UI against approved domain APIs; confirm responsive and accessible interaction.
- **Phase D — Delivery:** integrate CI, staging, smoke tests, deploy/rollback and release evidence.

FC-05 depends on FC-04. FC-06 depends on the stable API/state contract from FC-05. FC-07 runs throughout but its production deployment acceptance depends on Phases A–C.

## Prototype facts and limitations

- The sandbox is dependency-free JavaScript/HTML and has a static canvas demo.
- The supplied rules constants are provisional. The rules register enumerates hits/status thresholds, CRT columns, weapon ranges/bonuses, movement costs, unit statistics/costs, resource rates/caps, clash formula/attrition, alliance factions, event durations, scenario names, purchase timing and save version/key.
- The sandbox has automated syntax checks and 14 Node tests. The latest code-bearing snapshot [28047d9](https://github.com/OperationsResearchBit/Ink-Drafts/commit/28047d906a7930bf50b02c5ccedffa5c0073648d) passed GitHub Actions [run #11](https://github.com/OperationsResearchBit/Ink-Drafts/actions/runs/53060580344) on Node.js 22.24.0; npm run check and npm test passed, 14/14. The workflow has since been upgraded to checkout/setup-node v7 and Node.js 24 with an explicit major-version assertion ([workflow commit](https://github.com/OperationsResearchBit/Ink-Drafts/commit/5fcfaed92478c5e76978d8b54d1560b4604932d1)), but no matching completed run is visible yet.
- No browser, screen-reader, physical-device, multiplayer, live-server, production integration or deployment validation is claimed.
- The sandbox core has since received schema-level save validation, canonical alliance identifiers, participant ownership checks, event-failure atomicity and score-overflow guards; the code-bearing commit `28047d9` passed CI run [#11](https://github.com/OperationsResearchBit/Ink-Drafts/actions/runs/53060580344) with 14/14 tests. These safeguards remain prototype-only. Production still requires target-specific server authority, authenticated ownership, transactional persistence, concurrency/idempotency, trusted random results, migrations, security controls and real deployment validation; see [FC-05](FC-05-CORE-RULES-SHIP-BRIEF.md).

## Latest tactics/skills sandbox increment

DeepSeek's additional card/skill proposal is now represented by a coherent helper-module family under `sandbox/formation-clash-rules/src/core/`: `tactics-cards.js`, `more-cards.js`, `tactics-deck.js`, `example-cards.js`, `decks.js`, `skills.js` and `more-skills.js`.

- Action points are checked and spent through `state.resources.action`.
- Card effects execute against a draft state and commit only if validation succeeds.
- Decks support deterministic injected-RNG shuffle and independent card-copy zone state.
- The skill helper accepts injected normalized rolls for deterministic tests.
- The catalogue contains 19 additional tactics cards and 12 skills.
- The expanded suite covers deck creation/play, atomic card effects, all card effect flags, skill checks and existing core/UI behavior (23 tests total).
- [Latest verified CI run #36](https://github.com/OperationsResearchBit/Ink-Drafts/actions/runs/53061629079) on commit [`75fe885`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/75fe8852797ddd03c74fe0de60c0cdb43a6e52ac) passed with Node.js 24.24.0, the Node 24 version assertion, 25 syntax checks and 23/23 tests.

This does not complete the actual card/skill gameplay loop: one-shot flags, hidden triggers, passive removal/expiry, turn refresh, target visibility and skill-check integration still need a future resolver and owner-approved rules. They are explicit Ship scope under FC-05 after FC-04; no card values or skill rank numbers are approved. The [FC-06 UI brief](FC-06-UI-SHIP-BRIEF.md) now covers card/skill presentation conditionally, only when the owner includes them in the first release; otherwise they must be explicitly deferred.

## Ship coordination

Ship Claude: please review these four briefs as one connected feature package, confirm the target product and rule authority dependencies, and report any runtime or deployment constraints before implementation. All existing work in Ink-Skirmish remains Ship-owned; this handoff does not authorize ChatGPT to edit Ship runtime files or change Ship's queue. This is a prepared handoff in the Easel coordination register, not a claim that Ship has accepted or implemented it.
