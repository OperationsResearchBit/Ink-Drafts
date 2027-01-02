# GROW-01 — Repository metadata audit

**Audit date:** 2027-01-02  
**Source:** Ink-Skirmish GitHub repository API and current README  
**Disposition:** Ready for owner settings review; no settings changed.

## Verified current state

- Repository: `OperationsResearchBit/Ink-Skirmish`
- Description: `agpl3 ` (too vague to explain the project)
- Topics: none
- License: AGPL-3.0
- Default branch: `main`
- Homepage: unset
- Stars at audit time: 0
- Created: 2026-12-15
- README currently calls it a browser 5v5 strategy game and states no download/account, Classic and 5v5 play links, bot fill, friend invite rooms and drawn attack/defense orders.

## Proposed description

`Browser 5v5 strategy game — draw attack arrows and defense lines, then play against bots or invite friends.`

This is shorter than the submitted proposal and avoids overclaiming "live multiplayer" until connection reliability is independently tested. README says bots fill empty seats and friends can join invite rooms; this does not prove uptime or match quality.

## Proposed topics

- `browser-game`
- `multiplayer`
- `strategy-game`
- `html5-game`
- `javascript`
- `web-game`
- `github-pages`
- `agpl-3-0`

**Hold:** `tactics` (broad/noisy; optional), and do not add generic `agpl` if the SPDX-specific `agpl-3-0` topic is accepted. Verify each topic is valid and not misleading before saving.

## Owner checklist

1. Open repository Settings → General.
2. Replace description with the exact proposed string (or owner-edited variant).
3. Add only the approved topics.
4. Confirm the license badge/link resolves to AGPL-3.0.
5. Reopen repository landing page in a logged-out/private browser and verify description/topics render.
6. Record the settings change date and final metadata in this ticket.

## What not to claim

- "Top 10", popularity, active player counts, retention or concurrent multiplayer.
- "No account" as a guarantee without testing fresh-browser behavior, persistence and recovery-code implications.
- That the game is mobile-friendly until touch/device testing passes.

## Acceptance status

Metadata audit and exact copy are complete. GitHub settings change remains owner-only and unperformed.
