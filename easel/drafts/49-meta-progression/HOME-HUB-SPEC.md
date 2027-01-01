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
4. **Secondary destinations:** Campaign, Collection, Ladder and Team. Use compact navigation or grouped entry points; never give them equal visual weight to Battle.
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
│ Campaign  Collection  Team   │
│ Ladder (secondary access)    │
├──────────────────────────────┤
│                              │
│          BATTLE              │
│     [persistent bottom CTA]  │
└──────────────────────────────┘
```

This is a hierarchy sketch, not a mandate for a four-tab navigation bar. A compact secondary navigation may use a different arrangement after usability testing.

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
- **No party:** show Team as a secondary option; do not imply a party is required.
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

## Open decisions

- Exact secondary navigation model (compact bottom links, side drawer, or hub cards).
- Whether Battle opens a mode selector or defaults to the last eligible mode.
- How party readiness is represented without creating a second primary action.
- Art direction and density of the central featured area.

## Acceptance checklist

- [x] One persistent Battle CTA is the primary visual action.
- [x] Portrait-first hierarchy and one-handed reach are specified.
- [x] Secondary destinations remain subordinate.
- [x] Responsive, accessibility and empty states are covered.
- [ ] Validate with a clickable prototype and representative phone devices.
