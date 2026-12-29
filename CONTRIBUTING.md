# Contributing to Ink-Drafts

Use this checklist for new research, design, prototype, and implementation-handoff files.

## 1. Choose the correct home

- `game/` — game design, rule analysis, UX, balance, monetization, and source-grounded integration briefs.
- `units/` — unit/Codex descriptions and presentation-only work.
- `sandbox/` — isolated prototypes and tests that are not loaded by the game.
- `research/` — broader research and evidence.
- `handoffs/` — concise work requests for the owning runtime implementer.
- `easel/` — Easel visual-design review only; follow `easel/AGENTS.md`.
- `mods/` — archived experiment only; not an official mod or release path.

Create a missing directory only when adding a real artifact to it.

## 2. New-file checklist

For every substantial addition, answer:

- What user or gameplay problem does it address?
- Who is the audience and who owns any eventual implementation?
- What current source or evidence supports it?
- What is proposed, and what remains an assumption?
- What is explicitly out of scope?
- How can the prototype or recommendation be reviewed?
- What test or evidence would make the next status change legitimate?

Keep the file narrow enough to review independently. Link related drafts rather than copying their contents.

## 3. Prototype checklist

- Keep a prototype isolated from runtime loaders and production server APIs.
- Make sample data visibly illustrative where it is not real telemetry.
- Use safe text APIs for untrusted strings.
- Include a repeatable test command when practical.
- Document browser/device limitations and reduced-motion/accessibility considerations when relevant.
- Do not use mock results as evidence of match balance, production integration, or user comprehension.

## 4. Handoff checklist

A Claude handoff should include:
- exact source paths and functions verified;
- current behavior and the observed gap;
- narrow proposed changes;
- compatibility and ownership boundaries;
- invariants that must not change;
- acceptance tests and exact test commands;
- evidence that is still missing.

A handoff is not itself an assignment or implementation. Keep Claude-owned code changes in the game repository and within Claude's runtime ownership.

## 5. Migration and cleanup

Do not migrate any existing `Ink-Skirmish/quality/drafts/` file into Ink-Drafts. Do not move, delete, or rename old files for tidiness. Cross-link existing work instead. Only an explicit user instruction naming a specific file can authorize an exception.

## 6. Commit checklist

Before commit:
- confirm repository, branch, and latest head;
- inspect the full diff / changed-file list;
- verify no unrelated or protected path is included;
- ensure links and relative paths resolve;
- distinguish what was actually tested from what is only proposed.

Use clear commit subjects such as `Add <topic> design brief`, `Add <topic> prototype checks`, or `Clarify <topic> ownership boundary`.
