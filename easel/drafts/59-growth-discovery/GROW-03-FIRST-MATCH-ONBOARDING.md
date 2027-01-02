# GROW-03 — First-match onboarding audit and tutorial draft

**Audit date:** 2027-01-02  
**Scope:** Source-grounded UX proposal only; no runtime changes.

## Verified first-session messaging

The root README currently says:
1. Tap **Play now**; bots fill empty seats.
2. Read the scout's tip.
3. Draw one attack arrow and one defense line, then tap **Ready**.
4. Watch the battle at Ridge, Bridge and Village.

The README further states that attackers resolve in arrival order; defenders stop attackers only on the same approach side; in-match effects can alter blocking strength; successful attackers capture a spot; the team capturing more spots wins. The first-run tutorial must not simplify these rules into false guarantees.

The Classic entry is `docs/index.html`, which loads `game/mode-quick.js` through `game/boot.js`. The 5v5 entry is `docs/5v5/index.html`, which loads `5v5/mode.js` and lobby modules. The README says bot squads fill empty seats and invite links support 5v5 rooms.

## Proposed first-match overlay (draft copy)

**Panel 1 — Your plan is two lines**
“Draw one attack arrow to choose a spot. Draw one defense line to choose where your team holds.”

**Panel 2 — Read the scout**
“Use the scout's tip as a clue, not a promise. Your opponent may choose differently.”

**Panel 3 — Lock your orders**
“When your lines look right, tap Ready. Your orders lock for this round.”

**Panel 4 — Watch the result**
“Spots resolve in order. Matching approach sides matter for blocking. Captures decide the round.”

**Completion**
“That's the loop. Draw, ready, read the result. You can replay this guide from Help.”

This copy is deliberately conservative. Before implementation, verify the exact drawing gesture, ready-state semantics, round lifecycle and terminology against the current controls and Wiki.

## UX requirements

- Show once on first eligible match; provide **Skip** and **Replay guide**.
- Keep each panel to one idea and one short sentence.
- Highlight only the actual control being explained; do not cover the board or order drawing area.
- Support keyboard focus, Escape/Skip, visible focus rings and screen-reader announcements.
- Respect `prefers-reduced-motion`; no forced animated hand drawing.
- Avoid modal lockout if the player is already interacting.
- Distinguish Classic Quick Play from 5v5 room/lobby steps. Do not put friend-invite instructions into the solo first-match path.

## 30-second clarity test

Recruit 5–8 first-time players. Give no verbal coaching. Record:
- time to identify the attack and defense drawing actions;
- time to submit a valid order;
- number of invalid/incomplete submissions;
- whether they can explain what Ready does;
- whether they can identify why a spot was captured or blocked;
- skip rate, completion rate and replay requests.

**Initial usability thresholds (proposed, not measured):**
- 80% submit a valid first order within 60 seconds;
- 80% correctly explain attack vs defense after the guide;
- no participant believes the scout tip guarantees an outcome;
- no keyboard-only participant becomes trapped.

## Evidence gaps before runtime ticket

- Verify precise pointer/touch gestures and button labels in current deployed build.
- Test fresh visitor vs returning player behavior and persistence.
- Test Classic and 5v5 separately on desktop and touch devices.
- Check current player Wiki for any rule wording changes.

**Status:** Draft copy and test plan complete; live usability not performed.
