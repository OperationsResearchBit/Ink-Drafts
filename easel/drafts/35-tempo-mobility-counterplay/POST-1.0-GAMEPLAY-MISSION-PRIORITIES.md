# Post-1.0 gameplay mission priorities — tempo, mobility and counterplay

**Status:** Proposed priority sequence for owner / Ship coordination. This is a mission queue, not gameplay approval or runtime authorization.  
**Parent design:** [Tempo, Mobility & Counterplay](TEMPO-MOBILITY-COUNTERPLAY-DESIGN.md).  
**Prepared:** 2026-12-31.  
**Delivery boundary:** Easel owns design and coordination documents. Ship Claude owns runtime observation, implementation and tests unless the project owner explicitly assigns an exact runtime task. The current 1.0 release gate takes precedence over every post-1.0 mission below.

## Priority order at a glance

| Rank | Mission | Priority | Owner | Gate |
|---:|---|---|---|---|
| 0 | Close the 1.0 release gate | P0 / release-critical | Ship Claude + release owner | Complete before new combat mechanics |
| 1 | Prove the current unit-behavior baseline | P1 / foundation | Ship Claude | Controlled trace and source-backed behavior report |
| 2 | Settle command recipients and order identity | P1 / foundation | Ship Claude; Easel design support | Owner-approved data contract and fan-out test plan |
| 3 | Prototype nimble movement without global haste | P2 / core mechanic | Ship Claude; Easel design support | Isolated movement model, simulation, owner approval |
| 4 | Build readable, skill-based counterplay | P2 / core mechanic | Ship Claude; Easel design support | Counter rules and information boundaries approved |
| 5 | Tune consequences and counter rewards | P2 / balance | Ship Claude simulation; owner approves | Anti-farming and fairness results |
| 6 | Teach the new tactical loop | P3 / player learning | Easel design; Ship runtime | Mechanics stable and measured |
| 7 | Expand to broader tactics and terrain | P3 / later expansion | Owner prioritizes; Ship implements | Earlier missions accepted |

The rank numbers are execution order. A mission can have design preparation before its turn, but runtime dependencies must not be skipped.

---

## Mission 0 — Close the 1.0 release gate

**Priority:** P0 · **Status:** Existing release work; not part of this new feature.  
**Owner:** Ship Claude for assigned runtime/tests; release owner for live-device and deployment evidence.

### Why first

The current release checklist freezes combat rules and still records end-to-end, server-test, physical-device, 5v5 and deployment gaps. Introducing new combat behavior before the release candidate is stable would make it harder to tell whether a failure came from the release baseline or the new mechanics.

### Deliverables

- Complete server suite and client-module guard against one exact candidate SHA.
- Complete a drawn-order Quick Play match through Results.
- Complete a two-client 5v5 match through Results.
- Test on a physical phone; emulation is not a substitute.
- Deploy the same tested SHA and complete a live smoke match.
- Update the release checklist with evidence, not inferred completion.

### Exit condition

The project owner confirms the 1.0 gate is closed and authorizes post-1.0 combat work. Until then, new movement and counter rules remain design-only.

---

## Mission 1 — Prove the current unit-behavior baseline

