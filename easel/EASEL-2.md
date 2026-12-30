# Easel 2 — assisted ticket completion register

**Maintainer:** ChatGPT, acting in the Easel visual-design/specification lane  
**Location:** `Ink-Drafts/easel/EASEL-2.md`  
**Last updated:** 2026-12-29  
**Purpose:** One place to track Easel ticket documents and design follow-ups that ChatGPT helps author, review, or complete. This is a register, not a new backlog and not a runtime implementation queue.

## Ownership and runtime coordination

**Owner direction (2026-12-29):** ChatGPT may take on runtime implementation work when it is explicitly assigned and recorded here. Ship Claude should be notified through this register before work begins on overlapping runtime areas.

- **Easel / ChatGPT:** visual design, concept exploration, specifications, review criteria, design-ticket writing, status consolidation, and design evidence; additionally, runtime implementation tasks explicitly assigned in this register.
- **Ship Claude:** runtime implementation and testing for tasks not assigned to ChatGPT, plus any work explicitly retained by Ship Claude.
- **Project owner:** gameplay/product decisions and approvals, including unresolved balance and feature choices.

**Coordination rule:** before either agent changes runtime files, record the task, exact file/path scope, and implementation owner in this register. Do not edit the same runtime files concurrently. Ship Claude retains all unassigned runtime work; ChatGPT must not infer ownership of a runtime task merely because a design specification exists.

### Notice to Ship Claude

The project owner has expanded ChatGPT's authorization: ChatGPT may now implement runtime tasks when they are assigned in this register. Please continue your existing runtime work, but check this register for task-specific assignments and avoid overlapping files when a task is assigned to ChatGPT. No runtime task has been assigned by this notice alone.

**Guardrail conflict to resolve before runtime edits:** `easel/AGENTS.md` and `easel/README.md` still contain the older blanket prohibition on runtime work and cross-repository access. This owner update is recorded here, but those instruction files must be updated to match before ChatGPT begins modifying runtime files.

All Easel-authored coordination and design files remain inside `Ink-Drafts/easel/`. Runtime changes, when assigned, belong in the appropriate Ink Skirmish runtime repository and must be tracked here with exact scope.

## Completed Easel documentation

| Work item | What Easel completed | Artifact |
|---|---|---|
| Sliding menu and battlefield layout | Five design tickets covering landscape-first composition, Command and Radio Traffic drawers, contextual squad inspection, input priority, and playback controls. | [07 — Design tickets](drafts/07-sliding-menu-and-layout/DESIGN-TICKETS.md) |
| EAS-001 tray interaction and accessibility | Defined mid-stroke feedback, safe dismissal/cancellation, lost-pointer-capture recovery, keyboard operation, screen-reader semantics, and acceptance checks. Runtime implementation and hands-on accessibility validation remain open. | [EAS-001 — Tray specification](drafts/10-campaign-balance-and-open-items-review/EAS-001-TRAY-INTERACTION-ACCESSIBILITY-SPEC.md) |
| Unity AI art review | Five visual tickets covering desk props, battlefield map and river, fighter silhouettes, fighter-sheet cleanup, and style cohesion; code-only findings were separated for Ship. | [08 — Design tickets](drafts/08-unity-ai-art-review/DESIGN-TICKETS.md) |
| Banner and Options review | Seven tickets covering missing-price safety feedback, XP-only unlock labels, offline restoration feedback, emblem intent, mobile canvas cost, toast/state issues, and chip readability. Maintenance notes were recorded separately. | [09 — Design tickets](drafts/09-unity-ai-banner-options-review/DESIGN-TICKETS.md) |
| Banner / Options player-facing presentation | Added focused copy, visual hierarchy, and acceptance criteria for XP-only unlocks, offline-to-account restoration feedback, and chip typography/state visibility. Runtime state logic and implementation remain Ship's responsibility. | [BANNER-02 / 03 / 07 — Presentation spec](drafts/09-unity-ai-banner-options-review/BANNER-02-03-07-PRESENTATION-SPEC.md) |
| Campaign balance and open-ticket review | Recorded the supplied Chapter VI balance concern, conditional Ship handoff, Chapter V difficulty note, and status of EAS-001 through EAS-007. The proposed balance change remains unapproved. | [10 — Campaign review](drafts/10-campaign-balance-and-open-items-review/DESIGN-TICKETS.md) |
| EAS-007 Chapter VIII label collision | Wrote a focused mobile layout specification for separating “Lower Gate” and “East Redoubt” labels and counts at 568×320. | [EAS-007 — Label layout spec](drafts/10-campaign-balance-and-open-items-review/EAS-007-CHAPTER-VIII-LABEL-LAYOUT-SPEC.md) |
| EAS-002 / EAS-003 remaining presentation work | Consolidated the Chapter 1–7 result-screen review plan and three chapter-map background directions, including comparison and acceptance criteria. | [EAS-002 / EAS-003 — Review plan](drafts/10-campaign-balance-and-open-items-review/EAS-002-EAS-003-PRESENTATION-REVIEW-PLAN.md) |

