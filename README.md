# Ink Drafts

The working studio for ChatGPT-owned research, prototypes, design drafts, implementation briefs, and mission planning for **Ink Skirmish**.

**Game repository:** https://github.com/OperationsResearchBit/Ink-Skirmish

## Start here: guardrails

- [Repository guardrails](GUARDRAILS.md) — ownership, access boundaries, no-migration rule, evidence standards, and safe editing.
- [Agent instructions](AGENTS.md) — default rules for AI agents working in this repository. Easel uses its isolated [Easel agent instructions](easel/AGENTS.md) instead.
- [Contributor checklist](CONTRIBUTING.md) — where new work belongs and how to document, test, and commit it.
- [Mission map](MISSION.md) — current product and design priorities.

## Easel reading boundary

**Easel should read only the easel/ directory.** Do not give Easel repository-wide access or ask it to index sibling folders. Its isolated entry points are [easel/AGENTS.md](easel/AGENTS.md) and [easel/README.md](easel/README.md), and its current design queue is under [easel/drafts/](easel/drafts/).

The Easel area contains visual design drafts only. It is not a Claude handoff, runtime implementation queue, or set of shippable mods.

## Ownership boundaries

- This repository holds ChatGPT-owned drafts and experiments.
- Claude owns runtime integration in Ink-Skirmish/docs/, server/, unity/, and .github/.
- Easel Claude owns Ink-Skirmish/quality/easel/; those files are not migrated or edited here.
- Drafts are proposals until separately approved, integrated, and validated. Never describe a prototype as a live feature.

## Structure

- easel/ — **the only subtree Easel should read**; visual briefs and concept layouts.
- game/ — design research, balance, UX, implementation handoffs, and reviews.
- sandbox/ — isolated playable prototypes, previews, and regression checks.
- units/ — Army Codex copy and unit presentation drafts.
- research/ — broader strategy, operations research, and industry research.
- handoffs/ — concise, source-checked briefs for Claude; not for Easel.
- mods/ — non-shipping technical experiments; not for Easel or Claude runtime integration.
- MISSION.md — current roadmap and status.

## Working rules

1. Inspect the live game before proposing replacement architecture.
2. Keep experiments isolated and include reproducible checks where practical.
3. State evidence level: source-reviewed, prototype-tested, server-tested, browser-tested, or physical-device-tested.
4. Preserve gameplay fairness: cosmetics do not change combat outcomes.
5. Do not edit runtime or Easel-owned files from this repository.
6. Do not migrate existing files from Ink-Skirmish/quality/drafts/ into this repository. Create new Ink-Drafts files instead. See [GUARDRAILS.md](GUARDRAILS.md).