**Priority:** P1 · **Status:** Existing Ship-owned issue / observation.  
**Owner:** Ship Claude. **Related:** [Issue #5 — cautious vs. bold Bridge lesson](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/5), [Behavior Observation Brief](../32-cautious-bold-tutorial/BEHAVIOR-OBSERVATION-BRIEF.md), [Personality School source-readiness review](../32-cautious-bold-tutorial/PERSONALITY-SCHOOL-SOURCE-READINESS.md).

### Objective

Establish exactly what the current game means by unit / dot behavior before adding movement autonomy. Distinguish route styles, role-level strategy progression, bot planning preferences and actual combat execution.

### Deliverables

- A controlled same-route Bridge trace with order, role traits, style, rank, wound, terrain affinity, link, ability, random seed and resulting resolution recorded.
- A clear statement of which properties change the submitted route, arrival order, visibility, blocking or progression—and which do not.
- Confounds and repeatability reported separately from observed results.

### Exit condition

A source-grounded behavior report identifies the current behavior that the movement design can safely extend. No tutorial should depict automatic cover, pauses, target selection or path divergence unless observed and implemented.

---

## Mission 2 — Settle command recipients and order identity

**Priority:** P1 · **Status:** Existing Easel design; runtime work not assigned here.  
**Owner:** Ship Claude for technical audit / implementation; Easel for design clarification. **Related:** [Squad command specification](../21-squad-command-control/SQUAD-WIDE-STROKES-AND-INDIVIDUAL-CONTROL-SPEC.md) and its Phase 1 reconciliation.

### Objective

Establish who receives an order and how an order is tracked before giving individual units more movement choices.

### Deliverables

- Reconcile the intended team-wide Attack / Defence fan-out with the current one-order-per-seat/role runtime.
- Define the authoritative seat-role recipient key for the first phase; do not invent durable squad IDs before the lifecycle requires them.
- Specify how human and bot seats participate, and how Ready / locked seats are handled.
- Define whether same-fan-out routes may pair/link, and prevent accidental link bonuses from copied strokes.
- Specify serialization, replay, reconnect and server validation for every generated order.
- Keep individual selection, independent routes, formations and Hunt / Intercept as separate later gates.

### Exit condition

The owner approves a minimal authoritative order / recipient contract and Ship has a test plan covering all recipient combinations. The command model is not considered implemented because a design document exists.

---

## Mission 3 — Prototype nimble movement without global haste

**Priority:** P2 · **Status:** New proposed mission; no runtime task assigned.  
**Owner:** Easel design; Ship technical proposal and implementation after authorization.

### Objective

Make units feel more responsive through maneuver control, not a blanket arrival-speed bonus.

### First experiment

- Hold destination, objective and baseline route constant.
- Compare a baseline unit with a nimble profile.
- Allow at most one visible, pre-authorized cutback / redirection.
- Measure turn cost, route distance, arrival order, recovery and ability to avoid a prepared line.
- Show the maneuver budget in the planning preview.
- Preserve order lock and automated march; no new live steering input.

### Explicit exclusions

No global haste, free strength bonus, invulnerability, repeated free feints, live steering after Ready or new paid unit class in the first experiment.

### Exit condition

A deterministic, isolated prototype shows a meaningful maneuver advantage with a measurable trade-off; simulations show it does not become a universal win-rate multiplier; the owner approves the specific rule before runtime implementation.

---

## Mission 4 — Build readable, skill-based counterplay

**Priority:** P2 · **Status:** New proposed mission; depends on Missions 1–3 and current information rules.  
**Owner:** Easel design; Ship validates legality and owns runtime.

### Objective

Make defensive reads matter without giving either side hidden-information advantages.

### First experiment

- Start from the current Keep Guard crossing-line mechanic and current objective / side defense rules.
- Define one clear, noisy commitment clue that an opponent is legally allowed to receive.
- Let the defender commit to one counter-line or exit lane before the attacker resolves.
- Ensure the attack can beat the counter by changing its pre-authorized route or using a bounded cutback.
- Provide a visible “read / intercepted / slipped the line” result tied to the correct objective and route segment.

### Explicit exclusions

No exact hidden enemy route, hidden squad identity, free target lock, post-lock tap or automatic counter that always beats one order style. The older dropped EAS-005 Intercept scope is not revived without a new owner decision.

### Exit condition

Both sides have a meaningful choice; counter success depends on a correct read and a committed lane, and the information sent to the client passes a hidden-information audit.

---

## Mission 5 — Tune consequences and counter rewards

**Priority:** P2 · **Status:** New proposed balance mission; depends on Missions 3 and 4.  
**Owner:** Ship for simulation and test evidence; project owner for balance approval.

### Objective

Make careless decisions costly and smart counters rewarding without turning every lost exchange into permanent attrition or creating a counter-farming strategy.

### Deliverables

- Compare failure consequences: no added penalty, temporary recovery / stagger, and any alternative that stays within current wound / rank rules.
- Compare counter reward options: feedback-only, one capped XP acknowledgement per match, and temporary next-match maneuver credit.
- Start with feedback-only; add a numeric reward only if simulation shows a real mastery gap.
- Prevent duplicate rewards across multiple defenders, copied orders, bot loops or repeated attempts against the same attacker.
- Track win rate, objective conversion, intercept rate, attack success, arrival order, wounds, rank loss, recovery turns and counter-reward rate.
- Simulate 2v2 and 5v5, both team directions, terrain layouts, solo / linked routes and all existing commander abilities. Extend the current balance harness because its own notes say those abilities are not simulated.

### Exit condition

The owner accepts the fairness / attrition results, the 52% trained-versus-new release ceiling is respected unless explicitly revised, and no new currency is needed.

---

## Mission 6 — Teach the tactical loop

**Priority:** P3 · **Status:** Future design mission.  
**Owner:** Easel for lesson / UI design; Ship for runtime tutorial integration.

### Objective

Teach players to recognize commitment, read a clue, set a counter and understand why the result occurred.

### Deliverables

- One guided lesson that shows the same destination under baseline and nimble execution.
- One side-by-side prepared-line counter scenario.
- Sound-off explanation and small-screen order / result examples.
- Short result labels with no claim that the unit made an autonomous decision unless it did.
- Player comprehension check: players can identify the mistake, the counter-read and the trade-off.

### Exit condition

At least 4 of 5 first-time players complete the lesson unaided and explain why the attack was stopped or escaped. Do not build tutorial art before Missions 3–5 establish real behavior.

---

## Mission 7 — Expand to broader tactics and terrain

**Priority:** P3 · **Status:** Later expansion; not part of the first mobility/counterplay slice.  
**Owner:** Project owner decides scope; Ship implements any approved runtime work.

Candidate follow-ons, each requiring a separate ticket and balance evidence:

- Formation spacing and paired movement.
- Wider flank / multiple approach lanes.
- Hunt / Intercept against visible, legally targetable squads.
- Terrain interactions that create both advantages and counterplay.
- More distinct unit behavior profiles and leadership / follower coordination.

Do not bundle all of these into the initial maneuver experiment. Each new command or terrain rule increases the test matrix and should earn its place independently.

---

## Cross-mission guardrails

1. **One rules change at a time.** Keep maneuverability, counter-line rules, failure cost and reward experiments separable so cause and effect remain measurable.
2. **No global haste by default.** The owner recently removed arrival-speed effects; any future speed effect needs an explicit new decision and direct balance proof.
3. **Preserve hidden-information boundaries.** Clients receive only legal noisy cues; server validation remains authoritative.
4. **Do not stack permanent punishment.** Existing stopped-attacker and lost-objective wounds already create next-match consequences.
5. **Reward skill, not repetition.** Counter mastery cannot be farmed from bots, duplicate strokes or passive defense.
6. **Keep runtime ownership clear.** This priority list creates no runtime permission. Ship owns runtime work unless the owner assigns exact task IDs and paths in the Easel register.
7. **Keep the release gate first.** All new combat mechanics stay post-1.0 until the owner clears the release boundary.

## Source / evidence basis

- Ink-Skirmish source snapshot: `main` at `940d66625bb62f054a25695d942f8d58bdaa7142`.
- Release boundary: `quality/RELEASE.md` and `quality/RELEASE-GAPS.md`.
- Combat rules: `server/lib/orders.js`, `rules.js`, `resolve.js`, `war.js`, `near.js`, `link.js`, `config.js`.
- Strategy / balance: `server/lib/strategy/data.js`, `effects.js`, `server/test/balance.js`.
- Existing task context: Ship queue EAS-005 / EAS-017 / EAS-018, squad-command specification and GitHub issue #5.

**Validation boundary:** priority sequence and dependencies are design recommendations. No runtime code was changed, no new simulation was run, and no gameplay behavior is claimed as implemented.
