# META-05 — Trophy Road and ranked ladder progression

**Status:** Design draft v1.0 — owner/rules review required  
**Ticket:** [Ink-Drafts #51](https://github.com/OperationsResearchBit/Ink-Drafts/issues/51)  
**Depends on:** META-01 (#47), META-04 (#50); coordinates with SKILL-06 (#34)

## Separate the road from the rating

The **Trophy Road** is a visible milestone journey with known rewards. The **ranked ladder** is a competitive rating and matchmaking system. They can share match outcomes, but they answer different questions:

- Trophy Road: “What milestone am I approaching, and what guaranteed reward is next?”
- Ladder: “How am I performing against comparable opponents over time?”

Do not present account XP, trophies, hidden matchmaking rating, match score and campaign progress as one number. If an internal matchmaking rating exists, do not expose it as a reward currency.

## Recommended structure

- A small number of named divisions, each with a clear visual identity.
- Each division has a visible milestone path and a next reward.
- Promotion thresholds and demotion rules are shown before the player enters a tier.
- Placement matches, if used, are clearly labelled and do not hide the player's progress.
- Season reset behavior is predictable and explained in advance; avoid wiping all earned milestones.
- A player's card/personality collection does not determine matchmaking strength.

All division names, trophy thresholds, promotion counts and season lengths are provisional.

## Unlock policy

Trophy Road rewards should primarily be guaranteed sidegrade cards, personality/dot-type options, cosmetics and mastery items. Starter options remain viable. No milestone may require a paid purchase, duplicate-card grind or randomized drop. Show the next reward and the remaining progress in plain language.

Competitive eligibility should depend on tutorial competence and account integrity, not collection rarity. If a card is locked, the ladder should still provide a fair starter loadout.

## Match result accounting

- Rating changes use the approved competitive model; do not invent Elo/K-factor or win-streak multipliers in this design.
- Show the rating/trophy delta and the reason for it.
- A disconnect, draw, rematch, party match or abandoned match must follow an explicit policy before implementation.
- Reward grants must be idempotent by match ID (see META-04).
- Protect against intentional rating manipulation and coordinated boosting, but do not expose exploitable hidden matchmaking details.

## Player-facing ladder screen

The screen should show current division, current progress, next milestone/reward, recent match outcomes and a concise explanation of promotion/demotion. It should not show a wall of currencies or a live timer. The Home Hub Battle CTA remains the primary entry point; ladder is a secondary destination.

## Fairness and team play

Solo and party matchmaking rules must be explicit. Do not silently combine players with large rating gaps. Team skill compatibility is handled in META-06. If party queues have different rules or wait times, explain them before queueing. Do not create a pay-to-win advantage through party-only unlocks.

## Abuse and integrity questions

Before launch, define policies for disconnects, smurfing, boosting, collusion, repeat-match farming, queue dodging and season transitions. Keep these as rules decisions with measurable test cases; do not add invasive surveillance or collect unnecessary personal data.

## Validation

Simulate rating trajectories for new, improving, stable and returning players; test short and long streaks, draws, disconnects, party rating gaps and season rollover. Evaluate whether rewards are reachable at reasonable play rates and whether collection power has zero effect on matchmaking. No numeric simulation or live ladder is claimed.

## Open decisions

1. What rating model and uncertainty handling are approved?
2. Are divisions seasonal, permanent, or a hybrid?
3. Is there a placement phase? What minimum tutorial knowledge is required?
4. How are party ratings aggregated and how large a rating gap is allowed?
5. Which match types affect trophies?

## Acceptance checklist

- [x] Trophy Road and competitive rating are distinct.
- [x] Reward policy and collection fairness are defined.
- [x] Result accounting and integrity cases are identified.
- [x] Numeric values remain provisional.
- [ ] Approve rating, reset, party and eligibility rules.
- [ ] Run progression simulations and player comprehension tests.
