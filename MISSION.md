# Ink Skirmish — Draft Mission Map

This is the working roadmap for ChatGPT-owned design and research. The live game remains in [Ink-Skirmish](https://github.com/OperationsResearchBit/Ink-Skirmish).

## Current P0: battlefield rendering reliability

- Review the live 2D fallback and harden its validation brief.
- Require normal WebGL and forced 2D fallback checks on the same SHA.
- Require Android/Facebook in-app-browser and packaged mobile validation before calling the blank-battlefield issue closed.
- Track null 2D context, DPR/geometry, legacy WebView compatibility, shader failure, and post-startup context loss separately.
- Latest source review: [game/LIVE-2D-FALLBACK-REVIEW.md](game/LIVE-2D-FALLBACK-REVIEW.md).

## Product mission map

1. **Minimal architecture boundaries** — preserve the existing classic-script architecture and release constraints.
2. **Codex battlefield and command loop** — make ATTACK, DEFEND, READY, order acknowledgement, and outcomes unmistakable.
3. **War Council and army customization** — improve army inspection and meaningful customization without changing combat fairness.
4. **Balance existing personalities and rosters** — require trained/new cohort simulation evidence and fairness gates.
5. **Sustainable monetization** — premium cosmetics and supporter purchases only; no paid combat power. Payment integration requires owner approval and provider/security design.
6. **Field Sandbox mode** — separate repeatable practice from Campaign progression and rewards.
7. **Ink Tides live event** — bounded community event after core mode stability.
8. **Readable bluffing systems** — counterable feints only after the 1.0 combat freeze; ordinary arrows must remain trustworthy.
9. **Async Duel** — assess durable turn state, deadlines, recovery, notifications, and abandonment rules after current mode work.

## Draft areas

- `game/`: design, source audits, balance, monetization, implementation briefs.
- `sandbox/`: prototypes and visual/interaction experiments; never assume integration.
- `units/`: Army Codex and unit presentation copy.
- `research/`: external research and applied operations-research analysis.
- `handoffs/`: implementation-ready briefs for Claude.

## Release evidence

Do not mark a release item complete from a mockup or emulation alone. Record the tested SHA and require syntax and full server suite; the 2,048-byte client-module guard where applicable; Quick Play and two-client 5v5 completion; physical-phone portrait and landscape checks; confirmation that the tested SHA is deployed; and unaided first-time-player comprehension.

## Ownership

ChatGPT owns this repository's drafts. Claude owns runtime changes in `Ink-Skirmish/docs/`, `server/`, `unity/`, and `.github/`. Easel Claude owns `Ink-Skirmish/quality/easel/`. No files are deleted from the original game repository as part of this migration.
