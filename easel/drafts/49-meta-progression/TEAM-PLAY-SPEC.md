# META-06 — Team formation and skill-compatible ladder play

**Status:** Design draft v1.0 — owner review required  
**Ticket:** [Ink-Drafts #52](https://github.com/OperationsResearchBit/Ink-Drafts/issues/52)  
**Depends on:** META-01 (#47), META-05 (#51), CHAR-03 (#44)

## Product goal

Make playing with skilled teammates a meaningful part of the destination without making solo players feel excluded. Team play should reward communication, complementary choices and shared learning—not demand a fixed roster or a particular rare collection.

## Team lifecycle

1. **Find / invite:** create a party, invite by supported in-game identity, or join through an approved friend mechanism.
2. **Ready check:** each member sees the selected mode, party members and readiness. A player can leave before queue entry.
3. **Loadout review:** show each teammate's selected skill cards and relevant game-only synergies. Flag duplicates or incompatible choices with an explanation, not a hard failure unless the approved mode rules require it.
4. **Queue:** leader or agreed party action starts queueing. Display queue state and allow cancellation.
5. **Match:** preserve party identity and return path; do not expose hidden opponent information.
6. **Results:** show individual and team progress without blaming one player for a loss; offer rematch or leave.
7. **Post-match:** party returns to a stable lobby state, not a forced Home Hub detour.

## Skill compatibility

Compatibility is about loadout fit and understandable team choices, not a hidden score that labels people as “good” or “bad”.

- Explain synergy using approved card tags and public game effects.
- Distinguish complementary options from duplicate/overlapping effects.
- Allow the party to proceed with a warning when a combination is unusual but legal.
- Do not force every teammate into a prescribed role or loadout.
- Avoid automatic “best team” recommendations until the effect model and balance evidence are mature.
- Personality traits must not be used to infer real-world temperament, skill or suitability.

## Fairness and matchmaking

- A party's combined competitive rating must be defined before ranked implementation.
- Do not silently average ratings if that creates exploitable mismatches; compare candidate aggregation policies in simulation.
- Set and communicate maximum party rating spread if needed.
- Preserve a viable solo queue and do not lock core unlocks behind party-only play.
- Party-only rewards should be cosmetic or social milestones, not exclusive competitive power.
- Provide a practice/private mode where players can learn together without risking ladder rating.

## Social safety and controls

Specify invite privacy, block/mute, leave-party, report and consent behavior before social features ship. Avoid public exposure of personal contact information. No external address-book access or real-name display is assumed. Voice/chat moderation is out of scope for this design and requires a separate safety specification.

## UX states

- Empty party: clear “Invite teammate” action, but Battle remains available solo.
- One invited member pending: show expiry/decline states without repeated notification spam.
- Ready mismatch: identify who is not ready; do not start automatically.
- Loadout overlap: explain the overlap and offer optional card details.
- Queue canceled / network lost: preserve the party where possible and show truthful state.
- Member disconnect: apply an explicit reconnect/forfeit rule; do not invent a result.
- Post-match: rematch and leave are clear, with no forced social action.

## Validation and metrics

Test party creation, invite/decline, readiness, leaving, queue cancellation, disconnect, rematch and solo fallback. Evaluate party rating-gap fairness and whether synergy prompts help players understand choices. Do not measure teammate “quality” from personality labels or expose opaque social scores.

## Open decisions

1. What party sizes and modes are supported?
2. Can players queue solo and party in the same ladder?
3. What rating aggregation and spread limits are fair?
4. Are loadout conflicts advisory or mode-blocking?
5. What social safety controls and reporting path are required?

## Acceptance checklist

- [x] Party lifecycle and key failure states defined.
- [x] Loadout compatibility is explainable and non-prescriptive.
- [x] Solo progression remains viable.
- [x] Competitive rating and social safety dependencies are explicit.
- [ ] Approve party sizes, queue policy and rating aggregation.
- [ ] Validate with solo and party players.
