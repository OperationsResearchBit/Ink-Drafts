# META-01 — Player progression spine and unlock map

**Status:** Design draft v1.0 — owner review required  
**Ticket:** [Ink-Drafts #47](https://github.com/OperationsResearchBit/Ink-Drafts/issues/47)  
**Scope:** Product/meta design only. No runtime implementation or approved economy values.

## Product promise

A player learns the game by playing, earns useful skill-card choices, takes those choices into matches with teammates, and gradually unlocks personalities and dot types that express how they like to play. The meta layer should make the next battle feel worthwhile. It must never make navigating menus more important than playing.

**Primary navigation invariant:** one persistent, visually dominant **Battle** action anchored at the bottom of the portrait Home Hub. Secondary destinations are available but visually subordinate.

## The player journey

| Stage | Player experience | Guaranteed progress | Gate to next stage |
|---|---|---|---|
| First launch | Understand the premise and enter play quickly | Starter identity and starter loadout | Start tutorial |
| Tutorial | Learn one rule at a time in short playable lessons | First mastery stamps; starter skill choice | Complete essential lessons |
| Campaign | Apply lessons in authored scenarios with escalating combinations | First earned skill cards and first personality choice | Complete introductory chapter |
| First Battle | Play a complete match with a clear objective | Match result and account progress | Match completes |
| Post-match | Understand what happened and what was earned | Deterministic reward + next milestone | Return to Battle or inspect reward |
| Trophy Road | See a near-term and long-term competitive goal | Trophy/rank progress and milestone unlocks | Enter eligible ladder tier |
| Team play | Form a party and coordinate compatible loadouts | Team milestones and shared match history | Play ranked together |
| Collection/mastery | Earn more cards, personalities and dot types | New options, cosmetics/identity, mastery goals | Ongoing play |

Do not force a player to visit every meta screen before the next match. The main loop is: **Battle → readable result → earned progress → Battle**.

## Progression tracks (keep meanings separate)

1. **Account level / XP:** broad record of play and onboarding milestones. It is not a competitive rating and should not gate basic match access.
2. **Campaign chapter:** authored learning progress. It unlocks lessons and guaranteed starter collection choices.
3. **Trophies / ladder rating:** competitive progress only. Matchmaking uses the approved rating model, not account XP.
4. **Collection ownership:** skill cards, personalities and dot types earned through play. Ownership is not a proxy for skill.
5. **Mastery:** optional long-term goals for learning and expressing a play style. Mastery rewards should favor badges, cosmetics, alternate presentation or sidegrade choices—not raw power.

Never collapse these into one bar. Each track must answer a different player question.

## Unlock order and first-session milestones

- **Before first match:** give every player a complete, fair starter set. Do not make them grind to become match-eligible.
- **Tutorial completion:** award the first skill-card choice from a small curated set. Explain what the card changes and when it can be used.
- **Intro campaign completion:** award a second card or a meaningful loadout option, then offer the first personality choice. The player must be able to preview and defer a choice without losing it.
- **First completed match:** reveal a concrete next milestone and show progress in the post-match screen.
- **Early Trophy Road:** award a dot-type option or cosmetic identity unlock at a clearly signposted milestone, with a guaranteed route that does not depend on random drops.
- **Later play:** broaden collection through campaign, ladder milestones and mastery challenges. Do not use daily streak loss as a gate.

The precise number of lessons, cards, personalities, dot types and thresholds is provisional. The sequence and guaranteed earn paths are the decisions in this draft.

## Feature dependency map

- Home Hub (META-02) exposes the current next step and persistent Battle CTA.
- Tutorial/campaign (META-03) teaches the rules and grants the first skill-card options.
- Post-match (META-04) turns match outcomes into clear, deterministic progress.
- Trophy Road/ladder (META-05) supplies competitive goals after onboarding.
- Team play (META-06) supports skilled teammate play without making solo players second-class.
- Card collection (META-07) owns card inventory, deck/loadout composition and card explanation.
- Personality/dot unlocks (META-08) own identity unlocks and preview.
- Duplicate conversion (META-09) and chests (META-10) are explicitly downstream; neither is needed to make the core journey work.

## Non-negotiable fairness and UX rules

- All gameplay-critical options have a guaranteed gameplay earn path.
- No paid competitive power, paid-only card, paid ladder advantage or mandatory duplicate grind.
- Starter cards and starter dot types remain viable at every ladder tier.
- Unlocks add expression, options or mastery—not an ever-rising numerical power ceiling.
- Do not punish missed days; no expiring earned rewards, punitive streak resets or forced check-ins.
- No menu gate may prevent a player from pressing Battle when they are eligible.
- Explain every unlock in plain language: what it is, what changes, where it can be used and whether it is permanent.
- Keep random reward containers out of the P0 journey.

## Instrumentation questions (not implementation authorization)

If telemetry is later approved, measure tutorial completion by lesson, time to first match, first-match completion, return-to-Battle rate after results, card equip rate, ladder entry, party formation and unlock comprehension. Do not instrument personal chat or collect unnecessary teammate data. Establish a privacy review before any player-level event pipeline.

## Open decisions for owner/rules review

1. Does campaign completion precede the first ladder match, or is a short placement path available after the tutorial?
2. Is account XP purely cosmetic/identity, or does it unlock non-competitive convenience?
3. Are personalities cosmetic identity, loadout modifiers, or a mix? This must align with CHAR-01 and SKILL fairness work.
4. Are dot types horizontal play-style choices or presentation variants? No type should be a strict upgrade.
5. What minimum team size/party behavior does the first ladder support?

Until these are answered, use neutral labels and avoid invented numeric thresholds.

## Acceptance checklist

- [x] End-to-end journey connects tutorial, campaign, card unlocks, battle, post-match, ladder, team play and identity unlocks.
- [x] Progression tracks have distinct meanings.
- [x] P0/P1/P2 dependencies are explicit.
- [x] Guaranteed gameplay earn paths and competitive fairness are stated.
- [x] Numeric thresholds remain provisional.
- [ ] Owner approves the open decisions and the first-session sequence.
- [ ] Validate the journey with new and returning players before implementation.

## Related work

META tickets #48–#56; CHAR #42–#46; SKILL #29–#34. This is the umbrella design; it does not supersede their detailed contracts.
