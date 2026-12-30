# EAS-018 — Source integration note

**Status:** Source-grounded implementation guidance for Ship review; design/coordination only.  
**Design parent:** [E2-003 sensing cue study](E2-003-SENSING-CUE-STUDY.md).  
**Runtime snapshot:** Ink Skirmish main at 70459ce71e6dd6e3800cab69412be0a2275cd163.  
**Runtime owner:** Ship Claude. This note assigns no runtime path to ChatGPT.

## What the live code already provides

EAS-018 does not need a new visual subsystem. The current implementation has most of the presentation primitives:

- The battle resolver builds a timed battle/radio presentation after orders lock. Its normal battle message is sent to a team with the team-wide mates helper.
- The network module already distinguishes a single-player send from team-wide and room-wide sends. EAS-018 needs the single-player route because a signal belongs to the owner of the affected dot, not every teammate.
- Each owner's two order records are keyed atk and def and carry a server-validated spot index.
- The battle renderer records the local player's own token coordinates under battle.at[dotKey]. The draw path already has short-lived speech bubbles and a one-shot battle.said cache.
- Radio lines already support battle.radio entries with an at offset. radio-sync.js reveals those lines according to battle.clock, so pause, playback speed and Replay stay aligned.
- The existing strategy data exports VETERAN = 300; each dot stores its own XP. This lets the server decide whether the veteran wording is eligible.

The source supports an additive implementation. Do not add a new input control, hit area, enemy marker or second presentation clock.

## Recommended server-side signal construction

The visible data model suggests the following rule; Ship should confirm it against the full resolver and any local work before coding:

1. After orders are locked, inspect one human seat at a time.
2. For each of that seat's own dot orders (atk and def), read its validated spot index.
3. Check whether at least one opposing atk order targets that same spot index.
4. If so, create one event for that owned dot. Multiple enemy attackers at that spot are deduplicated into the same signal.
5. Derive the veteran wording from that seat's own wallet dot XP using the server-side VETERAN threshold. Do not accept a veteran flag or XP value from the client.

The signal is about the fact “something is near,” not about an enemy unit. It must not encode which opponent caused it, how many attacks matched, or which route they followed.

## Recipient filtering is the critical privacy boundary

The existing resolver sends a shared battle payload to teammates. Do not add a private near-cue object to that shared team payload.

Preferred shape: compute a small per-recipient cue list and deliver it only to the human seat that owns the affected dot. The network module's single-player send helper is the existing primitive; do not use the team or room broadcast helpers for this cue.

The minimum cue record needs only:
- the recipient's own dot key (atk or def);
- the battle-clock offset at which the cue should appear;
- a server-selected copy variant (standard or veteran).

No enemy ID, team, identity, count, type, direction, target coordinate, path or enemy order object belongs in this record. Do not add any of those fields “for convenience.”

The generic radio copy remains: “HQ: Your dot senses something near.” It does not name the spot or opponent. A veteran suffix may appear in the bubble; the radio line remains generic.

## Keep the bubble and radio line on the same clock

The current battle.radio timeline is the right timing model for the matching Radio line. Add the generic line as a recipient-specific timed item so it is visible in the owner's existing Radio panel when its battle-clock offset is reached.

The bubble needs a parallel owner-specific timed item keyed to that owner's dot. At draw time:
- use the existing battle.at[dotKey] coordinates for the owner's visible token;
- show the bubble only when battle.clock reaches the event's at offset;
- use the existing one-shot cache so redraws do not restart its lifetime;
- reset the cue's seen state consistently with the existing Replay behavior.

Do not use a server setTimeout to append the radio line in wall-clock time. That would drift from the existing 0.5× / 1× / 2× playback clock and from pause/Replay.

## One-bubble scheduling recommendation

The current speech renderer already displays short bubbles for battle events. A proximity cue should share that visual lane rather than creating an independent overlay.

