# Rules and assumptions — Replay Studio sandbox

**Status:** prototype assumptions; not approved production rules.

## Scope

Replay Studio is a disconnected presentation study for a fictional board-game match. It consumes a pre-authored ordered array of public replay beats and displays the board snapshot associated with the selected beat. The controller advances through those records; it does not calculate outcomes.

## Beat contract

Each beat contains:

- `id`: stable lowercase identifier.
- `type`: one of `setup`, `board`, `objective`, `score` or `recap`.
- `turn`: integer from 1 to 99.
- `visibility`: exactly `public`.
- `title`: non-empty display label, at most 72 characters.
- `summary`: non-empty player-facing description, at most 180 characters.
- `board`: 2–12 game tokens and 1–4 objective markers, each with an ID and normalized `x`/`y` coordinates from 0 to 100.
- `score` (optional): integer Azure and Amber values from 0 to 999.

The first beat must be `setup`; the final beat must be `recap`. Duplicate IDs, invalid types, hidden records, malformed coordinates and invalid scores are rejected. Data is normalized into frozen records before it reaches the controller or UI.

## Playback behavior

- The playhead is a zero-based index over validated beats.
- Manual previous/next/jump stops autoplay.
- Playback advances one beat per interval and stops on the final recap.
- Pressing Play from the final beat restarts at the first beat.
- Speed is limited to 0.75×, 1×, 1.5× and 2×.
- Replay resets and stops; the Replay button then starts playback from the beginning.
- Destroy cancels scheduled work and removes listeners.

## Board and visibility assumptions

- `azure` and `amber` are fictional game teams.
- Objective owners are `neutral`, `azure`, `amber` or `contested`.
- Coordinates are normalized illustrative board coordinates, not geographic or real-world position data.
- The sample record set contains only `visibility: "public"` entries. There is no hidden-information store or opponent-order field.
- Board markers are presentation-only. The prototype does not infer rules from distances or calculate line of sight, routes, formations or combat outcomes.

## Non-goals

No real-world instruction, doctrine, tactical sequencing, operational checklist, tactical map, route planning, real-world timing/signal/position model, authoritative game resolver, server integration, production telemetry, persistence, matchmaking, deployment or production runtime changes.
