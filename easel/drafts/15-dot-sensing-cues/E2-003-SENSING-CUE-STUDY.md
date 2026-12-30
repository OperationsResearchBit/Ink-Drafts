# E2-003 — “Something is near” sensing cue study

**Status:** Three static visual treatments and a source-aligned design brief committed; design-only and not production-approved.  
**Source brief:** `quality/easel/CHATGPT-TICKETS.md` E2-003.  
**Owner-approved behavior:** [DOT-REQUESTS-RESPONSE.md](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/main/quality/easel/DOT-REQUESTS-RESPONSE.md) and [EAS-018](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/main/quality/easel/SHIP-CLAUDE-TICKETS.md).  
**Current runtime source snapshot:** Ink Skirmish `main` at `70459ce71e6dd6e3800cab69412be0a2275cd163`.  
**Implementation owner:** Ship Claude. Easel owns this study and its review criteria.

## Decision context

The original EAS-005 proposal described a faint ripple. The later owner direction is more specific: the skirmish runs itself, intercept is dropped, the march tap is removed, and the first sensing/request step is words-first. EAS-018 is now the next Ship-owned runtime ticket after EAS-017.

For EAS-018, the server decides whether an enemy is attacking the player's dot's spot. Only after orders lock does the affected player see a short “Something is near” bubble and one matching Radio Traffic line. A veteran dot at 300 XP may add “I could Rally.” The message is informational; this EAS-018 slice has no ability effect, request approval, or tap.

This board therefore explores the bubble treatment only. It does not revive the old ripple animation or the dropped intercept-stroke concept.

## Three treatments

Use [the responsive cue study board](E2-003-SENSING-CUE-STUDY.html) to compare the same message and radio row in three visual forms:

1. **Field slip — recommended.** A compact parchment speech tag with a short tail that points only to the player's own dot. It reads like a field report and is easy to distinguish from an order line.
2. **Ink whisper — compact alternative.** A smaller rounded outline close to the token. It consumes less space, but must retain the complete text and a visible shape; never reduce it to an icon or color-only pulse.
3. **Margin note — editorial alternative.** A slim paper annotation connected to the player's own dot. It best matches the journal aesthetic, but its connector must stay short and must not be mistaken for an enemy bearing.

All three keep the same words, neutral paper/ink palette, and one paired Radio Traffic line. The board's map illustration is schematic and shows only the player's own dot.

## Fixed behavior and information limits

- Trigger only from an authoritative server decision, after orders lock; no speculative client-side proximity test.
- Show the cue only to the affected player / owner. Do not show it to the opponent.
- “Near” means an enemy is attacking this player's dot's spot, per the owner-approved definition—not a generic distance radius.
- Show no enemy identity, team, type, count, path, coordinates, or direction. Do not add an enemy marker, arrow, radar sweep, bearing line, or reveal animation.
- Show at most one bubble at a time and one matching radio line. The bubble's anchor always identifies the player's own dot, never the enemy.
- Use text plus a distinct shape or border, not color alone. Keep the sentence readable at 320px.
- Reduced-motion mode is static. No pulsing, sonar ripple, movement, sound dependency, or visual countdown is required by this study.
- Do not create a button, tap target, permission setting, acknowledgement, confirm/cancel path, or march-time input.

### Veteran copy boundary

For a 300 XP veteran, the EAS-018 copy may add “I could Rally.” That line describes a possible ability; it does **not** request, authorize, grant, or execute it in this ticket. Ability permission and server grants belong to later EAS-024. Keep the two ticket scopes visually and semantically separate.

## Recommendation and trade-off

Use **Field slip** as the first prototype candidate. Its tail establishes that the player's own dot is speaking, while the neutral treatment avoids implying a faction or enemy direction. Ink whisper is the fallback if 320px testing shows the slip blocks labels or a useful part of the battlefield. Margin note is visually coherent but has the greatest risk that its connector could be misread as a bearing.

Do not settle the bubble's duration, replacement/queue policy for simultaneous events, or collision priority from this design board. Those are runtime details for Ship to define with deterministic, privacy-safe behavior and then return for review.

## Source integration follow-up

A separate [EAS-018 source integration note](EAS-018-SOURCE-INTEGRATION-NOTE.md) maps the words-only design to the current server delivery, local dot coordinates, speech-bubble cache and replay-synchronized Radio Traffic timeline. It proposes an owner-private event shape and deterministic queue behavior for Ship to review. It is not a fixed API, implementation assignment or evidence of runtime tests.

## Acceptance evidence for Ship's eventual EAS-018 implementation

- [ ] Server-only trigger; no client inference from proximity, path, or hidden enemy state.
- [ ] Trigger occurs only after orders lock and only for the affected player.
- [ ] Standard and 300 XP veteran copy match the agreed text.
- [ ] Exactly one active bubble at a time and one corresponding Radio Traffic line.
- [ ] No opponent-visible cue, enemy identity/count/type/path/coordinate/direction, marker or bearing.
- [ ] No action, button, tap, acknowledgement, grant or ability effect in EAS-018.
- [ ] Keyboard/assistive-technology announcement does not double-read the same content from the bubble and radio entry.
- [ ] 320×568 and 390×844 portrait; 568×320 and 844×390 landscape. Check bubble placement against tokens, order paths, objective labels and tray.
- [ ] Reduced-motion behavior remains static; no sound or animation is needed to understand the event.
- [ ] Report browser/headless evidence separately from physical-device testing and human playtests.

## Ownership and evidence boundary

E2-003 is a visual study, not an implementation ticket. Ship Claude retains all runtime, server-authority, payload, timing/scheduling, accessibility implementation, tests, and deployment. No runtime file was edited for this deliverable.

The board is a static HTML concept. No browser automation, screen-reader, physical-device, live-server, or human-playtest validation was performed. The design is ready for review, not approved for production.
