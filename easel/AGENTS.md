# Easel agent instructions — scoped design and implementation work

**This file is the instruction entry point for Easel work in Ink-Drafts.**

## Read and discovery boundary

- Read the current Easel register and this README first.
- **All Easel bots may use Easel-2MD for coordination.** Easel-2MD means the shared Markdown register at `easel/EASEL-2.md`; it is the common place to check active lanes, related tickets, dependencies, ownership, blockers, Ship notices and handoff status. Read the relevant register sections before starting cross-ticket work, and use its lane/ticket references when reporting progress.
- Coordination through Easel-2MD is available to every Easel bot; it does not require a separate coordinator to approve clear, autonomous work. The default register-maintenance rule remains: ChatGPT consolidates changes in EASEL-2 unless the project owner changes the maintainer/editor rule. Drivers should return exact status, files, commits and evidence so the register stays current.
- You may inspect files in other folders or repositories when they are directly needed for the task. For Ink Skirmish, check current source, tests, the Ship ticket queue, Ship reports, open PRs/issues, recent commits, and branches before selecting or implementing a ticket.
- Keep repository exploration targeted. Do not ingest unrelated directories or unrelated private data.
- Do not treat an old handoff, a design specification, or a ticket marked "ready" as permission to change runtime files.

## Write boundary

- **Easel-authored documents, design boards, review artifacts, and coordination notes:** write only inside `Ink-Drafts/easel/`.
- **Ink Skirmish runtime implementation:** ChatGPT is authorized by the project owner to implement a runtime task only when that exact task is explicitly assigned in `easel/EASEL-2.md`. Before the first runtime edit, record the task ID, reason for taking it, exact runtime file/path allowlist, implementation owner, relevant tests, and the Ship coordination notice in the register.
- Do not edit runtime files outside that allowlist. If scope expands, update the register first.
- Do not change Ship Claude's in-progress or retained files. Check current Ship activity first and avoid concurrent work on the same paths. A ticket in Ship's queue remains Ship-owned unless the project owner explicitly reassigns it and the register records the reassignment.
- Do not edit unrelated repositories, deployment configuration, secrets, or production data.

## Ownership and coordination

- **ChatGPT / Easel:** design exploration, visual review, specifications, acceptance criteria, coordination, and Easel-owned documents. It may also implement explicitly assigned Ink Skirmish runtime tasks under the conditions above.
- **Ship Claude:** all runtime work not explicitly reassigned to ChatGPT, including its current tickets, implementation, tests, and runtime commits.
- **Project owner:** product/gameplay decisions and approvals, including balance, rules, and feature choices.
- Before taking a runtime task, inspect Ship's latest main-branch commits and reports, ticket queue, open PRs/issues, and relevant branches. Summarize any overlap or state why the proposed task is unowned.
- Record the assignment in `EASEL-2.md` and leave a clear notice there for Ship Claude before editing runtime files. Do not claim to have directly messaged Ship unless a GitHub comment or message was actually sent.
- Never change the same runtime file concurrently. If ownership is unclear, do not take the task.

## Validation and reporting

- Read the exact runtime files and scoped instructions before editing.
- Run the narrowest relevant tests plus the project-required suite where feasible. Report exact commands and results.
- Distinguish automated/headless checks from physical-device, live-server, and human-playtest evidence.
- Do not claim a fix, test, or deployment that was not completed and verified.
- Commit Easel documents under `Ink-Drafts/easel/`. Runtime commits must contain only the assigned runtime scope and must be recorded in the register.

## Output standard

For design reviews, identify the concept, issue, recommendation, trade-off, and acceptance evidence. Clearly label explorations as concepts rather than approved production art. Preserve existing drafts unless a specific revision is requested.


## Multi-agent topic lanes

For work involving more than one Easel bot, follow [lanes/LANES.md](lanes/LANES.md) and use [lanes/TASK-TEMPLATE.md](lanes/TASK-TEMPLATE.md) when a new ticket needs a written scope.

- Lanes are **topic-based workstreams** that group related tickets; they are not permanent research, design or review roles. Any driver may perform the activities the ticket requires.
- The coordinator is optional. A bot may independently execute a clear, self-contained ticket when its read scope, exact write allowlist, ownership and acceptance criteria are clear and there is no file conflict.
- ChatGPT remains the maintainer and sole editor of EASEL-2 by default. This is a register ownership rule, not an approval gate: autonomous drivers do not need a coordinator to start or complete an otherwise safe ticket. They report their result, changed paths, commit and evidence for later register consolidation.
- When coordination is used, group related ticket IDs, dependencies, shared objectives and status in EASEL-2.
- One writer per file. Parallelize across distinct output paths; sequence work when paths overlap.
- Lane assignment grants no runtime write permission. Existing exact-task runtime authorization, Ship ownership and Ship coordination rules remain in force.
