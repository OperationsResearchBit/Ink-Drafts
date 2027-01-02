# META-02 — Portrait Home Hub and persistent Battle action

**Status:** Design draft v1.0 — owner review required  
**Ticket:** [Ink-Drafts #48](https://github.com/OperationsResearchBit/Ink-Drafts/issues/48)  
**Depends on:** META-01 (#47)

## Design intent

The Home Hub is a launchpad, not a dashboard full of competing systems. The player's eye should land on one obvious action: **Battle**. In portrait orientation, Battle stays anchored at the bottom and remains reachable one-handed. The rest of the screen explains the next useful thing to do without competing with that action.

## Information hierarchy

1. **Battle CTA (persistent):** primary, high-contrast, full-width or near-full-width bottom action. It shows the current eligible mode (for example, “Battle” with a small mode subtitle), not a rotating promotion.
2. **Next milestone:** one concise card above Battle: “Finish Lesson 3 to unlock your first skill card” or “Win/complete one match to reach the next Trophy Road reward.” Only one primary milestone is promoted at a time.
3. **Player identity strip:** avatar/commander identity, current personality and current dot type. Tapping opens collection; it must not resemble a second CTA.
4. **Secondary destinations:** Army, Road, Studio and Folio. Keep all four visually subordinate; Campaign/tutorial are entered through the Battle journey, Collection belongs to Army, and ranked progression belongs to Road. Team/party access is contextual rather than a permanent dock destination in the first-pass model.
5. **Status:** small, calm indicators for an available reward or party state. Avoid timers, red-dot spam and modal interruptions.

## Portrait wireframe (structure, not final art)

```text
┌──────────────────────────────┐
│ Commander / identity         │
│ Level · current chapter      │
├──────────────────────────────┤
│ NEXT MILESTONE               │
│ Complete the next lesson     │
│ Reward: choose a skill card  │
├──────────────────────────────┤
│                              │
│ Current collection /         │
│ campaign artwork or         │
│ featured objective           │
│                              │
├──────────────────────────────┤
│ Army      Road      Studio   │
│ Folio (secondary access)     │
├──────────────────────────────┤
│                              │
│          BATTLE              │
│     [persistent bottom CTA]  │
└──────────────────────────────┘
```

This is a hierarchy sketch, not final art. The connected META-11 prototype establishes the working destination model: Army · Road · Battle · Studio · Folio. Battle is the prominent central action, not one of five equal tabs.

## CTA behavior

- Battle is always visible on the Home Hub and is not displaced by a chest timer, tutorial prompt or promotional banner.
- If the player has an unfinished tutorial lesson, Battle may launch the recommended lesson only when the label clearly says so; the player must still have a clear route to a normal match when eligible.
- If a mode is unavailable, explain the requirement and show the next step. Never present a disabled CTA with no explanation.
- After a match, the primary next action is **Battle Again** or **Continue** (when a campaign chapter is in progress). Return to the Home Hub with Battle still in the same location.
- Team/party state may alter the small subtitle (“Battle with party”) but not the CTA's location or hierarchy.

## Responsive and accessible behavior

- Portrait is the primary composition; landscape must reflow without clipping the CTA or hiding secondary destinations.
- Respect device safe areas; reserve bottom inset padding so Battle is not covered by system navigation.
- Support text scaling, screen readers, keyboard focus and minimum comfortable touch targets. Do not encode state by color alone.
- Keep labels concise and stable. Avoid icon-only destinations unless an accessible name is supplied.
- The CTA must remain reachable when the screen is scrolled; prefer a fixed/sticky safe-area container rather than duplicating Battle buttons.
- Reduced-motion preference must not hide the next milestone or delay access to Battle.

## Content rules

Good milestone copy names an action and its outcome. Avoid generic copy such as “Keep grinding!”, “Your journey awaits!” or “Unlock your destiny!”. Do not fabricate urgency or claim a reward is limited-time when it is not.

## Empty, returning and edge states

- **New player:** one next lesson, clear starter identity, Battle CTA.
- **Tutorial complete, no campaign progress:** show the next campaign chapter and first card reward.
- **Mid-campaign:** resume chapter; keep normal Battle access visible.
- **No party:** keep Battle immediately available; expose Team/party formation as a contextual secondary action when the Team experience is approved.
- **Party ready:** show party status in the identity/status area; Battle CTA launches the agreed party mode.
- **Reward pending:** show a calm, dismissible indicator; do not block Battle.
- **Offline / service unavailable:** explain what cannot be loaded and preserve locally available navigation; do not claim a match can start if it cannot.

## Anti-patterns explicitly rejected

- Five equally weighted bottom tabs with Battle as one peer.
- Multiple competing “Play”, “Claim”, “Upgrade” and “Open” primary buttons.
- Full-screen chest modal on every return.
- Countdown occupying the largest visual region.
- Red notification dots on every destination.
- Forced daily login, streak-loss messaging or autoplay carousel.
- A hub that requires a menu visit before every match.

## Validation plan

Prototype in portrait at narrow and common phone widths, then landscape and tablet. Test thumb reach, safe-area behavior, text scaling, screen-reader order, focus order, and whether a first-time player can identify Battle and the next milestone without explanation. This draft contains no browser prototype or device-test claim.

## Working destination model and ownership

The five-destination model in [META-11 (#57)](https://github.com/OperationsResearchBit/Ink-Drafts/issues/57) is the current prototype-backed recommendation. It resolves the earlier label mismatch in this draft without claiming final owner approval:

- **Army:** commander identity, skill-card collection and loadout choices. Collection is not a separate persistent destination.
  - **Migration note:** the current runtime opens unit selection after three finished matches. Keep Army visible in the Hub, but preserve a truthful training/locked preview state until the owner explicitly approves changing that gate; do not hide the destination or grant new unit access by navigation alone.
- **Road:** Trophy Road milestones and ranked ladder presentation. Competitive rating remains visibly separate from account XP and campaign progress.
- **Battle:** the single persistent primary action. First-session tutorial, campaign continuation, mode entry and match start belong to this journey; the CTA label/context may change, but its position and visual priority do not.
- **Studio:** cosmetic-only painter medium, banner and line appearance preview/equip. It does not own gameplay loadouts.
- **Folio:** profile, awards, settings and account/recovery presentation. Do not expose private recovery material in public views.

Team is intentionally not a sixth dock destination in this first-pass model. The preferred treatment is contextual access from party status and the relevant Army/Battle surfaces; META-06 must define the actual entry point and party states before runtime implementation. Do not bury Team or imply it is required for solo progression.

## Open decisions

- Owner approval of the Army/Road/Studio/Folio destination mapping and contextual Team entry.
- Whether Battle opens a mode selector or defaults to the last eligible mode.
- How party readiness is represented without creating a second primary action.
- Art direction and density of the central featured area.

## Acceptance checklist

- [x] One persistent Battle CTA is the primary visual action.
- [x] Portrait-first hierarchy and one-handed reach are specified.
- [x] Secondary destinations remain subordinate.
- [x] Responsive, accessibility and empty states are covered.
- [x] A connected clickable concept prototype covers all five destinations and a first-session Battle journey; see [META-11 (#57)](https://github.com/OperationsResearchBit/Ink-Drafts/issues/57).
- [ ] Owner approves the destination mapping and Team entry treatment.
- [ ] Validate rendered layout with browser checks and representative phone devices.
