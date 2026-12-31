# Personality School — source readiness and lesson feasibility

**Status:** Source-grounded design review; no runtime changes or feature approval.  
**Ink Skirmish snapshot:** \`main\` at [\`346deb9\`](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/346deb9f40b3d8816416f2a457157a571b017580).  
**Related:** GitHub issue [#5 — Cautious vs. bold units on the same route to the Bridge](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/5), [six-drill curriculum](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/346deb9f40b3d8816416f2a457157a571b017580/quality/drafts/game/PERSONALITY-SCHOOL-SIX-DRILLS.md).

## Executive finding

**Personality School is a viable future teaching concept, but it is not currently a six-personality system or a ready-to-implement six-lesson feature.** The source contains several real, teachable strategy behaviors, but they are different kinds of mechanics:

1. **Order style:** an attack order may be \`charge\`, \`sneak\`, or \`loop\`. These are tactical order flags, not persistent soldier personalities.
2. **Player-level strategy development:** each wallet stores an \`atk\` and \`def\` dot with leadership, aggression, independence and support traits, XP, drift, doctrine, bonds and recent history.
3. **Bot team tendencies:** bots can use generalist, aggressor or sentinel planning styles. These change which orders bots prefer; they do not create individual soldier personalities or hidden perception rules.
4. **Small combat effects:** a trained attacker's most-grown trait can add a small haste effect when its matching behavior is used. This requires at least 300 XP and 3 trait drift, and is capped at 3% at 900 XP.
5. **Disconnected experiment:** \`server/lib/strategy/contact.js\` calculates an aggression-dependent contact reach, but its own source comment says it is not wired into combat. A passing unit test proves the helper's math only, not a live gameplay effect.

The current resolver does not make two individual soldiers autonomously choose different routes or react to danger based on six persistent personalities. Do not advertise that behavior as shipped.

## Six-drill feasibility matrix

| Proposed lesson | What current source actually supports | Feasibility | Recommendation |
|---|---|---|---|
| 1. Cautious vs Bold — Bridge | \`charge\` and \`sneak\` are accepted attack styles. Charge is loud/visible in fog, sneak is silent; a winning charge can add two squad ranks while a winning sneak does not add a rank. A trained aggression-led attacker may get a tiny haste bonus when using charge. | **Partial** | Keep as the first lesson, but teach *order style and trade-offs*, not two persistent personalities. Same route can be held constant while the style flag changes. Show the exact same player-drawn path and distinguish visibility/progression consequences from path movement. Do not show automatic cover pauses or route divergence unless a future resolver change actually implements them. |
| 2. Aggressive vs Patient — Opening | Aggression drift can support the small charge/haste effect; the Breakthrough synergy can also add haste to a linked attack. Those are separate sources. | **Partial** | Teach the existing charge commitment/progression effect only if the tutorial can isolate it. Do not promise a general initiative or decision-timing mechanic. Keep synergy and personality progression clearly labelled. |
| 3. Independent vs Cooperative — Partnership | Linked attacks arrive together; linking records bonds and changes support/independence drift. The server detects multiple real synergies from linked and unlinked outcomes. | **Strongest current candidate** | Build a controlled comparison around linked vs unlinked attacks and their actual arrival/trait/bond outcomes. Explain that the stored strategy record is role-level, not a unique personality attached to each soldier. |
| 4. Steady vs Reactive — Under Pressure | The current server has guard/rally/splash abilities, proximity requests and battle results. These are commander/ability mechanics, not evidence of a persistent reactive personality. | **Weak / unsupported as personality lesson** | Defer or rename to an ability-request lesson. Do not invent morale, suppression, panic, automatic retargeting or threat-sensitive movement. |
| 5. Opportunistic vs Disciplined — Flank | A successful \`loop\` order can earn an Opportunist label; the resolver changes its side. The \`Disciplined\` label is tied to a granted command/ability choice, not a general personality archetype. | **Partial** | Teach loop/side choice and the earned label as an order lesson. Avoid depicting autonomous target selection or a unit abandoning its plan. |
| 6. Experienced vs Unseasoned — Test | Attack and defense strategy records earn XP. Trait drift, bonds, labels and synergies are recorded. The trained attacker's tiny haste effect has explicit XP/drift thresholds. | **Strong, with scope correction** | Teach player-level Attacker/Guard progression and the narrow effect of a trained attacker's habit. Do not depict per-soldier XP, individual wounds/traits as personality progression, or assume the defense dot receives the same haste effect. |

## Bridge lesson: corrected behavior contract

The original player idea is powerful: draw one route to the Bridge and watch two units execute it differently. The current source only supports a narrower, truthful version.

### What can be shown today

- One shared route geometry, duplicated exactly for the two demonstration attacks.
- One attack tagged \`charge\`, the other \`sneak\`.
- Charge produces louder/noisier enemy fog information; sneak is not heard and remains silent to the proximity-request path.
- On a successful result, charge may gain two squad ranks; sneak does not gain a rank from that win.
- If the attacker has the required XP and aggression drift, charge may receive a small haste bonus. Keep this conditional and explain it only when it actually applies.

### What must not be shown as current behavior

- Cautious unit automatically taking cover, pausing, regrouping or avoiding an exposed crossing.
- Bold unit autonomously selecting a target, taking a different route or ignoring an order.
- Two individual soldiers having durable, separate personality profiles.
- A personality-dependent engagement radius changing when combat starts. The contact helper is not in the live resolver.
- A universal claim that charge is better than sneak. They trade concealment against squad progression and can have different situational value.

### Proposed visual treatment

Keep the drawn route as one immutable, clearly visible line for both examples. Put small labels beside the order cards, not on top of the route:

- **CHARGE — loud approach:** “The enemy may hear this attack.”
- **SNEAK — quiet approach:** “The enemy does not hear this attack.”
- After results, show the actual rank/XP outcome, not an illustrative animation that implies unimplemented path behavior.

This is a truthful **order-style comparison**, not yet the requested **individual-personality execution comparison**. If the owner specifically wants autonomous behavior divergence, that is a new gameplay mechanic and requires a separate rules decision, simulation, server implementation and balance review after the release freeze.

## Recommended build sequence

1. **Do not start runtime work during Quick Play 1.0 stabilization.** The release checklist still requires a same-SHA full server suite, 5v5, real-phone checks and deployment smoke test. The Server tests workflow for current \`main\` SHA \`346deb9f40b3d8816416f2a457157a571b017580\` was in progress when this review was made; do not treat it as a pass.
2. **Ship Claude source observation:** capture a deterministic trace for the same Bridge route with charge and sneak, including style flag, fog/near output, \`temper\` result, capture result and post-match squad rank. No source edits are needed for this observation.
3. **Owner decision:** choose whether the first lesson is the truthful current order-style lesson or whether the project wants a new autonomous personality mechanic. These are different scopes.
4. **Prototype only after the choice:** show both orders side by side, with identical geometry and explicit labels. No invented route animation.
5. **Validate comprehension:** ask players what stayed the same (their route/order) and what changed (style consequence); ask whether they incorrectly inferred automatic movement or individual persistent personalities.
6. **Only then decide whether to expand the curriculum.** Partnership and progression are the strongest candidates; the remaining lessons should be renamed, deferred or grounded in additional implemented mechanics.

## Evidence and ownership

- \`server/lib/strategy/data.js\`: four traits, two role-level records, XP threshold, doctrine and synergy definitions.
- \`server/lib/strategy/effects.js\`: actual personality/XP haste rule and bot-independent attack behavior.
- \`server/lib/strategy/traits.js\`, \`dots.js\`, \`labels.js\`, \`synergies.js\`, \`detect.js\`: progression, labels, bonds and synergy discovery.
- \`server/lib/strategy/contact.js\` and \`server/test/contact.test.js\`: isolated, currently unwired contact helper and its unit tests.
- \`server/lib/orders.js\`, \`war.js\`, \`near.js\`, \`rules.js\`, \`resolve.js\`: accepted style flags, visibility/noise, order resolution and combat path.
- \`server/bots.js\`: bot team planning styles, separate from player soldier personalities.
- \`server/test/dots.test.js\`, \`contact.test.js\`, \`engage.test.js\`, \`sneak-march.test.js\`: existing focused tests. No tests were executed during this review.

**Ownership:** Easel / ChatGPT owns this source-grounded design review. GitHub issue #5 explicitly assigns runtime implementation and tests to Ship Claude. No runtime assignment is created here. No runtime files, release checklist, campaign content, public README, Wiki or deployment files were changed.
