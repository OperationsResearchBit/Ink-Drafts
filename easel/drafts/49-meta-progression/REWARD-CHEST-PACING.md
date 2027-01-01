# META-10 — Earned reward containers and healthy reward pacing

**Status:** Design draft v1.0 — deliberately deferred / owner review required  
**Ticket:** [Ink-Drafts #56](https://github.com/OperationsResearchBit/Ink-Drafts/issues/56)  
**Priority:** P2. Depends on META-04 (#50), META-05 (#51), META-09 (#55)

## Recommendation

**Do not add chests or timers to the first progression release by default.** A deterministic post-match reward and visible next milestone are enough to test whether the core loop is satisfying. Add a reward container only if player research identifies a real need for anticipation or presentation that cannot be met more simply.

## Why this is deferred

A slot queue, countdown, randomized pool and chest-opening ritual can turn a match game into a timer-management app. It adds inventory states, duplicate rules, probability disclosure, service failure cases and notification pressure before the primary loop is proven. This is precisely the kind of conventional feature stack that can make the experience feel generic.

## If an earned container is later tested

- Earned only through play; no purchase flow or paid timer skip.
- Never blocks Battle, campaign continuation or other earned progress.
- No earned reward expires.
- No punitive daily streak or forced check-in.
- Contents and probabilities are disclosed if randomization exists.
- Important gameplay unlocks retain a deterministic guaranteed path.
- Duplicate outcomes follow the approved META-09 policy.
- A pending/opening container is a quiet status indicator, not the largest Home Hub element.
- Reduced-motion and accessible text equivalents are available.
- Notification is optional and rate-limited; no repeated nagging.

## Alternative reward presentations

1. **Direct reward reveal:** simplest, recommended default.
2. **Milestone envelope:** a visual wrapper around a known deterministic reward, with no timer or random pool.
3. **Earned chest:** only as a limited experiment after core-loop testing; contents and odds transparent.
4. **Timer queue:** reject for initial release; only reconsider if evidence shows meaningful player benefit and no play-blocking behavior.

## Pacing evaluation

Evaluate rewards by meaningful decisions and player comprehension, not session extension alone. Compare whether players understand what they earned, can return to Battle immediately, and feel they have a near-term goal. Include casual, returning and frequent players; do not optimize around compulsive check-ins.

## Open decisions

- Is a reward container needed at all after direct reveals are tested?
- Would a deterministic “milestone envelope” provide enough anticipation?
- If randomness is retained, what public probabilities and guaranteed fallback are required?
- What notification cadence is respectful and optional?

## Acceptance checklist

- [x] No-chest default and rationale documented.
- [x] Safer alternatives compared.
- [x] Non-blocking, transparent and non-expiring guardrails defined.
- [x] Randomized reward policy is not assumed.
- [ ] Validate direct reveal before considering a container.
- [ ] Reopen this P2 design only with player evidence.
