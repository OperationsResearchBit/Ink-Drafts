# Wiki editorial accuracy and source review

**Internal Easel review note — do not publish as a player article.**

## Source baseline

- Repository: OperationsResearchBit/Ink-Skirmish
- Branch: main
- Commit checked: **9172c9792612d0da8e34a6c92eb0e80856ed7bd3**
- Owner-supplied seed: Ink-Skirmish-Wiki.md (Declutter Grok)

Relevant source inspected for this pass:
- README.md
- server/lib/config.js
- server/lib/rules.js
- server/lib/clean.js
- server/lib/resolve.js
- server/lib/orders.js
- server/lib/war.js
- server/lib/near.js
- server/lib/strategy/data.js
- server/lib/strategy/request.js
- server/lib/strategy/affinity.js
- server/lib/cabins.js
- server/lib/link.js
- server/lib/finish.js
- server/lib/ladder.js
- server/lib/shop.js
- server/lib/room5.js
- server/lib/seat.js
- docs/game/paths.js
- docs/game/tap.js

## Corrections made to the supplied player wiki

| Seed claim or emphasis | Source-grounded correction used in the player pages |
|---|---|
| “A team captures a spot by outnumbering local defenders.” | This is incomplete. Attackers resolve in arrival order against remaining blocking capacity at the same objective and side. Attack requirements and defender capacity have different modifiers. |
| “Clean stroke counts double.” | The effect is role-specific. A clean Attack increases the capacity needed to stop it; a clean Defense provides two blocking capacity. It is not an unconditional doubling of every unit. |
| Attack side follows a simple endpoint/center formula. | The Attack objective is chosen by the tip. The approach side comes from the first sampled point along the HQ-to-target path within 90 px of the objective; side bands are ±35 px. Defense uses the middle point-array sample for objective and side. |
| “Enemies never receive real point lists.” | Ordinary enemy order paths are obscured during planning. The Keep Guard line is revealed as part of the battle ability presentation after orders lock. |
| Hill affinity means a general path-length reduction. | Hill terrain gives local defenders two capacity; Hill affinity gives a small 2% haste to an Attack on matching Hill terrain. |
| Road affinity can boost an attack by staying on a road. | The current implementation widens link reach to 40 px when the Attack meets the road condition; the road effect matters when linked. The declared roadBoost tuning value is not applied in the current affinity code. |
| Forest affinity only affects fog vision. | It also gives a 5% chance of a strong flag on an Attack using matching Forest ground. |
| “Veteran status” and rank can imply combat strength. | Rank and veteran status are presentation/history records and do not add base capture strength. Ability and in-match modifiers are separate. |
| “Ability requests” are a generic veteran-triggered event. | A request requires the relevant dot to have 300+ XP, asking enabled, a Defense order, a qualifying detected situation and an unlocked ability. One request per dot per battle. |
| Old roadmap and architecture paragraphs describe the live product. | These sections were omitted from the player wiki. They are time-sensitive or developer-facing and should not be presented as current player features. |

## Important implementation details retained in the player explanation

- Objective names and coordinates come from server config: Ridge, Bridge, Village.
- Attack target uses the last submitted point; Defense target uses the middle submitted point by sample index.
- Attack side sampling begins at HQ and checks along each path segment. The first sample within 90 px of the target determines the side. If no sample qualifies, the final side is used.
- Clean stroke checks are server-side and include minimum sampled length, role-specific target proximity and a smoothness threshold.
- Defender capacity is consumed as attackers arrive. A defender with two capacity can contribute to stopping a more demanding attacker or multiple ordinary attackers.
- Keep Guard's line still blocks normally and can zap the first enemy attacker whose route crosses it.
- Rally changes the base attack requirement from one to two for teammates attacking the Defense order's objective.
- Ink Splash removes one available local blocker when answering the first blocked attacker it applies to.
- Terrain thresholds are maximum player XP: Hill at 200 and Forest at 500. Locations rotate among objectives.
- Forest affinity: matching-ground Attack has a 5% chance of a strong flag; Forest affinity also bypasses forest concealment for relevant enemy attack hints/hearing.
- Hill affinity: matching-ground Attack receives 2% haste.
- Road affinity: road-aligned Attack can widen a link start's reach to 40 px; without a successful link the affinity is removed from that order.
- Cabins have individual XP values (31, 9 and 23) and are claimed by the first eligible Attack path to reach each cabin.
- Commander level is 1 + floor(total XP / 100); ability levels are 1, 3 and 5 for Keep Guard, Rally and Ink Splash.
- Ladder begins at 1000, uses K=32, and treats the first five rated games as provisional.

## Publication checks before a public launch

1. Refresh all source links and facts against the then-current Ink-Skirmish main.
2. Confirm with the game owner whether the GitHub Wiki is the preferred public home or whether the Pages wiki should be queued after the release freeze.
3. Have a player unfamiliar with the game read Getting Started and Battle Rules, then explain how an attacker can be stopped.
4. Review all player-facing copy for accessibility, mobile readability and terminology consistency (Attack, Defense, objective, dot, capacity).
5. Make sure no recovery codes, personal data, internal-only notes or unapproved roadmap promises appear in public pages.
6. Add a “last checked” date to any page with balance-sensitive details and refresh it whenever the server rules change.