Recommended deterministic policy for Ship to validate:
- Match the existing short speech lifetime (about 1.8 seconds) rather than inventing a persistent card.
- Keep existing immediate battle/result speech (for example Halt! and Through!) ahead of the new informational cue.
- Never draw two speech bubbles at once. If two owned dots trigger on the same playback beat, queue them in stable order: atk, then def. Multiple opposing attacks on the same own dot remain one event.
- Give each queued cue a stable per-dot cache key so a render loop cannot show it repeatedly.
- Keep the one matching Radio line in the playback timeline even if the bubble waits behind a higher-priority event.
- Replay should show the bubble again when the same beat is replayed; pause and speed changes should hold or advance it with battle.clock.

This is a proposed policy based on the current short-bubble renderer, not an approved production duration or a fixed message schema. Ship should confirm it against collision cases in the runtime and return an integrated preview for Easel review.

## Keep EAS-018 separate from EAS-024

EAS-018 must not set an ability request, grant, permission, doctrine or combat effect. The phrase “I could Rally” is copy only. Perfect Timing and Disciplined remain withheld until the later EAS-024 work is built. EAS-024's first-come-first-served and one-request-per-dot-per-battle decisions must not leak into EAS-018 as partial behavior.

## Focused tests to add

| Test | Expected |
|---|---|
| Own dot spot matches an opposing atk spot | One private cue for that dot's owner |
| Opposing atk targets a different spot | No cue |
| Opposing def targets the same spot, with no opposing atk | No cue |
| Two opposing atk orders target the same own dot spot | One event; no enemy count |
| Two own dots match on the same beat | Sequential bubbles, atk before def |
| Same team has another human owner | No cue to unrelated teammate |
| Opponent or spectator receives event | No cue |
| Own dot at 299 XP / 300 XP | Standard / veteran copy boundary |
| Renderer redraws the same frame repeatedly | One visible lifetime; no reset or duplicate line |
| Replay, pause, 0.5×, 1× and 2× | Bubble and Radio line remain synchronized |
| Halt! / Through! occurs at the same time | Existing immediate bubble keeps priority; no overlap |
| Reduced motion | Static readable bubble; no dependency on animation or haptics |

Also retain the E2-003 viewport checks: 320×568, 390×844, 568×320 and 844×390. Confirm the cue does not cover labels, order paths, tokens or the result plaque, and that no new element intercepts pointer input.

## Source snapshots checked

| File | Blob SHA | Finding |
|---|---|---|
| server/lib/resolve.js | 3c77951a7c8a17e3a199b483637a71355fd5fa8f | Current post-lock battle and radio event construction |
| server/lib/net.js | aa7d8a6d27f0c7ef91afdd97ed39394bfc030bc4 | Single-player send versus team/room broadcast |
| server/lib/orders.js | a94ba7c99ff758fc64c0fadd5fc51ee3d21726f0 | Own orders and spot index are server-validated |
| server/lib/strategy/data.js | e8abeeabd77329abf75cd52cdb37866150e64bd4 | Veteran threshold is 300 XP |
| server/lib/strategy/traits.js | 54fb0dfd0ca54bd3302162cf25b4dda053062219 | XP is stored per dot |
| docs/game/bo.js | 0cb7ea2e7d2f26e12438750cbc65369225a35706 | Own dot coordinates recorded in battle.at |
| docs/game/be.js | c3495aaa1e2046289cc711c01e9f33003c2a405f | Existing short speech bubble rendering |
| docs/game/battle.js | 9b8e75d127589f12513aa66e547932e4991def7c | Battle draw order and one-shot battle.said cache |
| docs/game/radio-sync.js | 51d55ebcd96d8f5a969f3f1a753954b2351701fa | Radio events follow battle.clock |
| docs/game/playback.js | ea64234bf5e462ec6ac4fcefe98f77f6be979aa3 | Pause, speed and Replay controls |
| docs/game/msgs.js | c38cc9abc9de2f2b179387d61d0affa7ad7320cb | Battle/radio message handling |
| docs/game/menus.js | 5c0133dc7d4fb0fe8f82952b1268f0c232e46e1e | Existing Radio panel and unread indicator |

## Evidence boundary

This is a static source integration note. No runtime, server, HUD, loader, sound or deployment file was changed. No EAS-018 code was written or tested. The suggested per-recipient event, scheduling policy and cache behavior are recommendations for Ship to confirm, not evidence that the feature is implemented.
