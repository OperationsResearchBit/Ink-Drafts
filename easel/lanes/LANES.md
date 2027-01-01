# Easel topic lanes — autonomous workstreams and optional coordination

**Status:** Operating model for one to three assistant bots. The project owner may change the topic groups at any time.
**Maintainer:** ChatGPT maintains the shared lane map when acting as coordinator.
**Scope:** Easel research, design, review, prototypes, specifications and coordination documents. This charter does not grant runtime implementation permission.

## The model

Easel lanes are **topic-based workstreams**, not permanent job roles.

- A **lane** groups related tickets, decisions, source material and dependencies around one game or project area.
- A **ticket** is the unit of execution. It defines the outcome, driver, files, evidence and acceptance criteria.
- A **driver** is the bot or person doing a ticket. Any driver may research, inspect source, design, prototype, document or review as the ticket requires.
- A **coordinator** is optional. Coordination helps group related work, spot dependencies and conflicts, and consolidate status. It is not a required approval step for every ticket.

The same bot can work in different topic lanes over time. No bot is permanently assigned a research, design or review-only function.

## Shared coordination surface — Easel-2MD

**Every Easel bot may use Easel-2MD to coordinate.** Easel-2MD is the shared Markdown register at [EASEL-2.md](../EASEL-2.md), not a separate runtime product or a mandatory approval queue.

Use it to:
- Find current topic lanes, related ticket IDs, shared objectives and dependencies.
- Check who owns a ticket or file, including Ship Claude retained work and runtime boundaries.
- Read project-owner decisions, unresolved gates, handoff notes and notices for Ship Claude.
- Reference existing briefs rather than creating duplicate trackers.
- Return a concise coordination update with ticket ID, status, changed paths, commit URL, evidence, blockers and the next owner decision.

A bot may consult the register and proceed on a clear, autonomous ticket without waiting for a coordinator. ChatGPT maintains and edits the central EASEL-2 register by default; drivers should report their results for consolidation rather than editing the central register unless the owner changes that maintenance rule.

## How autonomous work operates

A bot may start and complete a self-contained ticket without waiting for a coordinator when:

1. The requested outcome and acceptance criteria are clear.
2. The ticket's read scope and exact write allowlist are clear.
3. No other driver is editing the same output file or runtime path.
4. The work does not require an unresolved owner decision or a change to another ticket's scope.

The driver should make its file ownership visible before editing when parallel work is active. It then works within the ticket, commits or hands off the deliverable as appropriate, and reports the exact files changed and evidence collected.

A missing coordinator must not block an otherwise safe, independent task. If the ticket is ambiguous, overlaps another writer, depends on an unresolved decision, or crosses the runtime boundary, pause only that affected work and resolve the issue.

## What the coordinator adds

When used, the coordinator maintains the topic map in [EASEL-2](../EASEL-2.md) and:

- Groups related ticket IDs into named topic workstreams.
- Records shared objectives, dependencies, relevant source and current status.
- Identifies duplicated effort, conflicting assumptions and shared-file collisions.
- Helps split work into independent tickets with distinct output paths.
- Reconciles results across tickets and highlights owner decisions.

The coordinator does not need to assign every ticket, approve every step, or perform every review. A bot may work autonomously on an existing, clearly scoped ticket. A coordinator can later update the shared map and consolidate its result.

**Register rule:** EASEL-2 remains the shared coordination register and is maintained by ChatGPT unless the project owner changes that rule. Autonomous drivers do not need to edit EASEL-2 to perform their ticket; they should return their result and commit link so the register can be updated when coordination is active.

## Example topic groups

These are useful starting categories, not a mandatory fixed taxonomy. Create, merge or rename lanes to fit the actual ticket clusters.

| Topic lane | Typical related work |
|---|---|
| Match networking and resolution experience | Lock-to-feedback latency, resolving-state presentation, opponent-order reveal, authoritative results and reconnect recovery. |
| Simulation and runtime performance | Solver data layout, allocation behavior, frame budgets, simulation cost and possible compute alternatives such as WASM. |
| Rendering and graphics | Ink/material shader cost, WebGL rendering paths, backend boundaries and possible WebGPU exploration. |
| Input and device experience | Pointer/touch/stylus behavior, pointer capture, cancellation, platform differences and drawing continuity. |
| Diagnostics and performance evidence | Trace scenarios, per-system timing, profiling tools, baseline captures, percentile budgets and regression evidence. |

A ticket may be relevant to more than one lane. Give it one primary lane and link the related lane/ticket rather than duplicating the ticket.

## Ticket and file ownership

Use [TASK-TEMPLATE.md](TASK-TEMPLATE.md) when a new ticket needs a written scope. Existing project tickets may be used directly when they already contain equivalent information.

A ticket should identify:
- A unique task ID, outcome and status.
- One driver accountable for the work.
- Its primary topic lane and related ticket IDs, if any.
- Exact read scope and exact write allowlist.
- Dependencies and explicit out-of-scope items.
- Deliverable and testable acceptance criteria.
- A reviewer when independent review is useful or required.

**One writer per file.** Parallel drivers may work on the same topic only when they own distinct output files. If two tickets need the same file, sequence those edits or agree on a handoff before the second driver writes.

**No implicit folder ownership.** A lane label does not grant write access to an entire folder. Only the ticket's listed paths are writable.

**No hidden scope expansion.** If the task needs another file, a new decision or a wider permission, record the change before editing it.

## Flexible workflow

There is no mandatory sequence of separate research, creation and review roles. Use the steps that the ticket actually needs:

1. Clarify the outcome and evidence needed.
2. Inspect relevant sources and prior decisions.
3. Create the research note, concept, prototype, specification or other deliverable.
4. Review independently when risk, complexity or acceptance criteria justify it.
5. Report what changed, what was verified and what remains open.

A single driver may do all of these steps. Multiple drivers may work in parallel on distinct deliverables. Review is an activity, not a separate permanent lane.

## Status and completion report

Suggested ticket statuses: `queued`, `active`, `review`, `revision`, `accepted`, `blocked`, `closed`.

At completion, the driver reports:
- Status and exact files created or changed.
- Commit SHA/link, if committed.
- Key findings or design decisions.
- Acceptance criteria met and not met.
- Tests, previews, source checks or measurements actually performed.
- Checks not performed and remaining risks.
- Any dependency or project-owner decision still needed.

Keep observed facts, interpretations, proposals and owner-approved decisions distinct. Do not claim browser, device, accessibility, performance or gameplay validation that was not performed.

## Runtime and project guardrails

All lane work is Easel-only by default. A topic lane or ticket does not authorize runtime edits.

Ship Claude retains Ink Skirmish runtime implementation and testing unless the project owner explicitly assigns a particular runtime task and EASEL-2 records its exact path allowlist, owner, validation plan and Ship coordination notice. All existing runtime ownership and no-overlapping-writers rules remain in force.

## Conflict and pause rule

If another driver is already editing a file, the source changes materially, or ownership/scope is unclear:

1. Stop editing the affected file only.
2. Preserve completed work in a separate proposal only when that does not create another collision.
3. Report the conflict and supporting evidence to the affected driver or coordinator.
4. Resume after the file owner, dependency or scope is clear.

Do not let a conflict in one ticket unnecessarily block unrelated, independently scoped tickets.
