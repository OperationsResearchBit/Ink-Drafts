# GROW-07 — README, Wiki and contributor discovery audit

**Audit date:** 2027-01-02  
**Source:** Current Ink-Skirmish README and repository tree  
**Disposition:** Draft-only. Root README and public Wiki remain outside ChatGPT's write scope.

## README audit

The current README is already unusually complete for a young browser game. It includes:
- A clear first paragraph explaining the drawn attack-arrow/defense-line mechanic.
- Direct Classic and 5v5 play links near the top.
- A four-step “How to play” section and core resolution explanation.
- Reward table (win/stalemate/loss).
- Visual explanation of battle playback.
- 5v5 room/invite explanation.
- Source tree architecture notes, local run instructions, wallet persistence and deployment instructions.
- Player Wiki link and guide entry point.

### Proposed improvement (draft only)

The first paragraph can be tightened, but do not remove the useful rule detail. Suggested opening:

> **Ink Skirmish is a browser 5v5 strategy game where you draw the orders instead of picking them from a menu. Sketch an attack arrow, place a defense line, then watch both teams' plans resolve across a hand-inked map. Play Classic against bots or invite friends to a 5v5 room.**

Keep the two direct Play links immediately below. Only use “no account needed” after testing a fresh session and recovery/persistence behavior. Current README says it; audit did not independently test the live game.

### Play-link verification status

README targets:
- Classic: https://operationsresearchbit.github.io/Ink-Skirmish/
- 5v5: https://operationsresearchbit.github.io/Ink-Skirmish/5v5/

The corresponding entry files exist in the repository:
- `docs/index.html` loads `game/mode-quick.js`.
- `docs/5v5/index.html` loads `5v5/mode.js` plus lobby modules.

A web fetch of both deployed URLs failed in the current research environment. Source existence is verified; deployed HTTP status, JavaScript load, WebSocket connectivity and actual match completion are **not** verified here. Do not call the links “tested live” until a browser smoke test succeeds.

## Wiki audit

The README links the Official Game Wiki for player rules and multiplayer help, including Getting Started. The public Wiki content could not be fetched through the available GitHub interface in this pass. Existing ownership remains with Grok/public Wiki implementation.

Recommended page order:
1. **Getting Started** — two drawn orders, Ready, round result; direct Classic and 5v5 links.
2. **How a Round Resolves** — attack arrival order, approach-side blocking, capture result and win condition.
3. **5v5 Rooms and Invites** — host, team selection, invite link, bots filling seats.
4. **Progress, Wallet and Recovery** — coins/XP, recovery code, safe handling of recovery secrets.
5. **Troubleshooting** — server wake-up delay, connection failures, browser/device compatibility, restore path.

Each page should include a “last verified” date and link to authoritative source/code where appropriate. Avoid duplicating every developer architecture detail from README.

## Contributor discovery — bounded good-first-issue candidates

These are proposals, not newly opened runtime issues. Check existing Ink-Skirmish issues and owner path authorization before creating or assigning them.

### Candidate A — Play-link and deployment smoke-test checklist
- Scope: document repeatable checks for Classic and 5v5 page loads, required assets, WebSocket connect, room invite and one completed match.
- Likely paths: draft/test documentation only; no production source edit required.
- Acceptance: checklist run by a human on desktop and mobile; record browser, date, result and failures.
- Difficulty: beginner documentation/QA.

### Candidate B — README reward and terminology consistency check
- Scope: compare README reward table and terms against authoritative server rules and player Wiki.
- Likely paths: draft only until README owner assigns the public edit.
- Acceptance: every number/term source-linked; discrepancies listed, not silently rewritten.
- Difficulty: beginner documentation.

### Candidate C — Bot determinism test coverage
- Scope: add tests around seeded random input, valid spot indices and style selection for `server/bots.js`.
- Likely paths (only after explicit runtime allowlist): `server/test/bots.test.js` or existing server test runner, and `server/bots.js` only if a minimal injectable RNG change is approved.
- Acceptance: repeatable seeded tests; prove no enemy orders are read; existing server test suite passes.
- Difficulty: beginner/intermediate JavaScript; not a good-first issue if RNG injection requires architectural refactoring.

### Candidate D — Social metadata consistency check
- Scope: test that Classic and 5v5 pages expose correct OG title/description/image dimensions and that image URL resolves.
- Likely paths: test/documentation only unless owner separately authorizes metadata edits.
- Acceptance: automated or repeatable check catches missing/mismatched tags and broken image URLs.
- Difficulty: beginner/intermediate web QA.

## Contributor onboarding checklist

- Explain how to run the server locally (Node 18+ per README).
- Identify the smallest relevant subsystem and its existing tests.
- Require a reproduction or acceptance case before code changes.
- State whether a change touches client, server, storage or deployment.
- Keep one owner per runtime path and require exact path authorization.
- Never include secrets, recovery codes, Supabase service keys or real player data in issues/PRs.

## Acceptance status

README audit and proposed edit are complete. Wiki content and deployed links were not independently fetched. No README, Wiki or runtime files were changed. Good-first-issue candidates require duplicate search and owner authorization before becoming runtime tickets.
