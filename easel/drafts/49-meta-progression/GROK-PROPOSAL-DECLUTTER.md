# META addendum — decluttered Grok progression proposal

**Status:** Easel design review / reconciliation draft — owner review required  
**Date:** 2027-01-01  
**Scope:** Review of the owner-supplied Grok text and Gemini Studio concept image. This addendum does not replace META-01–META-10 and does not authorize runtime changes.

## Executive decision

Keep the painter identity and the four useful destinations from the proposal. Remove the conventional reward-economy stack and resolve the navigation conflict before prototyping.

The intended structure is:

- **Battle** — one persistent, visually dominant action in the bottom dock. It is an action, not a fifth peer destination.
- **Army** — commanders, approved skill-card choices, loadouts and gameplay identity.
- **Road** — Painter's Road milestones, with competitive ranked status clearly separated from account XP.
- **Studio** — cosmetic workshop for banner appearance, line styles and visual media.
- **Folio** — player profile, awards, settings and account/recovery information.

This preserves the five labels pictured in the reference while making Battle materially more prominent than the four secondary destinations. The dock order should be **Army · Road · BATTLE · Studio · Folio**. Battle remains in the same position across sections; it must not be duplicated by another large “Play Now” button elsewhere on screen.

## 1. What the reference image communicates well

The supplied 1152×1536 concept has a strong, coherent painter's-workshop identity:

- wood, parchment, seals and painted material samples establish an ink-native world;
- Ink, Crayon, Pencil and Powder are an immediately legible visual-medium selector;
- the test swatch makes the selection tangible;
- Studio is visibly a place to customize appearance rather than a generic list of settings;
- the five medallions make the main destinations easy to recognize.

Keep this visual language as a direction, not as a finished screen. The concept has no demonstrated interaction behavior, screen-reader treatment, responsive layout or connection to actual game data.

## 2. Navigation and screen ownership

| Destination | Owns | Must not own |
|---|---|---|
| Battle | Start/resume a match; eligible mode and party context | Rewards inventory, shop, collection management |
| Army | Commander identity, approved skill-card/loadout choices, pre-match setup | Banner/line cosmetic shop, duplicate currency |
| Road | Guaranteed milestone path and ranked entry/status | A blended XP + rating score |
| Studio | Banner, emblem, line appearance and visual-medium preview | Timed chest queue, daily claim panel, gameplay power upgrades |
| Folio | Profile, awards, settings, account recovery | A second copy of Army or Studio inventory |

**Battle prominence rule:** Battle is the central and largest dock control. The four section controls are smaller and visually quieter. On section screens, Battle remains reachable in the same fixed position. Do not add a separate full-width Battle CTA above a second full bottom navigation bar; that would create two competing navigation systems.

**Naming rule:** use **Folio** for the profile destination and place profile/settings/recovery there. Do not use both “Profile” and “Folio” as separate destinations.

**Unlock rule:** do not hide a whole destination behind an unexplained gate. If a section has little content for a new player, show a useful starter state and its next guaranteed unlock. Grok's claimed “existing 3-match gate” for Army is not verified by this design review; confirm it against the live game/rules before retaining it.

## 3. Studio: keep the workshop, remove the reward shelf

The Studio screen should have one job: let the player preview and equip cosmetic identity.

Recommended first-pass composition:

1. **Identity header:** compact player/banner identity; no full-height hero banner repeated on every tab.
2. **Medium selector:** Ink, Crayon, Pencil and Powder, only if each is an implemented visual treatment with a clear previewable difference. Do not imply that these names are currencies or gameplay resources.
3. **Large swatch canvas:** one live preview using a sample line, banner or emblem. The preview should update when a medium or cosmetic is selected.
4. **Cosmetic shelf:** a small, finite set of owned/earnable banner patterns, emblems and line appearances, with clear locked/owned/equipped states.

Remove the three reward pouches, countdowns and “Daily Ration” from this screen. Do not put a chest queue, store offers, banner customization, line-skin equip controls and currency balances together. That is several unrelated jobs competing for the same visual space.

## 4. Progression: one clear reason to play again

Keep the loop already defined in META-01 and META-04:

**Battle → readable result → guaranteed progress → Battle.**

After a match, show only:
- the match outcome and the reason for the result;
- any rating/trophy movement, where applicable;
- one or two earned rewards with their destination;
- the next Road milestone;
- a dominant **Battle Again** action, plus a quieter route to inspect the reward.

Award known rewards directly. A seal or envelope animation may wrap a deterministic reward, but it must not conceal its contents behind randomization or a timer.

### Road and rating

Keep the Painter's Road as the visible, guaranteed milestone journey. Ranked rating remains a distinct measure of competitive performance. Do not combine rating, account XP and match wins into one progress bar. The Road may display the next few milestones and a clear current milestone; it does not need to expose a long wall of future rewards.

All numeric node counts, thresholds, promotion rules and reset schedules remain unset until owner/rules approval and a progression simulation.

### Skill choices and Army

Retain the previously specified **skill-card choices for ladder loadouts**. The product not being a traditional deck-building card game is not a reason to erase a planned skill-choice system. Keep the UI language grounded in the actual game: show a skill's name, effect, timing/use context and loadout slot, not a generic collectible-card rarity ladder.

