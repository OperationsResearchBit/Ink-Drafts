# Issue #5 — cautious vs. bold tutorial: behavior observation brief

**Status:** Investigation support only. No tutorial design is approved, no runtime work is assigned to Easel, and no player-facing claims are ready for publication.

**Related owner request:** [Ink-Skirmish issue #5](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/5) asks for a first lesson in which cautious and bold units receive the same drawn route to the Bridge and visibly execute it differently.

**Runtime owner:** Ship Claude, as stated in issue #5. This brief does not reassign the issue or authorize changes to `docs/`, `server/`, or other runtime paths.

## Why observe before designing

The requested examples (cautious units preserving distance/cover, pausing or regrouping; bold units committing sooner and accepting exposure) are desired teaching outcomes, not verified descriptions of current runtime behavior. Do not turn those examples into tutorial copy, animation, or new rules until the current personality and route-following systems have been inspected and observed.

The key question is not whether the two units can be made to look different. It is whether the existing game already produces a meaningful, repeatable difference from personality while holding the player's order and other conditions constant.

## Investigation questions for Ship

1. **Personality source:** Where are cautious/bold traits stored, initialized, modified, and read? Are they persistent dot traits, bot decision preferences, synergy inputs, or a combination?
2. **Order interpretation:** Does the same attack stroke become the same route, objective, entry side, and style for both units? Which values are copied from the submitted order and which are selected per unit?
3. **Execution:** Does personality change movement speed, path choice, timing, target selection, willingness to cross an exposed area, defense response, or only pre-order/bot choices?
4. **Resolution:** Which personality effects survive server validation and affect authoritative battle resolution? Which are visual-only or planning-only?
5. **Confounds:** Can terrain affinity, rank/veteran state, wounds, links, commander abilities, boosts, bot skill, or random tie-breaking explain an apparent difference?
6. **Repeatability:** Is the observed difference deterministic for a fixed state and seed? If not, what range of outcomes is legitimate to teach?
7. **Player visibility:** Which actual runtime cues let a player recognize the personality effect without implying unsupported cover, pause, retreat, or regroup mechanics?

## Controlled observation protocol

Use a development/test environment and existing behavior only. Do not alter production rules to create the desired contrast.

### A. Establish the baseline

- Record the exact Ink-Skirmish commit SHA and test environment.
- Identify the two candidate units and record their actual personality/trait values from the authoritative source.
- Record rank, wound state, affinity, synergy, link status, commander ability, team, and any other state that can affect execution.
- Trace the current path from submitted attack order through validation, unit selection, movement/arrival, and resolution. Record exact source files and functions in Ship's report.

### B. Hold the order constant

- Capture one valid player-drawn route to the Bridge.
- Reuse the same route coordinates and order metadata for both candidate units in an isolated test, if the current harness supports this without changing production behavior.
- Verify that objective, entry side, stroke style, and route geometry are identical. If the system cannot assign the same order to both units, record that limitation rather than fabricating a paired scenario.
- Keep other state matched where possible. If a variable cannot be matched, name it as a confound.

### C. Observe and record

For each unit, capture:
- submitted order identity and route geometry;
- personality/trait values actually read by the runtime;
- chosen execution path, if different from the drawn path;
- start, movement, pause/decision, crossing and arrival events that actually exist;
- arrival time/order and authoritative resolution result;
- visible player-facing cues;
- random seed or repeat count, where available.

Run repeated paired trials when the behavior is stochastic. Keep raw observations separate from interpretation.

## Evidence table

| Observation | Cautious candidate | Bold candidate | Same / different / unknown |
|---|---|---|---|
| Exact submitted route and destination | Record | Record | Must be same for the tutorial premise |
| Objective, side and stroke style | Record | Record | Must be same |
| Personality values consumed | Record | Record | Source-grounded |
| Executed path | Record | Record | Do not assume deviation |
| Movement / arrival timing | Record | Record | Measure, do not infer |
| Threat response / pause / retreat | Record | Record | Record only if implemented |
| Capture / blocking outcome | Record | Record | Explain all confounds |
| Player-visible signal | Record | Record | Must exist or be designed separately |

## Decision gates

### Gate 1 — Existing behavior supports the lesson

Proceed to a tutorial concept only if source inspection and repeated observations show a clear, fair, player-visible personality difference while the submitted route and destination remain identical. The tutorial should explain the actual observed difference, not the issue's illustrative wording unless confirmed.

### Gate 2 — Difference exists but is hard to see

Prepare a disconnected visual proposal showing how to communicate the real effect. Do not add fake movement, tactical pauses, cover use, or outcome changes. Keep the visualization explicitly labelled as a proposal.

### Gate 3 — No meaningful execution difference exists

Do not build the requested side-by-side tutorial as specified. Report the gap to the project owner. Any new or changed personality mechanics require an explicit gameplay decision and separate balance/implementation scope.

### Gate 4 — Evidence is inconclusive

Keep the tutorial blocked and identify the missing source trace, test harness capability, or repeatability evidence. Do not fill gaps with assumptions.

## Tutorial acceptance checklist after Gate 1

- [ ] One player-drawn route is visibly shared by both units, with identical destination and order semantics.
- [ ] Any execution difference is caused by a verified personality input, not an uncontrolled trait, affinity, rank, ability, or random confound.
- [ ] The side-by-side comparison shows only behavior that exists in the game.
- [ ] The explanation describes a trade-off supported by observed outcomes; neither personality is framed as universally superior.
- [ ] The lesson is short, readable on mobile, and does not alter ordinary match orders or campaign rules.
- [ ] Ship records runtime tests and the project owner approves the player-facing interpretation.

## Ownership and boundaries

- **Ship Claude:** source inspection, controlled runtime observation, implementation decision, runtime tests and any later runtime implementation for issue #5.
- **ChatGPT / Easel:** this observation brief, later review of evidence, and disconnected tutorial/visual proposals after the behavior is established.
- **Project owner:** approval of any new personality semantics, gameplay changes, and final tutorial direction.

No runtime file allowlist is assigned to ChatGPT. No code, test, gameplay rule, or public wiki page is changed by this brief.
