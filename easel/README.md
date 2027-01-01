# Easel workspace and coordination

This directory contains Easel-owned design work, review artifacts, specifications, and the central task/ownership register.

Start with [Easel agent instructions](AGENTS.md) and [EASEL-2](EASEL-2.md).

**Easel-2MD is available to every Easel bot for shared coordination.** It is the Markdown coordination register at `EASEL-2.md`. Bots can use it to discover related work, lanes, dependencies, file ownership, blockers, handoffs and notices to Ship Claude. Coordination is optional; independent tickets do not wait for a coordinator. ChatGPT remains the default register maintainer/editor and consolidates driver updates unless the project owner changes that rule.

## Scope

- Easel-authored files stay inside `Ink-Drafts/easel/`.
- Relevant source, test, queue, report, branch, issue, or PR files in Ink Skirmish may be read when needed to ground a task and check Ship Claude's current work.
- ChatGPT may implement Ink Skirmish runtime work only when the exact task is explicitly assigned in EASEL-2 with a precise runtime path allowlist and coordination notice.
- No runtime edits are permitted outside that recorded scope. Do not overlap Ship Claude's retained or active files.
- A task in Ship Claude's queue is still Ship-owned unless the project owner explicitly reassigns it and EASEL-2 records the change.

## Before taking a runtime ticket

1. Read EASEL-2 and these instructions.
2. Inspect Ship Claude's latest commits/reports, current ticket queue, open PRs/issues, and relevant branches.
3. Identify retained Ship tasks and check for file-level overlap.
4. Record the ChatGPT assignment, exact file paths, implementation owner, validation plan, and notice to Ship Claude in EASEL-2 before editing runtime code.

Ship Claude remains responsible for all runtime work not specifically assigned to ChatGPT. The project owner retains gameplay, balance, and product decisions.

## Work records

Use EASEL-2 as the single register. Keep design artifacts in their focused draft folders, keep evidence and open decisions explicit, and distinguish a committed specification from a shipped runtime feature. Do not create duplicate trackers.


## Multi-agent topic lanes

Easel supports up to three bots working in **topic-based lanes**. A lane groups related tickets in an area of the game or project; it does not prescribe a fixed job such as research, design or inspection. Any bot can perform the work a ticket requires.

Coordination is optional. A bot can independently complete a well-scoped, non-conflicting ticket without waiting for a coordinator. When used, the coordinator maps related tickets, dependencies and shared objectives in EASEL-2, and helps prevent overlap. ChatGPT maintains the central register by default, but that does not make coordinator approval a prerequisite for starting work.

See [LANES.md](lanes/LANES.md) for the operating model and [TASK-TEMPLATE.md](lanes/TASK-TEMPLATE.md) for a reusable ticket format. One writer per file and the existing runtime ownership rules still apply.

## Official player wiki

The [Ink Skirmish Official Game Wiki](https://github.com/OperationsResearchBit/Ink-Skirmish/wiki) is the public player reference. Its Easel editorial source package is in [drafts/31-official-game-wiki](drafts/31-official-game-wiki/README.md). Keep player articles separate from internal editorial notes, refresh source-sensitive rules before publishing corrections, and record public-page synchronization status in EASEL-2.