Do not introduce duplicate copies as the default collection rule. Start with unique ownership and guaranteed earn paths, as META-09 recommends. Revisit shards only if a real duplicate problem appears and the team can show what shards are for.

### Personality and dot types

Keep these as identity or approved horizontal choices. Provide starter options and clear, guaranteed unlock paths. Do not make a dot type or personality a strict numerical upgrade. Any rules-affecting differences require explicit rules approval and counterplay/balance validation before UI promises are made.

## 5. Cut from the first release

| Grok proposal | Disposition | Reason |
|---|---|---|
| Five equal-weight tabs | **Revise** | Preserves the five destinations but contradicts the persistent dominant Battle action. Use four quiet sections plus one prominent central Battle action. |
| Army unlock after three matches | **Verify before use** | The claim is not established by the supplied design. Avoid a locked or empty destination without checking the actual rule. |
| Mix ranked rating with XP/wins on Painter Road | **Reject** | Conflates competitive performance and account progression. |
| Commander/ability shards as the primary collection track | **Defer** | Adds another currency and changes the previously stated skill-card destination without a demonstrated need. |
| +1 blocking strength or other small stat upgrades | **Reject for initial design** | Creates vertical power progression and undermines the stated fair-starter-loadout goal. |
| Line/banner mastery that awards shard packs | **Defer** | Extra track and economy; cosmetic mastery can be reconsidered after core loop validation. |
| Four chest slots and 3h/8h/12–24h timers | **Reject for first release** | Timer management competes with play and creates inventory, offline timing, random-pool and service-state complexity. |
| Daily Free / Daily Ration timer | **Reject** | Adds check-in pressure without proving player value. |
| Win/loss coin and XP ranges; chest averages; shard costs | **Do not adopt** | These are unsupported numbers, not derived from game data, an economy model or play testing. |
| Premium currency and timer acceleration | **Out of scope** | No monetization or paid progression direction has been approved. |
| Awards / “First Splat” side goals | **Keep as a later Folio/Road candidate** | Useful only after the award definitions and anti-farming rules exist. |

## 6. Visual declutter rules

- One headline, one main interaction and one supporting explanation per screen.
- Show only the next milestone prominently; put the full Road behind Road.
- Keep currency totals off the Home Hub unless a current action requires them.
- No timer badges or red-dot notification spam.
- Avoid repeating the full banner artwork on every section; use a compact identity strip outside Battle/Studio.
- Use labels with the icons; do not rely on decorative medallions alone.
- Preserve the paper/wood/ink material language, but reduce ornaments around controls so the control state is the first thing read.
- Every medium, item and reward needs a specific effect/meaning; remove placeholders that exist only to fill space.

## 7. Review of Grok's proposal quality

**Useful contributions:** the painter-specific terminology, a distinct Studio destination, the Road as a long-term visible journey, and the idea of organizing player identity separately from match entry.

**Needs revision:** it contradicts the one-Battle-action hierarchy with equal-weight navigation; uses both Profile and Folio for the same information; puts shop, chests, timers and customization in one Studio; merges XP and ranked rating; changes the prior skill-card direction to shards; and introduces power upgrades and economy figures without supporting evidence.

**Evidence gaps:** no source or test is supplied for the three-match Army gate, the proposed reward ranges, chest value estimates, shard costs, unlock cadence or +1 ability changes. Treat all of these as suggestions, not facts or approved rules. The Gemini image is a visual concept only; it does not prove an implemented system or usability.

## 8. Next prototype acceptance checks

- [ ] Five dock controls are visually present, with Battle unmistakably dominant and fixed.
- [ ] Army, Road, Studio and Folio each have one clear job and do not duplicate content.
- [ ] Battle can be started from every section without navigating back to Home.
- [ ] Studio's medium and cosmetic selection updates one live preview.
- [ ] No chest slot, countdown, daily claim, shard balance or premium currency appears in the P0 prototype.
- [ ] Road milestone progress and ranked rating are visibly separate.
- [ ] Skill-card/loadout terminology is consistent with the approved CHAR/SKILL contracts.
- [ ] Portrait layouts are checked at narrow and common phone widths, with safe areas and accessible labels.
- [ ] The flow is tested for first-session comprehension and return-to-Battle speed.

## Related drafts

- [META-01 — progression spine](PROGRESSION-SPINE.md)
- [META-02 — portrait Home Hub](HOME-HUB-SPEC.md)
- [META-04 — post-match rewards](POST-MATCH-REWARDS-SPEC.md)
- [META-05 — Trophy Road / ranked ladder](TROPHY-ROAD-LADDER-SPEC.md)
- [META-07 — skill-card collection](SKILL-CARD-COLLECTION-SPEC.md)
- [META-08 — personality / dot-type unlocks](PERSONALITY-DOT-UNLOCK-SPEC.md)
- [META-09 — duplicate/shard economy](DUPLICATE-SHARDS-ECONOMY.md)
- [META-10 — reward chest pacing](REWARD-CHEST-PACING.md)