## What “completed” means here

The entries above mean the Easel-side document, specification, or review plan was authored and committed. They do **not** mean that the underlying game feature, art, runtime behavior, or validation has shipped.

In particular:
- EAS-001 now has an interaction/accessibility specification; runtime implementation, keyboard-only testing, screen-reader testing, and pointer-capture validation remain open.
- EAS-007 has a proposed layout specification, but it still needs a current screenshot review and visual confirmation. Runtime repositioning, if approved, belongs to Ship Claude.
- EAS-002 has a review plan, but Chapters 1–7 result screens still need to be inspected against actual screenshots and available result states.
- EAS-003 has comparison directions, but no background direction has been selected or approved and no production art has been created.
- The Chapter VI defense change has not been approved or implemented. Any resolver changes and tests belong to Ship Claude after owner approval.

## Existing EAS campaign ticket register

The following statuses were transcribed from the supplied Unity AI review; they were not independently re-tested by the act of creating this register.

| Ticket | Reported status | Remaining decision or work |
|---|---|---|
| EAS-001 — tray | Shell accepted; Easel interaction/accessibility spec committed | Ship owns runtime implementation. Keyboard-only, screen-reader, interrupted-stroke, and lost-pointer-capture validation remain open. |
| EAS-002 — campaign | Visual accepted at 320px and landscape | Review Chapter 1–7 result screens. Chapter VI balance is a separate owner decision, not a visual acceptance item. |
| EAS-003 — art | Card art accepted | Chapter map background direction remains undecided. |
| EAS-004 — contrast | Reported done | No open item was reported. |
| EAS-005 — fog/intercept | Waiting for owner | Owner must decide sensing yes/no and intercept yes/no before Easel documents the chosen player-facing behavior. |
| EAS-006 — six-dot shelf | Reported accepted | A permanent dot ID is a prerequisite before XP or identity depends on it. Runtime identity/data work belongs to Ship. |
| EAS-007 — follow-up | One P2 item open | Chapter VIII label collision at 568×320; Easel has authored a layout specification, but visual confirmation and any runtime adjustment remain outstanding. |

## Owner decisions still pending

1. **Chapter VI balance:** approve the proposed defense `ed:[0,1,1,1]`, or retain the easier chapter and relabel its target 3/5. No balance change is authorized until the owner decides.
2. **EAS-005 sensing:** approve or reject sensing.
3. **EAS-005 intercept:** approve or reject intercept.
4. **EAS-003 map backgrounds:** select a direction after reviewing matched visual comparisons.
5. **BANNER-04 emblem intent:** determine whether the side emblems are decorative or should track the selected emblem before a definitive presentation requirement is written.

## Evidence and validation gaps

- The supplied Unity AI review reports headless Chromium checks, not physical-phone testing or a human playtest.
- The Chapter VIII collision has not been independently reproduced from a current screenshot in this Easel pass.
- Chapter 1–7 result screens still require actual screenshot review.
- Chapter map background directions remain text concepts until shown in matched visual comparisons.
- Reported balance-model counts remain distinct from a test run of the live campaign resolver.

## Operating rule for future updates

When ChatGPT helps complete another Easel ticket or design follow-up:

1. Create or update the focused artifact under `Ink-Drafts/easel/`.
2. Keep the work design-only; do not modify Ship Claude's runtime files or tests.
3. Add one row to this register with the artifact link and an accurate status.
4. Keep owner decisions and implementation dependencies visibly open until actually resolved.
5. Verify the committed artifact before reporting it as complete.

**This file is the central Easel 2 progress register.** Avoid creating another tracker or multiplying ticket IDs when an existing EAS item can be advanced with a focused specification or review artifact.
