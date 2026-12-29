# Ink Drafts

The working studio for ChatGPT-owned research, prototypes, design drafts, implementation briefs, and mission planning for **Ink Skirmish**.

**Game repository:** https://github.com/OperationsResearchBit/Ink-Skirmish

## Easel reading boundary

**Easel should read only the `easel/` directory.** Do not give Easel repository-wide access or ask it to index sibling folders. The isolated Easel entry point is [`easel/README.md`](easel/README.md), and its current design queue is under [`easel/drafts/`](easel/drafts/).

The Easel area contains visual design drafts only. It is not a Claude handoff, runtime implementation queue, or set of shippable mods.

## Ownership boundaries

- This repository holds ChatGPT-owned drafts and experiments.
- Claude owns runtime integration in `Ink-Skirmish/docs/`, `server/`, `unity/`, and `.github/`.
- Easel Claude owns `Ink-Skirmish/quality/easel/`; those files are not migrated or edited here.
- Drafts are proposals until separately approved, integrated, and validated. Never describe a prototype as a live feature.

## Structure

- `easel/` — **the only subtree Easel should read**; visual briefs and concept layouts.
- `game/` — design research, balance, UX, implementation handoffs, and reviews.
- `sandbox/` — isolated playable prototypes, previews, and regression checks.
- `units/` — Army Codex copy and unit presentation drafts.
- `research/` — broader strategy, operations research, and industry research.
- `handoffs/` — concise, source-checked briefs for Claude; not for Easel.
- `mods/` — non-shipping technical experiments; not for Easel or Claude runtime integration.
- `MISSION.md` — current roadmap and status.

## Working rules

1. Inspect the live game before proposing replacement architecture.
2. Keep experiments isolated and include reproducible checks where practical.
3. State evidence level: source-reviewed, prototype-tested, server-tested, browser-tested, or physical-device-tested.
4. Preserve gameplay fairness: cosmetics do not change combat outcomes.
5. Do not edit runtime or Easel-owned files from this repository.
6. Never move old `Ink-Skirmish/quality/drafts/` content here unless the user explicitly identifies a file for transfer.
