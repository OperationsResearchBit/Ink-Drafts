# Post-1.0 gameplay mission priorities — tempo, mobility and counterplay

**Status:** Proposed priority sequence for owner / Ship coordination. This is a mission queue, not gameplay approval or runtime authorization.  
**Parent design:** [Tempo, Mobility & Counterplay](TEMPO-MOBILITY-COUNTERPLAY-DESIGN.md).  
**Prepared:** 2026-12-31.  
**Delivery boundary:** Easel owns design and coordination documents. Ship Claude owns runtime observation, implementation and tests unless the project owner explicitly assigns an exact runtime task. The current 1.0 release gate takes precedence over every post-1.0 mission below.

## Priority order at a glance

| Rank | Mission | Priority | Owner | Current status / gate |
|---:|---|---|---|---|
| 0 | Close the 1.0 release gate | P0 / release-critical | Ship Claude + release owner | Server Tests, Pages and itch.io passed on c56d0b5; latest documentation snapshot cefd89b is awaiting Server Tests / Pages confirmation (itch.io passed). Physical phone, two-client 5v5 and live smoke remain open |
| 1 | Prove the current unit-behavior baseline | P1 / foundation | Ship Claude | Source review complete; controlled same-route runtime trace remains Ship-owned and pending under [issue #5](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/5) |
| 2 | Settle command recipients and order identity | P1 / foundation | Ship Claude; Easel design support | Existing team-wide fan-out design is available; authoritative runtime contract and owner decisions remain open |
| 3 | Prototype nimble movement without global haste | P2 / core mechanic | Ship Claude; Easel design support | Disconnected sandbox + interactive lab committed; deterministic toy-model tests pass; [issue #9](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/9) tracks the post-1.0 runtime slice, held by the release gate and Mission 2 identity dependency |
| 4 | Build readable, skill-based counterplay | P2 / core mechanic | Ship Claude; Easel design support | Single-line vs layered-cover trade-off tested in toy model; [issue #10](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/10) tracks the post-1.0 feedback slice, held by the release gate |
| 5 | Tune consequences and counter rewards | P2 / balance | Ship Claude simulation; owner approves | Once-per-defender cap tested across three repeated attacks per defender; numeric XP and authoritative full-game balance not approved |
| 6 | Teach the new tactical loop | P3 / player learning | Easel design; Ship runtime | Queued until mechanics and counter outcomes are stable |
| 7 | Expand to broader tactics and terrain | P3 / later expansion | Owner prioritizes; Ship implements | Queued; each mechanic needs a separate decision and balance test |

The rank numbers are execution order. A mission can have design preparation before its turn, but runtime dependencies must not be skipped.

---

## Mission 0 — Close the 1.0 release gate

**Priority:** P0 · **Status:** Still open. Server Tests, Pages and itch.io all pass on documentation snapshot c56d0b5; the itch job passed on attempt 2 after a transient channel-processing error. Physical-phone, two-client 5v5 and live full-match evidence remain outstanding. The current Server Tests workflow does not invoke the separate quality/easel/test.js 2 KB / copy guard, so that check still needs explicit evidence.  
**Owner:** Ship Claude for assigned runtime/tests; release owner for live-device and deployment evidence.

### Why first

The current release checklist freezes combat rules. The earlier server-test blocker is superseded by 33 passing tests and successful Pages / itch workflows on 940d666; the physical-phone, two-client 5v5 and live full-match checks are still missing. New runtime combat behavior remains held until the release owner clears that boundary.

### Deliverables

- Complete server suite and separate Easel 2 KB / copy guard against one exact candidate SHA. [Issue #11](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/11) tracks adding or explicitly scheduling the guard; current workflow runs server tests only.
- Complete a drawn-order Quick Play match through Results.
- Complete a two-client 5v5 match through Results.
- Test on a physical phone; emulation is not a substitute.
- Deploy the same tested SHA and complete a live smoke match.
- Update the release checklist with evidence, not inferred completion.

### Exit condition

The project owner confirms the 1.0 gate is closed and authorizes post-1.0 combat work. Until then, new movement and counter rules remain design-only.

---

## Mission 1 — Prove the current unit-behavior baseline

**Priority:** P1 · **Status:** Easel source review complete; controlled runtime observation remains pending with Ship Claude. New player feedback on the Bridge lesson requires the drawn destination to stay anchored and any execution divergence to receive a short contextual cue beside the route.  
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

**Priority:** P1 · **Status:** Easel design exists; authoritative runtime contract and fan-out validation remain pending.  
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

**Priority:** P2 · **Status:** Disconnected three-policy prototype, interactive lab and deterministic toy-model checks committed; runtime work remains blocked by the 1.0 release freeze. The player order must remain visually anchored when execution takes a bounded cutback.  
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

**Priority:** P2 · **Status:** Counter posture trade-off explored in the toy model; [Issue #10](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/10) tracks sound-off counter-read feedback. Source-level legality and runtime validation remain blocked by the release freeze.  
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

**Priority:** P2 · **Status:** Toy model verifies a one-credit-per-defender cap across three attacks per defender; no numeric XP reward or authoritative balance conclusion is approved.  
**Owner:** Ship for simulation and test evidence; project owner for balance approval.

### Objective

Make careless decisions costly and smart counters rewarding without turning every lost exchange into permanent attrition or creating a counter-farming strategy.

### Deliverables

- Compare failure consequences: no added penalty, temporary recovery / stagger, and any alternative that stays within current wound / rank rules.
- Surface the existing defender rank-up for a successful block in a clear counter-read event; the current resolver already raises defender rank when a successful defend is recorded and the opposing team does not take the objective. Each completed order also earns 25 role-dot XP.
- Do not add extra XP or coins in the first pass. Only propose a separate once-per-defender counter reward if player tests show the existing rank / XP reward is not sufficiently visible and the owner approves it.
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

**Validation boundary:** the disconnected toy model was run with 20,000 matches per cell and passed deterministic / trade-off checks. It is not the authoritative server balance harness and does not establish live gameplay behavior. No runtime code or game rules were changed.


## Execution status refresh — 2026-12-31

### Completed in this first execution slice

- Added a deterministic, standalone model for direct dash, wide flank, standard cutback and one bounded nimble cutback.
- Added two counter postures: a focused single-line read and a layered cover that protects two of three lanes but leaves one lane mostly open.
- Compared direct-heavy, balanced-baseline and balanced-nimble policies in 2v2 and 5v5 toy scenarios (20,000 match scenarios per cell).
- Added automated checks for reproducibility, bounded percentages, one counter credit per defender per match, nimble-vs-baseline improvement and defensive posture trade-offs.
- Added an interactive lab for visual inspection of the movement and counter-line assumptions.
- Updated the Ink-Skirmish release evidence documents: the old b85c5fb server-test failure is superseded by 33 reported passing tests and successful workflows on runtime baseline 940d666; remaining physical 5v5 / live checks remain open.

### Artifacts

- [Experiment log](TEMPO-COUNTERPLAY-EXPERIMENT-LOG.md)
- [Sandbox engine](TEMPO-COUNTERPLAY-SANDBOX.js)
- [Sandbox tests](TEMPO-COUNTERPLAY-SANDBOX.test.js)
- [Interactive lab](TEMPO-COUNTERPLAY-LAB.html)
- [Parent design brief](TEMPO-MOBILITY-COUNTERPLAY-DESIGN.md)

### Next execution steps

1. Keep runtime changes held until the release owner closes or explicitly overrides the remaining Quick Play stabilization gate.
2. Ask Ship's existing issue #5 observation to establish actual route / personality behavior; the source review alone is not a runtime trace.
3. When the freeze is lifted, translate only the bounded cutback into an isolated server-side branch of the movement model, then extend the authoritative balance tests to include commander abilities and hidden-information checks.
4. Do not implement a numeric counter reward until the existing defender-rank reward is reviewed alongside the proposed once-per-match counter mastery event.


## Ship-ready design handoff artifacts

The first engineering handoff is now split into two independently testable tickets in [MOBILITY-COUNTERPLAY-SHIP-HANDOFF.md](MOBILITY-COUNTERPLAY-SHIP-HANDOFF.md):

- **MOBILITY-001:** one bounded nimble cutback, dependent on Mission 2's authoritative recipient / identity contract.
- **COUNTERPLAY-001:** sound-off counter-read feedback that makes the existing defender rank-up visible before considering any additional progression reward.

Both remain held until the 1.0 release owner clears the combat freeze. The handoff identifies candidate source / test scopes but does not grant runtime write permission.


## Release CI refresh — 2026-12-31

- Runtime / documentation baseline on Ink-Skirmish main: `c56d0b555bc5872c788d8ce85cf8c9fd8742a523`.
- Server Tests passed: [run 53018787937](https://github.com/OperationsResearchBit/Ink-Skirmish/actions/runs/53018787937).
- GitHub Pages passed: [run 53018786648](https://github.com/OperationsResearchBit/Ink-Skirmish/actions/runs/53018786648).
- itch.io deployment passed on attempt 2: [run 53018787841](https://github.com/OperationsResearchBit/Ink-Skirmish/actions/runs/53018787841). Attempt 1 failed because the itch.io channel's prior build was still processing; retry succeeded without source changes.
- The `.github/workflows/tests.yml` file was inspected. It invokes `node server/test/run.js` only; the separate `quality/easel/test.js` 2 KB / copy check is not part of that workflow. Keep the explicit guard evidence open.
- The physical-phone, two-client 5v5 and live full-match gates remain open. No combat code has been changed.

**Movement-presentation requirement:** keep the player's endpoint / objective visibly anchored and render a unit's executed cutback separately, with a brief contextual cue (e.g. “Nimble: cutting left”). This responds to the extra Bridge-lesson player feedback captured in Issue #5; it is a clarity requirement, not a claim of current runtime behavior.


## Runtime coordination issues created — 2026-12-31

- **Issue #9 — [Post-1.0: prototype one bounded nimble cutback](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/9).** Requires release clearance and Mission 2's server-authoritative order recipient / identity contract. No global haste; order endpoint stays anchored with a contextual execution cue.
- **Issue #10 — [Post-1.0: surface successful counter-read outcomes](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/10).** Surfaces authoritative block / crossing-line outcomes and the existing defender progression. No additional XP or coins in the first pass.

Both issues are open design / implementation proposals, not approved runtime assignments. Ship retains implementation ownership; the 1.0 combat freeze remains in force.


## Counter-credit test correction — 2026-12-31

The initial toy-model reward cap was too easy to satisfy because each defender faced only one simulated attack. The sandbox and test now simulate three engagements per defender per match, count raw stop events, and cap the diagnostic mastery credit on the first successful stop for each defender. The revised test confirms repeated stops can exceed credited rewards while credits never exceed the defender count. See [updated experiment log](TEMPO-COUNTERPLAY-EXPERIMENT-LOG.md) and [sandbox test](TEMPO-COUNTERPLAY-SANDBOX.test.js).


## Repeated-counter cap validation — 2026-12-31

The first sandbox version let each defender face one attempt, so its one-credit cap was structurally trivial. Round 0.1b corrects that: three independent attacker engagements per defender per match, with every successful stop counted but only the first one credited. The exact committed Node source passed:

- `node --check TEMPO-COUNTERPLAY-SANDBOX.js`
- `node TEMPO-COUNTERPLAY-SANDBOX.test.js`
- `node TEMPO-COUNTERPLAY-SANDBOX.js 20000 20261231`

The corrected test verifies that repeated stop events exceed reward credits and that the reward remains capped at team size. Updated estimates are recorded in the experiment log. These remain toy-model assumptions, not authoritative combat balance evidence.


## Mission 0 CI subtask — Easel guard tracking

[Issue #11](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/11) tracks the missing same-SHA run of `quality/easel/test.js`. This script checks the 2 KB cap, unit copy keys and campaign reel data. The existing Server Tests workflow does not call it. Ship owns any `.github/workflows/` edit or test integration; the issue is a release-gate coordination item, not authorization for Easel to change CI.


## Visual lab refinement — order intent versus execution — 2026-12-31

Updated the [interactive lab](TEMPO-COUNTERPLAY-LAB.html) so the player's drawn order remains a dashed charcoal route to the Bridge while the unit's executed approach is shown separately in red. The Bridge endpoint stays fixed for Dash, Flank, Standard Cutback and Nimble Cutback. A short behavior cue explains the selected movement; the legend distinguishes order, execution and counter-line. The lab now explicitly states that it does not calculate progression rewards; repeated counter-credit behavior is tested in the Node sandbox instead.

- [Static lab contract test](TEMPO-COUNTERPLAY-LAB.test.js) checks the order/execution distinction, accessible cue, fixed objective endpoint and reward disclaimer.
- The fetched HTML source passed all 12 corresponding static contract checks. No browser rendering or physical-device visual test was run.
