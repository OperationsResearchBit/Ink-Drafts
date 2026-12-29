# Agent instructions for Ink-Drafts

These instructions apply to agents working in this repository, except that Easel tasks must follow the isolated instructions in `easel/AGENTS.md` and must not load this root file.

## Before editing

1. Confirm that the repository is `OperationsResearchBit/Ink-Drafts` and inspect the current branch/head.
2. Read `GUARDRAILS.md` and the relevant folder README or mission brief.
3. Inspect relevant current source when a proposal depends on live-game behavior. Use read-only access to `Ink-Skirmish` when needed; do not edit its runtime paths.
4. Check the target directory for existing work before creating a duplicate.
5. Prefer a new, focused file. Do not rewrite or reorganize unrelated drafts.

## Non-negotiable boundaries

- Do not migrate existing files from `Ink-Skirmish/quality/drafts/` into this repository.
- Do not delete, move, rename, or bulk-reorganize existing draft files.
- Do not edit `Ink-Skirmish/docs/`, `server/`, `unity/`, or `.github/`; Claude owns those runtime paths.
- Do not edit `Ink-Skirmish/quality/easel/`; it is Easel-owned.
- Do not expand an Easel task beyond `easel/`. Follow `easel/AGENTS.md` for Easel work.
- Do not treat any prototype, source audit, or handoff as a live feature.
- Do not claim a Claude handoff was sent or assigned; only say it was prepared unless actual communication occurred.

## Draft quality

Every substantial new artifact should identify its purpose, intended audience/owner, current status, evidence/source basis, non-goals, and next validation step. Keep implementation instructions source-grounded and identify unknowns. Keep prototypes self-contained and clearly disconnected from runtime.

When writing tests, state the exact command and what they do and do not validate. Do not claim tests passed unless they were run and observed on the relevant content and commit.

## Commit safety

Before committing, inspect the complete changed-file list and confirm it contains only the intended new/approved paths. Commit a coherent, reviewable change, then verify the resulting SHA and file contents on the target branch.
