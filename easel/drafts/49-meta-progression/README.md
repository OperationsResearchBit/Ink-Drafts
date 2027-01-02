# Ink Skirmish — player meta progression draft pack

**Status:** Ten design drafts complete; owner/rules review pending.  
**Register:** [EASEL-2](../../EASEL-2.md)  
**Roadmap tickets:** [META-01–META-10](https://github.com/OperationsResearchBit/Ink-Drafts/issues?q=is%3Aissue+is%3Aopen+META-)

## Read in this order

### P0 — prove the core player journey first
1. [Progression spine and unlock map](PROGRESSION-SPINE.md) — defines the player journey and separate progression tracks.
2. [Portrait Home Hub](HOME-HUB-SPEC.md) — one persistent, dominant Battle action.
3. [Tutorial-to-campaign](TUTORIAL-CAMPAIGN-SPEC.md) — playable learning and guaranteed first card unlocks.
4. [Post-match results and rewards](POST-MATCH-REWARDS-SPEC.md) — deterministic rewards and immediate return to Battle.

### P1 — competitive destination and collection
5. [Trophy Road and ranked ladder](TROPHY-ROAD-LADDER-SPEC.md)
6. [Team play](TEAM-PLAY-SPEC.md)
7. [Skill-card collection and loadouts](SKILL-CARD-COLLECTION-SPEC.md)
8. [Personality and dot-type unlocks](PERSONALITY-DOT-UNLOCK-SPEC.md)

### P2 — only after the core loop is validated
9. [Duplicate/shard economy](DUPLICATE-SHARDS-ECONOMY.md)
10. [Reward chest pacing](REWARD-CHEST-PACING.md)

### Proposal reconciliation
- [Grok progression proposal — decluttered review](GROK-PROPOSAL-DECLUTTER.md) — reconciles the supplied navigation/economy proposal and Gemini Studio image with the existing META decisions. Treat it as a review addendum, not a replacement specification or a claim of a Grok-authored repository commit.

## Current product decisions

- Home Hub has one dominant persistent **Battle** CTA at the bottom in portrait.
- The main loop is **Battle → readable result → guaranteed progress → Battle**.
- Tutorials and campaign teach the game; skill cards are earned through play and broaden choices.
- Trophy Road milestones are distinct from competitive rating.
- Team play is desirable, but solo players retain a complete progression path.
- Personalities and dot types create identity/sidegrade expression, not strict power upgrades.
- Starter loadouts remain viable in ranked play.
- Initial duplicate policy should prevent duplicate grants rather than introduce shards prematurely.
- Chests, timers and randomized rewards are not required for the first progression release.
- Navigation should keep Battle dominant; Army, Road, Studio and Folio are secondary destinations. The five-control dock concept uses a prominent central Battle action, not five equal-weight tabs.

## Cross-lane dependencies

- [CHAR-01–05 (#42–#46)](https://github.com/OperationsResearchBit/Ink-Drafts/issues?q=is%3Aissue+is%3Aopen+CHAR-) own personality/card data contracts and card lifecycle.
- [SKILL-01–06 (#29–#34)](https://github.com/OperationsResearchBit/Ink-Drafts/issues?q=is%3Aissue+is%3Aopen+SKILL-) own skill expression, counterplay, synergy, progression fairness and balance.
- Do not duplicate those contracts in the meta UI. Consume their approved IDs, effects and limits.

## Owner decisions required before implementation

1. Confirm the tutorial/campaign sequence and first ladder eligibility.
2. Approve whether personality traits affect gameplay and whether dot types are presentation-only or rules-affecting.
3. Approve rating model, party aggregation and reset policy.
4. Approve loadout limits and starter-card earn paths.
5. Define authoritative match-result/reward confirmation and idempotency.
6. Confirm the initial no-duplicate policy.
7. Validate the Home Hub and first-session loop with a clickable prototype and players.
8. Confirm final dock implementation: four secondary destinations with a prominent central Battle action, and verify any existing Army unlock gate against live rules.

## Review / evidence boundary

These are authored design drafts, not production specs, implemented features or player-tested results. Numeric thresholds and catalog values are intentionally omitted. The P0 flow should be prototyped and tested before the P2 reward systems are reconsidered. All tickets remain open pending owner/rules review.

## Ship implementation handoff

The current Ship sequence and runtime backlog links are collected in [SHIP-IMPLEMENTATION-HANDOFF.md](SHIP-IMPLEMENTATION-HANDOFF.md). The working navigation model is Army · Road · Battle · Studio · Folio, pending owner approval. Ink-Skirmish implementation issues: [#12 Hub](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/12), [#13 tutorial/campaign](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/13), [#14 results/progress](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/14), [#15 Trophy Road](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/15). These remain backlog items, not runtime authorization or Ready-for-Ship tickets.

Before those runtime issues can move to Ready, use the [owner decision brief](OWNER-DECISIONS.md) to resolve the destination map, Battle routing, first-session eligibility, result/reward contract and Trophy Road rules. No numerical thresholds or reward policy are approved by the draft pack.

The [current runtime source audit](SHIP-SOURCE-AUDIT.md) identifies reusable menu, tutorial, campaign, Army, reward, cosmetics, account and ranked-ladder systems, plus known compatibility gaps. It is pinned to the source SHA shown in the audit and must be rechecked by Ship before implementation.