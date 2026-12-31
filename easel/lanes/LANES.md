# Easel lanes — multi-agent operating model

**Status:** Initial operating protocol. The project owner may change lane assignments at any time.  
**Maintainer:** ChatGPT, Easel coordinator.  
**Scope:** Easel design, research, review and coordination documents only. This protocol does not grant runtime implementation permission.

## Purpose

Easel may use one to three assistant bots in parallel. Lanes define the kind of work and its handoff contract; they are not tied permanently to a model, vendor or individual bot. A bot may serve a different lane on a later task.

The aim is parallel work without duplicate drafts, conflicting edits, fragmented status or accidental runtime changes.

## The four roles

### Coordinator — ChatGPT

The coordinator is the single source-of-truth maintainer for Easel assignments and consolidation.

Responsibilities:
- Triage requests, split work into bounded tasks and assign lane drivers.
- Maintain `../EASEL-2.md`; record task IDs, owners, status, dependencies and links.
- Set read scope, exact write allowlist, deliverable and acceptance criteria before work starts.
- Resolve overlap, reconcile findings and identify owner decisions.
- Decide whether a deliverable is accepted, needs revision or is blocked.
- Prepare any Ship handoff and preserve the Ship/runtime boundary.

The coordinator is not a fourth parallel drafting lane. It can perform a lane's work when only one bot is available, but should not create a competing artifact while another driver owns that deliverable.

### Lane 1 — Scout (research and source investigation)

Mission: establish what is true, what is uncertain and what evidence is missing.

Typical work:
- Inspect current source, docs, screenshots, reports and existing design decisions.
- Map relevant code paths and identify dependencies or conflicts.
- Compare supplied proposals with repository evidence.
- Produce concise findings with source paths, commit references, evidence and open questions.

Default output: research/source-review note in the task's assigned draft folder.

Not responsible for:
- Declaring product decisions approved.
- Rewriting the canonical design specification.
- Editing runtime code unless separately and explicitly authorized in EASEL-2.

### Lane 2 — Studio (design and artifact production)

Mission: turn an accepted brief and grounded findings into a usable design deliverable.

Typical work:
- Produce visual concepts, HTML/SVG mockups, layout studies and interaction flows.
- Draft specifications, ticket proposals, copy, acceptance criteria and design documentation.
- Explore alternatives and make trade-offs explicit.

Default output: the specifically assigned design artifact(s) in the task's draft folder.

Not responsible for:
- Silently changing source facts or product rules.
- Treating its own concept as approved production design.
- Editing another driver's artifact or the central register.

### Lane 3 — Inspector (independent quality review)

Mission: challenge a deliverable before it is accepted or handed off.

Typical work:
- Check source accuracy, consistency with current rules and existing decisions.
- Review usability, mobile layouts, accessibility, visual hierarchy and edge cases.
- Check that acceptance criteria are testable and evidence supports claims.
- Report defects by severity, with file/section references and suggested corrections.

Default output: independent review note, not an unrequested rewrite of the artifact.

Not responsible for:
- Becoming a second author of the same file.
- Marking runtime behavior verified without actually running the relevant test.
- Making owner-level gameplay, balance or product decisions.

## Staffing patterns

| Available bots | Operating pattern |
|---|---|
| 1 | One bot is assigned the primary lane for the task; ChatGPT coordinates and performs a separate review pass. |
| 2 | Scout + Studio, or Studio + Inspector. ChatGPT coordinates and covers the missing function. |
| 3 | Scout + Studio + Inspector in parallel, with ChatGPT coordinating and consolidating. |

Use only the lanes needed. A small copy edit does not need three agents.

## Assignment and file ownership

Every parallel task must have a task ID and an assignment record in EASEL-2 before work begins. The assignment must identify:
- Lane and one named driver (a stable bot label such as Bot A/B/C is sufficient).
- One accountable owner for each output file.
- Exact read scope and exact write allowlist.
- Deliverable, acceptance criteria, reviewer and due/sequence dependency if relevant.
- Status: `queued`, `assigned`, `active`, `review`, `revision`, `accepted`, `blocked` or `closed`.

**One writer per file.** Different lanes may work on the same topic in parallel only when their output files are distinct. If two tasks need the same file, sequence them: first driver finishes and hands off, then the coordinator reassigns the file.

**No implicit folder ownership.** A lane assignment does not grant write access to the whole draft folder. The listed paths are the allowlist. Unlisted files are read-only unless the coordinator updates the assignment first.

**No direct register edits by lane bots.** Lane drivers return status and artifact links to the coordinator. ChatGPT alone updates EASEL-2, unless the project owner explicitly changes this rule.

**No hidden edits.** Drivers report exact files changed, commit SHA/URL, checks run and checks not run. If scope must expand, stop and ask the coordinator to update the assignment.

## Standard workflow

1. **Intake:** coordinator records the request, intended outcome and constraints.
2. **Decompose:** coordinator creates independent tasks and assigns lanes, avoiding shared-file writes.
3. **Research:** Scout establishes source facts and unknowns when needed.
4. **Create:** Studio drafts against the accepted brief and evidence.
5. **Inspect:** Inspector reviews independently against the acceptance criteria.
6. **Reconcile:** coordinator resolves comments, obtains owner decisions where required and accepts or returns the work.
7. **Handoff:** coordinator links accepted artifacts and separates design readiness from runtime readiness.
8. **Close:** coordinator records final status and any remaining validation gap.

Not every task requires every step. For example, a source audit may go Scout → Inspector → Coordinator, while a straightforward mockup may go Studio → Coordinator.

## Review and evidence standards

- Separate observed facts, interpretations, proposals and owner decisions.
- Cite exact source paths/commit IDs for repository claims.
- Label visual work as concept, exploration, review-ready or owner-approved.
- A design spec being accepted does not mean runtime implementation is complete.
- A ticket being ready does not transfer Ship ownership.
- Never claim browser, device, accessibility, performance or gameplay validation that was not performed.
- Escalate contradictory source evidence, unclear product rules and runtime ownership conflicts to the coordinator.

## Runtime boundary

All lane work is Easel-only by default. Ship Claude owns Ink Skirmish runtime implementation and testing unless the project owner explicitly assigns a particular runtime task and EASEL-2 records its exact path allowlist, owner, validation plan and Ship coordination notice. A lane label is never runtime authorization.

## Conflict and pause rule

If another bot is already editing a file, a commit changes the assumed source, or the task's write scope is unclear:
1. Stop editing the affected file.
2. Preserve completed work in a separate, uniquely named proposal only if the coordinator permits it.
3. Report the conflict and evidence.
4. Wait for coordinator reassignment or scope clarification.

## Naming convention

Use task IDs from EASEL-2 and descriptive filenames. Optional working notes may include lane labels, for example:
- `TASK-123-SCOUT-FINDINGS.md`
- `TASK-123-STUDIO-CONCEPT.html`
- `TASK-123-INSPECTOR-REVIEW.md`

Do not create multiple competing “final” documents. The coordinator identifies the canonical accepted artifact in EASEL-2.
