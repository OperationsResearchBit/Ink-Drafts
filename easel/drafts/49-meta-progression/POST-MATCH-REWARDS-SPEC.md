# META-04 — Post-match results, reward reveal and next-match loop

**Status:** Design draft v1.0 — owner review required  
**Ticket:** [Ink-Drafts #50](https://github.com/OperationsResearchBit/Ink-Drafts/issues/50)  
**Depends on:** META-01 (#47), META-02 (#48); consumes META-07/#53 and META-05/#51

## Product purpose

The post-match screen should answer three questions quickly: **What happened? What did I earn? What is my next meaningful choice?** It should celebrate the match without turning the result into a slot machine. The player must be able to continue playing immediately.

## Result hierarchy

1. **Outcome:** win/draw/loss or campaign completion, expressed clearly and accessibly.
2. **Match story:** one or two grounded highlights drawn from public match events (for example, objective contribution or a successful counterplay). Never invent a stat or praise an action that did not happen.
3. **Progress:** show only tracks that changed: campaign chapter, Trophy Road, account XP or mastery. Show previous value, earned change and new value.
4. **Reward:** deterministic earned card/unlock/currency, with a concise reveal and explanation of its use.
5. **Next action:** one dominant button—**Battle Again**, **Continue Campaign**, or **Return to Party** according to context. Collection/details are secondary.

## Reward model

**P0 recommendation: deterministic match rewards.** Every match grants a transparent base progression result; additional guaranteed rewards come from first-time milestones, campaign chapters and ladder thresholds. Do not use random chests as the default post-match reward.

Reward sources must be separable:
- Match completion: account progress and eligible ladder change.
- First-time milestone: a named, guaranteed skill card/personality/dot type or identity item.
- Campaign chapter: a known reward disclosed before the chapter begins.
- Mastery: optional identity/cosmetic/sidegrade reward, not raw competitive power.

Do not grant rewards based solely on win/loss where that encourages farming or discourages learning. If victory affects trophies, show it in the competitive track; participation and lesson progress can still be recognized separately. AFK/abandonment rules require their own anti-abuse design and are not specified here.

## Reveal interaction

- Keep the reveal short and skippable.
- Show the reward's name, art/identity, source and practical effect.
- If a card is awarded, provide **Equip now** and **Later**. Do not force a loadout change.
- If the reward is a duplicate, apply only the already-approved deterministic duplicate policy (META-09). Until that exists, avoid awarding duplicates or show an explicit pending policy rather than inventing shard conversion.
- Do not use fake rarity flashes, near-miss animations, variable suspense or misleading probability language.
- Respect reduced motion; the same information is available without animation.
- Do not block Battle Again behind a chest opening, collection visit, ad, purchase or timer.

## Context-specific next action

| Context | Primary action | Secondary action |
|---|---|---|
| Normal ladder match | Battle Again / Queue with Party | View ladder progress |
| Campaign match | Continue Chapter | Replay lesson / return Home |
| Tutorial lesson | Next Lesson | Practice Again |
| Party match | Rematch with Party | Leave Party |
| Connection interruption | Reconnect / View saved result if authoritative | Return Home |

The system must not claim a result is final if the authoritative match result is unavailable. Show a neutral reconnect state and avoid awarding twice.

## Failure and idempotency requirements

- A match result is identified by a stable match ID.
- Reward grant is idempotent: reopening results or reconnecting cannot duplicate rewards.
- Result and reward records are committed atomically by the eventual authoritative system; the UI must not optimistically display unconfirmed grants as final.
- If the reward service is unavailable, show “Reward pending” with a clear retry/read-back state. Keep safe navigation available.
- If a card inventory update fails after result receipt, do not show a success reveal; reconcile the state before offering Equip.
- This document is a UX contract only; backend authority, persistence and networking are not specified or authorized here.

## Content and tone

Use concrete copy (“You earned Skill Card: Echo Token”) only when supported by actual data. Use “Progress updated” when a value changed but the reward payload is not ready. Avoid generic phrases, fake urgency and manipulative “one more match” copy.

## Validation plan

Test win, draw, loss, campaign completion, no-reward match, first unlock, duplicate reward, reconnect, pending reward, party rematch, reduced-motion and screen-reader flows. Verify that the player can identify the outcome and next action quickly and can return to Battle without opening a secondary screen. No prototype or player test is claimed by this draft.

## Open decisions

- Which match events qualify as “match story” highlights?
- What is the approved completion reward independent of win/loss?
- Which progress track changes on friendly/private matches?
- What authoritative service confirms reward grant and duplicate prevention?
- What is the loss/abandonment policy, separate from this UX design?

## Acceptance checklist

- [x] Outcome, highlights, progress, reward and next action hierarchy defined.
- [x] Deterministic rewards prioritized over chests.
- [x] Battle Again is never blocked by reward mechanics.
- [x] Idempotency, pending and reconnect states specified.
- [x] Duplicate policy deferred until approved.
- [ ] Validate copy and flow with players and actual result data.
