# META-03 — Tutorial-to-campaign onboarding and first unlock sequence

**Status:** Design draft v1.0 — owner review required  
**Ticket:** [Ink-Drafts #49](https://github.com/OperationsResearchBit/Ink-Drafts/issues/49)  
**Depends on:** META-01 (#47), META-02 (#48); coordinates with SKILL-05 (#33)

## Goal

Teach the match through short playable lessons, then let the player combine those ideas in a small authored campaign. The tutorial is not a slideshow and must not dump the complete ruleset on the player. Every lesson introduces one idea, lets the player act, shows a readable result and offers a retry without shame.

## First-session sequence

1. **Welcome / choose identity:** provide a starter identity preview and a safe default. Identity choice is reversible during onboarding.
2. **Lesson 1 — read the board:** identify the public objective and understand the basic match goal.
3. **Lesson 2 — issue a simple order:** make one meaningful choice and see the board respond.
4. **Lesson 3 — understand interaction:** learn a single interaction/counterplay concept using clear, fictional sample state.
5. **Lesson 4 — resolve a turn:** see how an order becomes a result and how the result is summarized.
6. **Starter skill-card choice:** choose one of a small set of sidegrade cards. Explain its use window and trade-off before confirming.
7. **Campaign Chapter 1:** play a short scenario that combines earlier lessons and awards a guaranteed second card or loadout option.
8. **First full Battle:** transition into the normal match loop. Do not require campaign completion for all future normal play.
9. **Post-match:** show earned progress and the next chapter/ladder milestone.

The number of lessons is provisional. Keep the lesson boundaries, not arbitrary session-length targets.

## Lesson design template

Each lesson contains:
- **One learning objective** expressed as an observable player action.
- **A short setup** with only the public information needed for that concept.
- **A player decision** that is genuinely theirs; avoid auto-completing the meaningful input.
- **Immediate feedback** explaining why the result happened, not merely whether it was correct.
- **Retry / practice** with no lost currency, rank or consumable.
- **Completion signal** and one sentence previewing the next concept.

A lesson is complete when the player demonstrates the intended decision, not after waiting through a timer or reading a long wall of text.

## Campaign chapter structure

| Chapter | Learning purpose | Scenario shape | Guaranteed reward |
|---|---|---|---|
| 1. First principles | Combine the first lessons | Short, authored introductory match | Second starter skill option |
| 2. Reading choices | Compare two viable choices | Two routes to a clear game objective | First personality choice |
| 3. Team rhythm | Understand teammate contribution | Cooperative game-only scenario | Team-play practice badge / access |
| 4. Counterplay | Recognize and answer a public opponent choice | Replayable challenge with alternate outcomes | Dot-type choice or cosmetic identity |

Chapter titles and exact reward placement are provisional. Do not design a scenario around an unreleased card or a personality modifier that has not been approved.

## Skill-card introduction

- Present a small set with genuinely different use cases, not three cosmetic copies.
- Show category, cost, trigger/use window, effect, duration and a short “best when…” explanation.
- Explain any trade-off and what the card does *not* do.
- Let the player preview a card in a sample turn before selection.
- Selection is not irreversible; provide a later earn path for unchosen starter cards.
- Do not imply a card is stronger because it is rarer.
- Keep cards out of the first lesson until the basic game loop is understood.

Coordinate card vocabulary and effect definitions with CHAR-02/#43 and CHAR-04/#45. Tutorial rewards should not invent card IDs or numerical effects.

## Accessibility and pacing

- Provide skip for repeated explanations after the player has completed the lesson once.
- Keep a “practice again” route available from Campaign.
- Use captions and text equivalents for audio/visual cues.
- Do not require color-only distinctions, fast reactions or precision gestures.
- Support pause, resume and reduced motion.
- Save progress at lesson boundaries; a disconnect or app close should not erase completed lessons.
- Avoid forced tutorial replay after a balance update; explain material changes only when they affect the player's existing loadout.

## Success measures (to validate, not targets)

Track lesson completion, retries, abandonment by lesson, first card selection, chapter completion and time to first normal match only after privacy review. A high completion rate is not enough if players cannot explain the concept or apply it later. Conduct short comprehension checks and observe actual decisions.

## Open decisions

1. Which rules are stable enough to teach in the first four lessons?
2. Is Chapter 3 party-required or can it use a friendly AI/solo practice partner?
3. What is the guaranteed alternative earn path for every unchosen starter card?
4. Does first ladder access follow tutorial completion alone or also require a campaign chapter?

## Acceptance checklist

- [x] First-session sequence connects tutorial, campaign, first card choice and normal Battle.
- [x] Each lesson has a player action, feedback and retry.
- [x] Rewards are guaranteed and no paywall/random drop is required.
- [x] Accessibility and resume behavior are specified.
- [x] Dependencies on skill-card contracts are explicit.
- [ ] Validate lesson order and comprehension with new players.
