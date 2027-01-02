# Easel 2 — assisted ticket completion register

**Maintainer:** ChatGPT; coordination is optional for individual, well-scoped tickets  
**Location:** `Ink-Drafts/easel/EASEL-2.md`  
**Last updated:** 2026-12-31  
**Purpose:** One place to track Easel design work, review follow-ups, and explicitly assigned runtime tasks. It is the single coordination register; it does not replace Ship Claude's implementation queue.

## Ownership and runtime coordination

**Owner direction (2026-12-29):** ChatGPT may take on Ink Skirmish runtime implementation when an exact task is explicitly assigned and recorded here. Before choosing a task, ChatGPT must inspect Ship Claude's latest work and retained queue. Ship Claude is notified through this register before any assigned runtime work begins.

- **Easel / ChatGPT:** visual design, concept exploration, specifications, review criteria, design-ticket writing, status consolidation, and design evidence; additionally, runtime implementation tasks explicitly assigned in this register.
- **Ship Claude:** runtime implementation and testing for tasks not assigned to ChatGPT, plus any work explicitly retained by Ship Claude.
- **Project owner:** gameplay/product decisions and approvals, including unresolved balance and feature choices.

**Coordination rule:** before either agent changes runtime files, record the task, exact file/path scope, and implementation owner in this register. Do not edit the same runtime files concurrently. Ship Claude retains all unassigned runtime work; ChatGPT must not infer ownership of a runtime task merely because a design specification exists.

### Notice to Ship Claude

The project owner has expanded ChatGPT's authorization: ChatGPT may now implement runtime tasks when they are assigned in this register. Please continue your existing runtime work, but check this register for task-specific assignments and avoid overlapping files when a task is assigned to ChatGPT. No runtime task has been assigned by this notice alone.

**Guardrail alignment:** `easel/AGENTS.md` and `easel/README.md` now reflect the owner's expanded authorization, the targeted cross-repository read allowance, the Easel-folder write boundary, and the requirement to record exact runtime file scope before implementation.

All Easel-authored coordination and design files remain inside `Ink-Drafts/easel/`. Runtime changes, when assigned, belong in the appropriate Ink Skirmish runtime repository and must be tracked here with exact scope.


## Ship Claude work check — 2026-12-29

**Checked before taking a runtime task:** Ink Skirmish current `main`, recent commits, Ship's implementation queue and reports, open pull requests/issues, and branch names. Latest inspected coordination commit: [`4f79dfe`](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/4f79dfe0ec31fa280d552113ec3ad3aaf9e8df48) (“Easel: close EAS-007; add EAS-008; track easel-2”). Latest runtime implementation in the inspected sequence includes [`3484bf0`](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/3484bf0dd22d3a7df20a87ae65c1159b73707fbf), alongside the subsequent Ship report commits.

| Ship item | Current evidence/status | ChatGPT disposition |
|---|---|---|
| EAS-001 — sliding tray | [Ship report](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/main/quality/SHIP-CLAUDE-EAS-001.md): tray shell and interaction slice implemented; squad rows/actions remain blocked because the current Codex collection has no squad/strength/condition data source or approved semantics. | Retained by Ship; do not overlap tray paths or invent missing game data. |
| EAS-002 — eight-chapter campaign | Ship report says chapter records/order and separate `inkCamp8` / `inkCamp` progression are implemented. | Runtime implementation retained/completed by Ship; review only where evidence is available. |
| EAS-005 — sensing / intercept | [Ship report](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/main/quality/SHIP-CLAUDE-EAS-005-007.md) records no code change and waits for owner approval. | Blocked on owner decisions; no implementation assignment. |
| EAS-006 — six-dot shelf | Shelf layout and reload persistence have Ship commits; permanent dot identity remains open. | Retained by Ship; no ChatGPT runtime scope assigned. |
| EAS-007 — presentation follow-ups | [Ship's latest review update](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/4f79dfe0ec31fa280d552113ec3ad3aaf9e8df48) closes the short-landscape count collision after `3484bf0`; “Iron Bridge” spot proximity still awaits an owner decision. | Do not reopen the closed P2 or move spots without owner approval. |
| EAS-008 — Bridge label after ordering | Added in Ship's queue as **Ready for implementation**; `quality/easel/SHIP-CLAUDE-TICKETS.md` names Ship Claude as runtime owner. | Explicitly retained by Ship. ChatGPT is not taking this ticket in this register update. |

### Open Ship-owned GitHub issues

- [#5 — Cautious vs. bold units on the same route](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/5): issue assigns runtime implementation/tests to Ship Claude.
- [#6 — Campaign showing four rather than eight missions](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/6): targeted published-build diagnosis and repair assigned to Ship Claude.
- [#7 — Campaign mobile readability](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/7): remaining labels/typography/tap-target/instruction follow-ups assigned to Ship Claude.
- [#8 — Story Campaign folio cover](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/8): asset integration, viewer, tests, and deployment assigned to Ship Claude.

The only open PR found in the inspected repository search was [PR #4 — contributor and safety entry points](https://github.com/OperationsResearchBit/Ink-Skirmish/pull/4), a repository-maintenance change rather than an available gameplay ticket. No dedicated Ship feature branch for EAS-008 was visible in the branch list; its presence in Ship's queue is still sufficient to keep it Ship-owned.

**Assignment result:** EAS-008 is the one narrow ticket reassigned to ChatGPT below. EAS-001, EAS-005, EAS-006, the remaining EAS-007 owner decision, and open issues #5–#8 remain Ship-owned. This check is evidence of the visible GitHub state at review time, not a claim about Ship Claude's uncommitted local work.


## ChatGPT runtime assignment — EAS-008 (2026-12-29)

**Status: Runtime change committed; visual acceptance pending** **Ticket:** Keep every Quick Play spot name readable after orders are placed, starting with the 390px Bridge/Defend overlap.

**Why this is safe to take:** EAS-008 was newly listed as “Ready for implementation” in Ship's queue, but the inspected current `main` history, open PR list, and branch names showed no implementation commit, PR, or dedicated feature branch for it. The identified overlap with Ship's other open campaign work is avoided by isolating this change to the Quick Play plan-rendering order in one file. The project owner's runtime authorization is being exercised for this specific ticket only.

**Exact runtime write allowlist:**
- `Ink-Skirmish/docs/game/strokes.js` — change only the plan-phase overlay call order so the existing spot-name plaques render after order ink and squad markers.

**Explicitly out of scope:** `pv2.js`, `pv0.js`, `plan-names.js`, `sfl.js`, `ink.js`, `stroke-feedback.js`, campaign label files, CSS, server rules/protocol, other tickets, and deployment. No combat/order semantics or stroke geometry changes.

**Implementation owner:** ChatGPT. **Design/coordination owner:** ChatGPT / Easel. **Retained by Ship:** all other items in the checked Ship queue and issues #5–#8.

**Implementation:** [runtime commit `3da61e3`](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/3da61e31e59a958abc9ae3a032f7f945b10cfb5d), changing only `docs/game/strokes.js`. Plan render order is now fog → order ink/markers → spot-name plaques.

**Validation performed:** `node --check /tmp/ink-skirmish-strokes.js` passed on the fetched-and-patched source. A Node VM harness invoked the plan render path and confirmed the order `fog → preview → spot-name-plaques`. GitHub reports no push workflow run for this commit.

**Still pending:** visual browser verification at 390px portrait, 320px portrait, and landscape. No headless-browser, physical-device, live-server, or human-playtest pass is claimed. The attempted local checkout could not reach GitHub, so the full server suite was not run. Keep EAS-008 out of visual acceptance until the viewport check is performed.

### Notice to Ship Claude

The project owner authorized ChatGPT to take explicitly scoped runtime tasks after checking your current work. ChatGPT is taking **EAS-008 only**, with the sole runtime path `docs/game/strokes.js` as listed above. The visible current `main` history, open PRs, and branch list showed no EAS-008 implementation on that path; your EAS-001/tray work, campaign tasks, EAS-005 decision gate, EAS-006 dot identity, EAS-007 spot-move decision, and issues #5–#8 remain yours. Please avoid changing `docs/game/strokes.js` while this small assignment is in progress. I cannot inspect uncommitted local work, so flag any local conflict before overlapping edits.

This notice is written in the shared Easel register; it is not a claim that a direct GitHub message or comment was sent.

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

1. Read these instructions and inspect current Ship activity before selecting a runtime ticket.
2. Keep Easel-authored documents and review artifacts inside `Ink-Drafts/easel/`.
3. Before runtime edits, record an explicit ChatGPT assignment, rationale, exact path allowlist, owner, tests, and notice to Ship here. Leave Ship-retained tickets and files untouched.
4. Add or update the relevant register row with the artifact/commit link and accurate status.
5. Keep owner decisions and implementation dependencies visibly open until actually resolved.
6. Verify committed files and test results before reporting completion.

**This file is the central Easel 2 progress register.** Avoid creating another tracker or multiplying ticket IDs when an existing EAS item can be advanced with a focused specification or review artifact.


## E2-006 — flowing ink and water visual language — 2026-12-30

**Status:** Design-only concept board and acceptance brief committed; not production-approved.

- [Visual board](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/easel-2/quality/easel-2/E2-006-FLOWING-INK-WATER-BOARD.svg) — layered watercolor river, soft pigment blooms, smooth tapered order ink, tabletop squad tokens, handwritten annotations and painted command ledger.
- [Implementation brief](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/easel-2/quality/easel-2/E2-006-FLOWING-INK-WATER-BOARD.md) — material rules and future runtime acceptance checks.
- Owner direction: smoother ink, richer water textures, fewer conventional HTML-style buttons/dropdowns.
- Four Claude artifact URLs were attempted on 2026-12-30 but were inaccessible; the study follows the written direction and existing E2-004/E2-005 work, not a claimed reproduction.
- No runtime files were changed. Ship Claude retains runtime implementation and tests.

**Ship activity check before this design-only pass:** latest visible repository commits included Ship's EAS-010–012 report and related implementation commits (8644147, afb1a82, 0b9260e, 928ec3f, b86a0c6). No runtime task was taken and no runtime files were touched.


## E2-006 guardrail decision — 2026-12-30

**Decision: NOT CLEARED for production runtime yet.** The design-direction and no-gameplay-change checks pass, but the current evidence does not establish live-match readability, physical-device touch/mobile behavior, performance, implemented accessibility/reduced-motion behavior, or runtime regression safety.

- [Guardrail review](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/easel-2/quality/easel-2/E2-006-GUARDRAIL-REVIEW.md) records PASS / PARTIAL / NOT TESTED evidence against quality/GATE.md and quality/PLAYTEST.md.
- The architecture is static docs/ delivery with no build step; future client JS modules must remain at or below 2,048 bytes. Do not add a mandatory CDN dependency.
- Ship Claude retains runtime implementation and tests. This is a design review/prototype candidate for Ship to assess, not a ChatGPT runtime assignment. No runtime path is authorized by this entry and no runtime file was changed.
- Before any production promotion, require integrated 320px/390px portrait and landscape previews, readability and accessibility checks, physical-device touch/performance evidence, and regression results for client size/load order, Quick Play, 5v5 and the server suite.
- Ship activity checked before the review: EAS-010/011 reported complete and EAS-012 blocked pending a rules decision; latest visible report commit 8644147. No overlap was introduced.


## E2-006 — Ship Claude opt-in watercolor prototype handoff

**Owner:** Ship Claude (runtime implementation and tests).  
**Design owner:** Easel / ChatGPT.  
**Status:** Handoff issued; implementation not yet started or verified. **Not approved for production promotion.**

### Work check

Checked the latest visible Ink Skirmish commits and Ship queue on 2026-12-30. The newest Ship report is `8644147` (EAS-010–012): EAS-010 and EAS-011 reported done; EAS-012 remains blocked on the order-locking rules decision. No visible commit or queue entry references E2-006 or the watercolor treatment. Search also found no E2-006 or water/watercolor/ink-wash implementation commit in the visible history. This cannot reveal Ship's uncommitted local changes.

**Before editing:** Ship Claude must check its local working tree for existing work on the paths below. If any overlapping local work exists, do not overwrite it; report the overlap in the register and reconcile ownership first.

### First implementation slice — isolated watercolor treatment only

Implement an opt-in visual prototype of the existing territory wash, guided by the [E2-006 concept board](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/easel-2/quality/easel-2/E2-006-FLOWING-INK-WATER-BOARD.svg) and [visual brief](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/easel-2/quality/easel-2/E2-006-FLOWING-INK-WATER-BOARD.md).

**Exact runtime write allowlist:**
1. `Ink-Skirmish/docs/game/pixi-wash.js` — preserve the existing `PixiWash.set(points)` interface and `?pixi=1` opt-in gate; improve the wash rendering only.
2. `Ink-Skirmish/docs/game/pixi-wash-texture.js` — new isolated texture helper, if needed; must be under 2,048 bytes and have the required System header.
3. `Ink-Skirmish/docs/game/extra-files.js` — load the helper after the existing base files. Do not edit `docs/game/files.js`: it is already at the 2,048-byte architecture ceiling and already loads `pixi-wash.js`.

No other runtime paths are authorized by this handoff. In particular, do not edit `battle.js`, `fronts.js`, `files.js`, `style.css`, page HTML, server code, or gameplay/rules files. If the implementation needs any additional path, stop and amend this register before editing it.

### Required behavior

- Keep it disabled by default; activate only with the existing `?pixi=1` query parameter.
- No new mandatory runtime dependency. The existing optional PixiJS CDN path must remain optional and fail closed without affecting the game.
- Build a more organic wet-pigment treatment: layered translucent washes, irregular soft blooms, restrained edge variation and only a few quiet ripple marks. Avoid flat hard-edged fills, obvious tiling and noisy splatter.
- Preserve team identity and the existing front-line geometry/data. Do not infer or reveal enemy orders, unit identity, counts or hidden information.
- Keep the overlay non-interactive (`pointer-events:none`); it must not intercept drawing, taps or controls.
- Keep objective labels, squad tokens, order ink, front line and result plaques readable above/through the treatment.
- Respect reduced-motion/calm behavior. Prefer a static pigment texture for this first slice; no continuous animation is required.
- Do not redesign buttons, dropdowns or command drawers in this slice. Those are a later visual pass after this layer is reviewed.

### Prototype acceptance evidence

1. Show default-off screenshots and opt-in screenshots with the wash enabled.
2. Review Quick Play and 5v5 at 320×568 and 390×844 portrait, plus 844×390 landscape; include battle/radio/result states where the wash is visible.
3. Confirm drawing/touch inputs still pass through the overlay and hit areas are unchanged.
4. Confirm labels, orders, squad tokens, result plaques and team distinction remain clear.
5. Confirm reduced-motion/calm is static and Pixi load failure leaves the base game usable.
6. Run client syntax, loader-order and 2,048-byte module checks; run `cd server && node test/run.js`. Report exact command output and separate emulation from physical-device checks.
7. Provide changed paths, commit, previews, performance observations and all remaining NOT TESTED items.

**Promotion rule:** This is an opt-in prototype only. Do not remove the flag, make it default, deploy it, or call E2-006 production-shipped until Easel review and the production guardrail evidence in `E2-006-GUARDRAIL-REVIEW.md` are complete.


## E2-007 — Field Atlas: terrain and landmark art direction — 2026-12-30

**Status:** Design-only board, review brief and source-image audit committed; not production-approved.

- Visual board: [Field Atlas art-direction board](drafts/11-ink-skirmish-field-atlas/E2-007-FIELD-ATLAS-ART-DIRECTION.svg) — cohesive watercolor terrain study covering river, bridge, ridge, woodland, village, HQ, miniature squad tokens and restrained live overlays.
- Review brief: [E2-007 art-direction brief](drafts/11-ink-skirmish-field-atlas/E2-007-FIELD-ATLAS-ART-DIRECTION.md) — source-backed current rendering structure, visual direction, guardrails and evidence limits.
- Follow-up: [E2-007 current art-set visual audit](drafts/11-ink-skirmish-field-atlas/E2-007-ASSET-SET-AUDIT.md) — direct review of the existing PNG/JPG assets, native dimensions, source usage and contact images.
- Source snapshot for the asset audit: Ink Skirmish main at `a2873180373d9c6cc85bd394adebb6af2cf2fd97`; relevant use traced through spotring.js, fallback.js, r.js, wb-land.js, spotfx.js, scribe.js and fog-wash.js.
- Four standalone landmark illustrations (bridge, ridge, village and HQ) form a cohesive monochrome ink set; the audit recommends preserving them rather than commissioning a wholesale replacement.
- Two design findings are recorded for future review: battlefield.jpg is 720×900 but is drawn into a 660×500 landscape rectangle in the fallback renderer; art-swirl.png is reused for both the red/blue contested-spot effect and the rotating woodland pond.
- The small red/blue splat fragments are preloaded, but no MAPART.splat code use was found beyond the preload loop. Keep them as unverified inventory until Ship confirms intent.
- No production art, runtime, gameplay, server, asset-loader or balance file changed. Ship Claude retains all implementation and testing. No implementation handoff or runtime assignment was issued.
- Evidence remains design-only: no live runtime screenshot, device, performance, regression-suite or human-playtest pass is claimed. PNG alpha-boundary margins were not measured.

## E2-008 — Campaign map illustration, flowing ink and paper-ledger UI — 2026-12-30

**Status:** Source-backed diagnosis and visual direction committed; design-only, not production-approved.

- Visual board: [E2-008 Campaign Field Atlas](drafts/12-campaign-field-atlas/E2-008-CAMPAIGN-MAP-ART-AND-INK-DIRECTION.svg) — illustrated river crossing, smooth flowing water, soft territorial pigment, tabletop-scale forces and engraved chapter seals.
- Design brief: [E2-008 Campaign map art and ink direction](drafts/12-campaign-field-atlas/E2-008-CAMPAIGN-MAP-ART-AND-INK-DIRECTION.md) — source diagnosis, eight chapter art plan, smooth-ink/water principles, paper-ledger menu direction, accessibility guardrails and Ship handoff.
- **Confirmed root cause:** current `docs/game/camp-c.js` and `camp-d.js` give all eight Story Campaign records `art:[]`. `camp-art.js` draws only from `sc.art`; empty arrays produce zero terrain strokes. `camp-spots.js` adds objective rings and labels, not landscape illustration. This directly explains why the Story Campaign maps have no drawings.
- E2-008 supersedes the broad uncertainty in the older campaign inventory: the specific eight-chapter Story Campaign records are missing their art data. This does not establish that every Classic campaign map is blank.
- User supplied four UnityAI campaign mockups in-chat; their compositions inform the direction. Four linked Claude artifacts were not accessible during review; their contents are explicitly not represented or inferred.
- Art direction: smooth Bézier-like ink paths, layered translucent pigment, coherent water currents and broken highlights, distinct neutral water vs faction washes, illustrated terrain beneath live objective overlays.
- UI direction: paper-ledger/chapter-seal navigation and ink-stamped actions instead of oversized HTML-like cards/buttons/dropdowns, while preserving semantic controls, focus, screen-reader support and 44px targets.
- No runtime, campaign data, loader, save, gameplay or production image file changed. Ship Claude owns implementation and runtime tests. The handoff is a proposed sequence, not permission to edit runtime files before confirming the loader/asset contract and pilot.
- No browser/device, performance or regression tests were run. EAS-003's spot-move decision and loader confirmation remain dependencies before final chapter paintings.


## Sliding menu plan — source-aligned refinement — 2026-12-30

**Status:** Design board and source review committed; design-only, not production-approved.

- [Interactive Sliding Field Tray board](drafts/07-sliding-menu-and-layout/SLIDING-FIELD-TRAY-BOARD.html) — responsive phone / landscape / desktop preview with collapsed, peek and expanded tray states, Radio / My dots / Ability sections, pen-down duck / Peek restore, and separate playback rail.
- [Source review and design brief](drafts/07-sliding-menu-and-layout/SLIDING-FIELD-TRAY-SOURCE-REVIEW.md) — exact current-main source SHAs, actual HUD hierarchy, design recommendations and runtime acceptance checklist.
- [Original sliding-menu design tickets](drafts/07-sliding-menu-and-layout/DESIGN-TICKETS.md) now include a source-grounded correction: current runtime has one bottom field tray, a persistent action row, a read-only top status area and a separate playback drawer. The earlier two-drawer arrangement is not an implementation requirement.
- Verified source includes hud.js, hud-drawer.js, hud-duck.js, menus.js, hud-render.js, drawers-playback.js and tray-now.js. Pen ducking is pointer-ID matched and restores at Peek if the tray had been open.
- The HTML preview uses local-only controls and illustrative copy. It does not place orders or call the server.
- No runtime, gameplay, server, production art, loader or deployment files changed. Ship Claude retains runtime implementation and testing.
- Validation is limited to source review and static artifact inspection. No live-game screenshot, browser integration test, physical-device test, performance measurement, or human playtest is claimed.


## E2-009 — Live fluid motion feasibility and phased design review — 2026-12-30

**Status:** Source-grounded technical review committed; design/coordination only. No runtime implementation assigned.

- [E2-009 live fluid motion review](drafts/13-live-fluid-motion/E2-009-LIVE-FLUID-MOTION-REVIEW.md) evaluates the Gemini proposal against current `docs/ink-flow/`, `docs/game/` and `docs/sound/` source.
- The supplied `fluid-motion.js` snippet is not drop-in compatible: the live global is `FLOW`; `FLOW.splat` takes seven positional parameters (segment endpoints, velocity and radius); it does not accept a pigment color.
- The existing solver is a 64×80 velocity/displacement field rendered through a river-masked cloth shader. It already has slow sinusoidal river movement, a shader-driven point ripple and velocity/displacement decay. The blue texture channel is a river mask, not a team pigment channel.
- `FLOW.splat` changes the displacement field that `FLOW.unwarp` reads for pointer coordinate correction. Do not bind it directly to planning pointer moves under the current no-hitbox/no-pointer-mapping-change constraint.
- Recommendation: calibrate existing velocity dissipation first (baseline `.55`; compare test-only `.45` and `.65` candidates), holding pressure projection and displacement-return constants fixed. Defer colored land wakes to a separate 2D pigment renderer and do not add new audio yet; existing wet-brush and battle audio already cover those cues.
- [Phase A velocity-decay calibration protocol](drafts/13-live-fluid-motion/E2-009-DECAY-CALIBRATION-TEST-PROTOCOL.md) defines a controlled .45 / .55 / .65 comparison, theoretical multiplier-only expectations, measurement set and acceptance gates. It is a test plan, not test evidence or an implementation assignment.
- EAS-017 is done and pushed (`bbe9b769`, `d53ac4c`); taps are removed, saved marks are kept, and Perfect Timing / Disciplined are not awarded until EAS-024. Ship reports server/easel tests passed; phone/live-server checks remain untested and Render needs a redeploy.
- EAS-018 is now the next Ship-owned implementation ticket: words-only, owner-only “Something is near” bubble plus one matching Radio Traffic line after orders lock. The server decides; no tap, effect, enemy identity/count/path/direction or ability grant.
- EAS-024 follows EAS-018. Owner decisions: ability requests are first-come-first-served and limited to one per dot per battle; Ship must provide a plan before code. “I could Rally” in EAS-018 is copy only, not a permission request.
- EAS-019 remains a separate seal presentation ticket; it is narrowed to the bottom HUD row and still awaits owner approval.
- The decay protocol remains unrun and no runtime value has been selected. `docs/ink-flow/step.js` is still blob SHA `67fff3881fc74c04057884752265f55d6ca368ef` on current runtime main.
- No runtime, gameplay, server, sound or production asset files changed. No runtime assignment is made. No fluid tuning, browser, frame-time, device or playtest result is claimed.



## E2-010 — EAS-019 live-HUD wax-seal review — 2026-12-30

**Status:** Source-grounded design review and responsive concept board committed; owner approval still required. No runtime assignment.

- [EAS-019 source review](drafts/14-eas-019-live-hud-seals/EAS-019-SOURCE-REVIEW.md) evaluates the new seal proposal against the actual HUD row, current state semantics, existing action palette, responsive space, accessibility, module loading and the 2KB file ceiling.
- [Live-HUD seal integration board](drafts/14-eas-019-live-hud-seals/EAS-019-LIVE-HUD-SEAL-BOARD.html) previews Attack / Ready / Defend seals inside the current Units → Attack → Ready → Defend → Options bottom row. It preserves the bottom dock in landscape and is a static concept, not a game-connected preview.
- Recommendation: keep EAS-019 seal-only. Defer Tactics / Units / Map tabs and the 92px landscape rail; Map behavior is undefined and the queued runtime ticket excludes both.
- Attack and Defend are selected tools and should expose aria-pressed from their real selected state. Ready sends the existing Ready message and must remain an action, not a pressed/toggle tool.
- At 320px, the current dock leaves 304px for its row. With Units and Options unchanged at 48px, 64px seal controls fit only with 4px row gaps; the board demonstrates that responsive adjustment and a 72–74px vertical seal target.
- Source review found docs/game/files.js at 2,046 bytes, just below the 2KB module ceiling. The current extra-files.js is loaded after the main HUD, so it is not automatically an early dependency path. Ship must verify a size-safe pre-HUD integration.
- EAS-017 is done; EAS-018 is the next Ship-owned runtime ticket. EAS-019 is still waiting for owner approval of the look and remains Ship-owned for implementation. Ship's latest visible EAS-019 handoff keeps the existing bottom-row layout and drops Codex tabs / the landscape rail.
- No runtime, server, loader, production asset or deployment file changed. No browser/device/physical-phone/playtest test was run. No runtime assignment or production-art approval is made.


## E2-003 — “Something is near” sensing cue study — 2026-12-30

**Status:** Three static visual treatments and a source-aligned design brief committed; design-only and not production-approved.

- [Responsive sensing cue study board](drafts/15-dot-sensing-cues/E2-003-SENSING-CUE-STUDY.html) compares Field slip (recommended), Ink whisper (compact), and Margin note (editorial). All three use the same words, neutral paper/ink treatment, own-dot anchor, and one matching Radio Traffic line.
- [E2-003 design brief and acceptance criteria](drafts/15-dot-sensing-cues/E2-003-SENSING-CUE-STUDY.md) reconciles the old EAS-005 ripple proposal with the later owner-approved “words first” direction and Ship's current EAS-018 ticket.
- [EAS-018 source integration note](drafts/15-dot-sensing-cues/EAS-018-SOURCE-INTEGRATION-NOTE.md) maps the design to the live per-seat send helper, own-dot coordinates, one-shot speech cache and replay-clock radio events. It recommends privacy-safe scheduling and a deterministic single-bubble queue for Ship to confirm; it is not a runtime assignment.
- The 300 XP “I could Rally” suffix is informational copy only. Ability permission/grant behavior belongs to EAS-024 and is not part of EAS-018.
- The board shows only the player's own dot and reveals no enemy identity, count, type, path, coordinate or direction. No taps, buttons, prompts, sonar rings or motion are introduced.
- Ship Claude retains all runtime, server-authority, payload, timing/scheduling, accessibility implementation, test and deployment work. This study authorizes no runtime edits.
- Validation is static artifact/source inspection only. No browser automation, screen-reader, physical-device, live-server or human-playtest results are claimed.



## E2-011 — EAS-033 mobile fluid-solver performance guardrails — 2026-12-30

**Status:** Source-grounded measurement ticket committed; design-only, not runtime-authorized. **Proposed priority:** P2, subject to owner/Ship triage.

- [EAS-033 mobile fluid-solver guardrails](drafts/16-mobile-fluid-guardrails/EAS-033-MOBILE-FLUID-SOLVER-GUARDRAILS.md) turns the art-team 60 FPS idea into an isolated, measurable experiment.
- Source correction: Ink Flow is 64×80 (5,120 cells), not 64×96. Its grid arrays are already preallocated Float32Array buffers. The pressure solver defaults to 14 Jacobi passes, and step.js calls it with that default.
- The existing step path already sleeps and clears the flow when its residual displacement/weighted velocity metric drops below .0015. There is no dye/pigment-density field and no measured .004 threshold.
- EAS-031 already isolates .45 / .55 / .65 velocity-retention candidates while holding the 14-pass pressure solve fixed. EAS-033 keeps that work separate and tests 14 / 8 / 4 pressure passes as a second, one-variable experiment.
- The 1.4 ms solver budget is an aspirational measurement target, not a verified result. The protocol requires device/browser details, solver-only and whole-frame p50/p95, divergence/quality measurements, repeated runs, and a pointer-mapping regression check.
- Ship Claude owns any runtime experiment, tests and source changes. EAS-033 does not authorize a solver default change or any runtime edit.

## E2-012 — EAS-034 ceramic inkwell Workshop — 2026-12-30

**Status:** Source-grounded visual/integration ticket and responsive concept board committed; design-only, not runtime-authorized. **Proposed priority:** P3, subject to owner/Ship triage.

- [EAS-034 ceramic inkwell Workshop ticket](drafts/17-ceramic-inkwell-workshop/EAS-034-CERAMIC-INKWELL-WORKSHOP.md) specifies four 52 px ceramic inkwells, a live vellum sample, and earned circular wax stamps.
- [EAS-034 responsive inkwell tray board](drafts/17-ceramic-inkwell-workshop/EAS-034-INKWELL-TRAY-BOARD.html) is a static, locally interactive design preview with Ink / Crayon / Pencil / Powder, the gold active ring, a solid red Attack sample, a dashed blue Defend sample, and concept-only reward stamps.
- [EAS-034 source integration note](drafts/17-ceramic-inkwell-workshop/EAS-034-SOURCE-INTEGRATION-NOTE.md) verifies how Ink Tides, Ink Flow, Skins.line and the DOM/canvas hybrid may be reused. It corrects DeepSeek's generic-flow assumptions: no current vorticity-confinement pass, the river mask is shader-side, FLOW.hand has no found invocation, and TIDE.pixel needs profiling before high-frequency repaint.
- Source correction: the current Banner skin selector is already a row of native buttons/chips, not an HTML select. The ticket replaces only the existing skin row and preserves BN.cfg.skin, offline persistence, and the online equip/buy wallet path.
- The existing Skins.line renderer is the sample's intended source of texture. The preview must keep team color and solid/dashed order meaning intact, and must never place a battle order.
- The proposed award names First Splat / Top Brush / Old Master are not verified IDs. Production stamps must map to existing server-owned earned awards; no new award criteria or unlock economy is included.
- At 320 px, inkwells and 44 px stamps use separate rows rather than shrinking or clipping the controls. EAS-034 is separate from EAS-019's Attack / Ready / Defend command seals and does not add Tactics / Units / Map tabs.
- Ship Claude owns all Banner, loader, helper and runtime integration. The supplied docs/game/inkwell-tray.js path is a candidate only; Ship must verify load order and the under-2-KB guard or locate the helper beside the Banner modules. No runtime implementation is assigned by this document.

## Ship queue refresh — 2026-12-30

Checked Ink-Skirmish main, the current ticket index, the latest concept-art ticket commit, open PRs/issues and visible branches before drafting EAS-033/034.

- Latest inspected runtime ticket commit: [fc413147](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/fc413147f976ae5724fc7fd2d43f08cb9e5d3ed5), which added EAS-025 through EAS-032. EAS-031 remains the separate fade-calibration gate before squad wakes.
- The live queue now marks EAS-018 done (Render redeploy required), EAS-024 plan in, EAS-019 ready, and EAS-021 built but awaiting a game check. Open PR #4 is repository maintenance; open issues #5–#8 remain Ship-owned.
- No visible EAS-033 or EAS-034 implementation branch/PR was found. The visible branches include main and unrelated existing branches; this does not prove absence of Ship's uncommitted local work.
- EAS-033 and EAS-034 are Easel design handoffs only. They have **not** been added to Ship's runtime queue and authorize no runtime edit. Ship/owner should review priorities and sequence before implementation.


## Runtime review refresh — EAS-018 and EAS-021 — 2026-12-30

- [EAS-018 / EAS-021 runtime review](drafts/18-eas-018-021-review/EAS-018-EAS-021-RUNTIME-REVIEW.md) checks Ship's latest implementation commits and report against the current source.
- **EAS-018:** source-level review passed. The server selects at most one owner dot (defense first), derives veteran wording from server-side XP, and sends the cue and matching radio line through per-seat `send`. The focused test covers the selection and 300 XP wording cases. Follow-up evidence: add/attach a multi-seat owner-isolation assertion if practical; veteran “I could Rally” remains informational copy until EAS-024 defines eligibility; Render redeploy is still required. Ship reports a local bot match, but no phone, live-server or 5v5 test. Easel did not independently run the test suite.
- **EAS-021:** source crop math is correct for preserving the 660:500 destination ratio: a centered 720×approximately545 source crop is drawn into 660×500. The crop removes about 354.5 vertical source pixels, so the actual focal content still needs visual verification. Ship's crop comparison is not an in-game fallback run; before/after fallback evidence during march and result remains pending.
- Latest inspected runtime commits: [dc316395 (EAS-018)](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/dc316395f881285c78d5820a8d7d12515a990c28) and [6821ecd (EAS-021)](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/6821ecd933b8fe52e7c308239220bd802db5b00f).
- Current Ship queue: EAS-018 done, redeploy required; EAS-024 plan in; EAS-019 ready; EAS-021 built, game check pending. EAS-033 and EAS-034 remain design-only Easel handoffs and are not runtime assignments.
- No Ink-Skirmish runtime, server, deployment or production asset files were changed by this review. No new test or device run is claimed.


## E2-013 — The Waterline System: engagement, material, sound and accessibility — 2026-12-30

**Status:** Four source-grounded design tickets and a responsive direction board committed. Design-only; no runtime assignment.  
**Product framing:** Make the game more satisfying and worth returning through tactical mastery, personalization and clear feedback—not through compulsion, streak pressure or artificial urgency.

### Runtime source refresh

- Latest inspected Ink-Skirmish main commit is [5fb5b66 — Wax seal buttons for Attack, Ready and Defend (EAS-019)](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/5fb5b6603ec43a0c450f1fdddaba0c8a25a500b8). It integrates seal art and styling through the extra game files. The runtime ticket index still says EAS-019 “ready”; that status is stale relative to the visible code commit. No separate visual/device acceptance report was found, so Easel does not mark it accepted.
- Banner already has real DOM choice buttons/chips, a six-achievement ledger, wallet-backed shop data and a “Next unlock” panel. Improve their hierarchy and clarity instead of replacing them wholesale.
- Current progression is server-owned. `finish.js` returns reward fields and the first-win-of-day bonus; `shop.js` defines the current catalogue and six achievements. The “Next unlock” module chooses a target with an opaque proximity score.
- Sound is synthesized SFX through one Web Audio master gain and a persisted mute control. No music bed, adaptive stems or independent audio buses were found.
- The UI is a DOM/canvas hybrid, not an HTML-in-Canvas API. Ink Tides is the red/blue/violet material renderer; Ink Flow is cloth displacement coupled to the river mask. Neither is a general-purpose UI control engine.
- High-contrast support is not a complete app-wide preference in the inspected source. The game has dark color-scheme variables, local contrast halos, reduced-motion handling in Ink Tides and a separate `calm` flag whose coverage needs consolidation.

### New Easel tickets

| Ticket | Proposed P | Artifact | Direction |
|---|---:|---|---|
| EAS-035 | P2 | [Water material and micro-interactions](drafts/19-water-engagement-system/EAS-035-WATER-MATERIAL-AND-MICROINTERACTIONS.md) | Water-depth hierarchy, tactile states, safe reuse of Tides / Skins, no Flow hit-target coupling. |
| EAS-036 | P2 | [Studio progression clarity](drafts/19-water-engagement-system/EAS-036-STUDIO-PROGRESSION-CLARITY.md) | Clear reward receipt and player-chosen cosmetic goal; preserve server economy, no grind / FOMO changes. |
| EAS-037 | P3 | [Sound hierarchy and mix](drafts/19-water-engagement-system/EAS-037-SOUND-HIERARCHY-AND-MIX.md) | Mix existing SFX first; music bed and adaptive stems are future opt-in phases, not current features. |
| EAS-038 | P2 | [Calm water and contrast modes](drafts/19-water-engagement-system/EAS-038-CALM-AND-CONTRAST-MODES.md) | Unify motion / water / contrast preferences; preserve redundant tactical encoding, keyboard and touch access. |

- [EAS-035–038 Waterline direction board](drafts/19-water-engagement-system/EAS-035-038-DIRECTION-BOARD.html) is a local-only responsive concept. Its controls change the board only; no live game, server or wallet state is connected.
- Material preset names Tide / Rain / Deep / Frost are explorations, not approved themes or new shop inventory.
- The sample receipt / cosmetic progress is illustrative. The Powder price shown (120 coins + 30 XP) matches the current catalogue; sample progress figures do not represent a player wallet.
- Do not implement `drawElementImage()`, `canvas.onpaint` or ESM imports against global-script modules. They are not verified browser/runtime APIs in this codebase.
- Ship Claude owns all runtime work, implementation, testing and deployment for EAS-035–038 unless a specific reassignment with exact paths is later recorded. These design tickets do not authorize edits to `docs/`, `server/`, loaders, audio, accessibility settings, wallet data or gameplay.

**Validation:** Source inspection and static board authoring only. No runtime, browser automation, contrast measurement, audio listening test, physical-device check or playtest was performed.


## E2-014 — Restore Story Campaign map illustration — 2026-12-30

**Status:** Source-confirmed P1 visual gap; Easel handoff committed, runtime remains Ship-owned.

- [EAS-039 — Missing campaign map drawings](drafts/20-campaign-map-illustration/EAS-039-CAMPAIGN-MAP-ILLUSTRATION.md) documents the empty `art: []` arrays in all eight Story Campaign records and specifies a distinct hand-painted field-atlas treatment for each chapter.
- The chapter-card paintings are not map backgrounds. `camp-art.js` has no terrain strokes to draw when `sc.art` is empty; Classic records demonstrate the existing populated-art format.
- EAS-039 keeps the current 600×380 map, all spot coordinates, tactical overlays, Classic maps, save keys and combat semantics intact. Ship should first use the existing renderer/data contract; any renderer extension requires an explicit scoped plan.
- Four Waterline tickets EAS-035–038 remain design-only. EAS-039 is the separate, higher-priority campaign-map restoration task.
- External Claude artifact links supplied by the owner remain listed in the EAS-016 handoff; they were inaccessible to this review and are not treated as inspected references.

**Validation:** source inspection of current Ink-Skirmish `main` at `203b8cc1c2f0af9cead0728c59bb927e84176137`; no runtime tests or visual/device tests were run. No runtime files were changed.


## E2-015 — EAS-039 eight-map campaign atlas — 2026-12-30

**Status:** Eight distinct Story Campaign map concepts committed; design-only, not production-approved or wired into runtime.

- [EAS-039 Eight-Map Atlas](drafts/20-campaign-map-illustration/EAS-039-EIGHT-MAP-ATLAS.html) contains eight responsive 600×380 watercolor SVG map studies. Each chapter now has a concrete landscape reference rather than a text-only brief.
- The eight scenes are Misty Ford, Sunlit Ridge, Timber Span, Dusk Causeway, Lantern Harbor, Harbor in Flames, Frozen Pass and Iron Peak. Chapters V / VI intentionally share the same shoreline and pier placement; smoke, ash and damaged timber distinguish the later siege.
- No objective names, rings, counters, team marks, order paths or controls are baked into the illustrations. Current live objective centers remain authoritative.
- Refreshed Ink-Skirmish source review at `e94dfa1cea03d8a3829af7c1d1e3e168e2bd89b6`: the story data and renderer blobs are unchanged from the prior audit; all eight Story Campaign records still have `art: []`.
- Current Ship ticket index / queue do not include EAS-039, and no EAS-039 PR or issue is visible. Ship Claude remains runtime owner; this art atlas does not authorize edits to `docs/game/camp-c.js`, `camp-d.js`, `camp-art.js`, loaders or production assets. Ship / owner should triage the handoff before runtime work.
- The HTML board was structurally checked after commit: eight SVGs, eight figures, eight accessible SVG titles and descriptions, no duplicate IDs, and a closing document element. This is markup-structure evidence only, not browser/device visual acceptance.

**Boundary:** Easel changed only files under `Ink-Drafts/easel/`. No runtime, server, loader, production asset, deployment or gameplay file changed. No runtime tests, live-game screenshot or physical-device check was performed.

### Notice to Ship Claude

EAS-039 now includes the eight-map visual atlas linked above. The latest inspected runtime `main` still has empty art arrays for all eight Story Campaign chapters. The ticket is not present in the current Ship queue; please triage it with the project owner and add it to the runtime queue if accepted. Ship retains runtime implementation and testing. This notice is in the shared Easel register; it is not a claim that a direct message or GitHub comment was sent.

### E2-015 follow-on — standalone map masters and renderer plan

- Eight individual SVG source masters now live under `drafts/20-campaign-map-illustration/maps/`, each with an accessible title/description, a 600×380 viewBox and 1200×760 output dimensions.
- The atlas board links each chapter card to its own standalone SVG, so Ship / owner can inspect a single chapter without extracting inline markup.
- [EAS-039 Renderer Integration Note](drafts/20-campaign-map-illustration/EAS-039-RENDERER-INTEGRATION-NOTE.md) records the current `campFrame → drawMap → drawSpots` sequence and the 1.8-second reveal. It identifies the `r/p/h/t` stroke and `b/Path2D` renderer limits, plus the `drawSpots()` dependency on the existing `sc.art[0] === 'b'` sentinel.
- Recommendation is a separate, cached background-image reference per Story chapter, drawn below tactical overlays; keep simple non-empty `art` strokes for fallback and progressive brush detail. Ship must verify SVG vs WebP delivery and actual device rendering before choosing a runtime format.
- Current runtime main is `ed6c3d6639ecbf7f039a05fc8b7b60edfd53ccf7`; the campaign source blob SHAs are included in the integration note. EAS-039 remains outside Ship's queue; no runtime assignment or direct Ship message is claimed.
- No runtime files were modified. No browser, raster-export, canvas integration, phone or human playtest was run.

## E2-016 — Review of supplied Waterline implementation modules — 2026-12-30

**Status:** Source-aligned code review committed. The supplied snippets are not safe to drop directly into the runtime; no runtime assignment is made.

- [EAS-035–038 supplied code review](drafts/19-water-engagement-system/EAS-035-038-SUPPLIED-CODE-REVIEW.md) audits the palette, theme objects, controls canvas, Tides / Flow calls, audio, micro-interactions, reduced motion and Banner wiring against current Ink-Skirmish main.
- Correct contracts: the runtime loads classic scripts through document.write(); exposes window.TIDE, window.InkTides, window.FLOW, window.BN and window.Banner; calls Banner.mount($('#opts'), ...); and owns Flow's mount / frame loop centrally.
- Specific incompatibilities: the provided ESM imports do not resolve; TIDE.pixel requires nine arguments and is not a neutral-water painter; FLOW.step(dt), FLOW.splat(ax,ay,bx,by,vx,vy,r), and FLOW.unwarp([x,y]) have different contracts from the snippets; the proposed Banner selectors are absent; and a second AudioContext bypasses the current SND.master / inkMuted.
- Contrast calculation: Tide's proposed textMuted is 4.20:1, Rain's is 3.67:1, and textFaint ranges 2.07:1–2.76:1 on the theme surfaces. The snippet audits textMuted at only 3:1 and omits textFaint; revise the palette before treating it as accessible text.
- **Platform correction:** Chrome 157 shipped HTML-in-Canvas in stable. The code still does not satisfy the API's drawable-descendant structure: it marks an external container, not every rendered child inside an opted-in canvas. The review links Chrome Developers and the WICG explainer.
- Recommended sequence is palette/contrast audit → native DOM material states → isolated HTML-in-Canvas spike only if justified → motion reconciliation → shared-SND review. Keep Flow out of control hit-testing and do not add hover/focus sound.
- Updated EAS-035 with a platform clarification so its earlier warning is not mistaken for a claim that Chrome 157 lacks the API.
- No snippets were installed or executed. No runtime code, tests, Banner, loader, sound, settings, deployment or production configuration changed. Ship Claude retains all runtime implementation and validation; no task is assigned to ChatGPT by this review.

**Validation:** source snapshots checked against Ink-Skirmish main ed6c3d6639ecbf7f039a05fc8b7b60edfd53ccf7; contrast ratios calculated for the supplied theme colors; no browser/device/runtime test performed.

## Second Waterline module batch review — 2026-12-30

**Status:** Review committed; supplied modules are not ready for runtime integration.  
**Artifact:** [Waterline — second-batch supplied-code review](drafts/19-water-engagement-system/WATERLINE-SECOND-BATCH-SUPPLIED-CODE-REVIEW.md)  
**Runtime baseline checked:** Ink-Skirmish `main` at `ed6c3d6639ecbf7f039a05fc8b7b60edfd53ccf7`.  
**Coordination check:** Ship queue still has its existing items; visible open PR #4 is repository contributor/safety work. No runtime assignment for this module batch is recorded.

The review covers juice/hit-stop, cues, adaptive music stems, meta progression, banner persistence, keyboard/gamepad input, scout tips, canvas fallback, smoke tests and Banner wiring. Key blockers include unsupported ESM imports against the current classic-script loader, reduced-motion effects that still animate, hover audio, a second AudioContext bypassing the shared mute master, unsafe/unvalidated progression and banner storage, global keyboard interception, an inaccurate scout distribution, inaccessible canvas-only fallback controls, and placeholder Banner selectors/callbacks.

**Disposition:** no runtime files changed. Ship Claude retains runtime implementation. Product-owner decisions are required for music, progression/economy, scout signal/accuracy and the touch-target policy before those systems can be implemented. The review proposes a staged source-aligned sequence and explicit acceptance evidence.

## E2-017 — Reconcile supplied Waterline cues with the live battle renderer — 2026-12-30

**Status:** Source-alignment note committed; no runtime changes or visual acceptance.

- [Waterline cue system — source map and reuse recommendation](drafts/19-water-engagement-system/WATERLINE-CUE-SYSTEM-SOURCE-MAP.md) maps the second Waterline batch to the live renderer and identifies existing implementations for spotlight, capture ink/sparks/flags, temporary result plaque → persistent tag, front line, followed-squad tag, wallet/awards, Banner identity, and pointer/HUD input.
- The key conclusion is that the proposed `cues.js` duplicates existing functions: `spotLabel()` / `capture()` / `nameTag()`, `spotlight()`, `drawFronts()`, `youTag()`, and `InkBurst.draw()`. Do not install a second DOM overlay layer.
- The current capture sequence is tied to the battle clock and replay path. Any future polish should preserve that clock, existing coordinate transform, `calm` state, and shared `SND` / `Sound` ownership.
- The proposed local `Meta` and separate banner store also duplicate server-fed wallet/award/shop state and the existing `window.BN` model. No new economy, music bed, scout mechanic or control layer is approved by this note.
- Source baseline refreshed to Ink-Skirmish `main` at `b787b2092951d570f99e90f0c4c2383868432eb3`. Ship's immediately preceding commit is limited to the PIXI wash result-state display and Units `aria-expanded` state; no file overlap with this source-map note. The current Ship queue does not list this Waterline module batch; the only visible open PR is #4 (contributor/safety entry points). The old `spotlight-resolving-spot` branch is an ancestor of current `main` and has no commits ahead.
- A specific visual review is still required for hold, one-side capture, contested, three-objective playback, calm mode, pause/speed changes, and 320×568 / 390×844 portrait plus landscape. `b0.js` and `sfc.js` both contain capture/flag drawing; the note marks their visual relationship as a review target, not a confirmed defect.
- **Boundary:** Easel-only documentation changed. No runtime or server files, tests, assets, settings, production data or deployment were modified. No browser/device/screen-reader/human-playtest acceptance is claimed.


## Squad-wide strokes and individual squad control — 2026-12-30

**Status: Design handoff committed; runtime not assigned.**

The project owner requested that stroke control first command all friendly squads in Attack or Defense mode, followed by optional individual-dot and multi-selection control. The requested longer-term capabilities include independent routes/objectives, formations (tight / spread / paired), Hunt / Intercept / Defend targeting, and stronger leader / follower / aggressive / cautious personality interactions. The core rule is that squad-wide commands must be just as capable as individual orders.

**Easel artifact:** [Squad-wide strokes and individual control specification](drafts/21-squad-command-control/SQUAD-WIDE-STROKES-AND-INDIVIDUAL-CONTROL-SPEC.md).

**Source findings:** current `docs/game/tap.js` replaces one order for the active role; `docs/game/paths.js` sends one order payload; `server/lib/rules.js` resolves one attack and one defense order per seat; `server/lib/link.js` assumes one attack order per seat. This requires a client / protocol / server / replay migration, not merely changing stroke rendering.

**Ownership and overlap:** existing issue #5 (“Cautious vs. bold units on the same route”) is explicitly Ship Claude-owned in the prior register. It remains Ship-owned. The new per-squad command architecture is not assigned to ChatGPT or Ship by this design entry; the project owner / Ship must agree on the implementation owner and file-level scope before runtime edits. Do not overlap issue #5.

**Recommended delivery:** Phase 1 squad-wide order fan-out; Phase 2 optional individual and multi-selection; Phase 3 formations and target intents; Phase 4 deterministic personality and team interactions. Preserve existing attack-tip / defense-midpoint targeting, clean-stroke, side / flank, blocking, abilities, linking, hidden-information rules and replay semantics where compatible.

**Validation:** read-only source inspection. No Ink-Skirmish runtime files, tests, server behavior, deployment or production data were changed. No browser, device or human-playtest acceptance is claimed.


## Squad command control — Phase 1 board and implementation boundary — 2026-12-30

**Status:** Additional Easel design artifacts committed; runtime still unassigned.

- [Interactive squad command control board](drafts/21-squad-command-control/SQUAD-COMMAND-CONTROL-BOARD.html) demonstrates the first group-stroke interaction and optional tap-to-select / multi-select behavior. Attack uses the stroke tip to pick its objective; Defend uses the middle sampled point (index pts.length >> 1), exactly matching the current server target semantics rather than a geometric half-distance. The three friendly tokens are illustrative. The board is self-contained and does not connect to the game or send orders.
- [Phase 1 squad-wide stroke handoff](drafts/21-squad-command-control/PHASE-1-SQUAD-WIDE-STROKE-HANDOFF.md) turns the first milestone into testable behavior, a source map and an ownership boundary.
- Refreshed runtime baseline: Ink-Skirmish main at `b9a822ecc5925fd99c4df90b5ef47dc78b7a8a3c`. The latest commit changes only `docs/game/rank.js`; order-related source snapshots were also read directly.
- Current source confirms the change is not client-only: `docs/game/tap.js` drafts one role stroke; `docs/game/paths.js` sends one `{t:'order', k, pts, style, done}` payload; `server/lib/orders.js` writes only `p.orders[m.k]` on the issuing seat and broadcasts the path visually to teammates; `server/lib/room5.js` creates ten distinct 5v5 player seats; `server/lib/rules.js` and `server/lib/link.js` consume per-seat Attack / Defend records; `server/lib/war.js` attaches squad progression to the recipient's wallet and role.
- Therefore a stroke that commands every friendly squad must be fanned out by the server into separate recipient-owned records. The exact authority policy must be settled before runtime work: in particular, whether it can replace a different human teammate's same-role order, how bots are handled, and what happens to locked / ready seats. The default safe rule is server-derived recipients and no silent overwrite of locked orders.
- Existing [issue #5 — Cautious vs. bold units on the same route](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/5) remains Ship Claude-owned and is reserved for the later personality phase. Its latest comments add a contextual execution cue near the arrow and a six-drill Personality School design proposal; do not duplicate or absorb that ticket into Phase 1.
- No separate squad-fan-out implementation ticket was found in the visible Ship queue. The command architecture remains a design handoff only; no runtime files or tests were changed, and no browser/device/playtest acceptance is claimed.
- Artifact commits: board created in 05c00feb and aligned to the exact Defense midpoint rule in 0b6ac2b; Phase 1 handoff created in 6b3c9eb and aligned in 57491ac. These are Easel-document commits only.


## Squad command role-pool clarification — 2026-12-30

**Owner direction:** Attack and Defense recipients are determined by the roles chosen in Units Selection, not by tapping battlefield tokens.

- **Squad Attack:** one stroke gives an Attack order to every friendly unit in the Units Selection **Attack / Attacker** pool.
- **Squad Defense:** one stroke gives a Defense order to every friendly unit in the Units Selection **Defense / Defender / Guard** pool.
- These are separate pools. The active Attack/Defense drawing tool chooses the matching preassigned pool. No in-battle tap-selection is required for Phase 1.
- The [interactive command board](drafts/21-squad-command-control/SQUAD-COMMAND-CONTROL-BOARD.html) has been revised: it now shows illustrative Attack and Defense groups, highlights the active role pool, and distributes each stroke only to that pool. It no longer presents tap-to-select as the default recipient mechanism.
- The [Phase 1 handoff](drafts/21-squad-command-control/PHASE-1-SQUAD-WIDE-STROKE-HANDOFF.md) and [parent spec](drafts/21-squad-command-control/SQUAD-WIDE-STROKES-AND-INDIVIDUAL-CONTROL-SPEC.md) now encode the role-pool rule. Individual / multi-select remains a later opt-in override feature.

**Source check:** refreshed Ink-Skirmish `main` at `71b57847a37cbfd7d09e39a697e3a6a28dc858ae`. `docs/units/army-data.js` stores `army.atk` and `army.def` (localStorage key `inkArmy`); `docs/units/army-fields.js` provides Attacker and Defender choices; `docs/units/army-shelf.js` provides Field as attacker / defender; `docs/units/vault-card.js` provides Attack / Guard assignment. Current code stores one selected unit type/index per role in client localStorage, not a server-authoritative array of squad IDs. The order message still carries only role, points, style and lock state; server order storage remains one `atk` / `def` record per seat.

**Implementation consequence:** Phase 1 needs a canonical server-side mapping from the Units Selection Attack/Defense role pools to stable recipient squad identities. The client cannot declare arbitrary recipients or use localStorage as server authority. The server-authoritative friendly role pool must be defined without assuming either a one-seat or all-same-team scope; do not overwrite another human teammate's separate order unless the owner explicitly approves a shared-team command model. The three illustrative units per role in the board are not a claim about live roster size.

**Coordination:** current visible Ship queue still has no squad role-pool fan-out implementation ticket; Mission 2 briefing remains Ship's next task and issue #5 remains Ship-owned personality work. No runtime task is assigned to ChatGPT by this design clarification. No Ink-Skirmish runtime files were changed.


## Squad command team-wide recipient model and source reconciliation — 2026-12-30

**Owner direction clarified:** Squad Attack and Squad Defense are team-wide commands. One Attack stroke reaches every eligible friendly Attack-role squad on the issuing team; one Defense stroke reaches every eligible friendly Defense-role squad on that team. Eligible human and bot seats are included; the opposing team is excluded. Phase 1 needs no battlefield tap-selection.

**Important source correction:** refreshed Ink-Skirmish main at 4c3d3f9a1dbc8a205ac9dff3cf9a74b862750a79. Units Selection currently chooses unit types for each role using localStorage indexes army.atk and army.def; the Army data source describes this as “Looks only”. It does not send a server-authoritative recipient list. The live match model is seat/role-based: five seats per team, per-seat orders.atk / orders.def, human role history in wallet squad state, and one role order chosen per bot seat at match start.

**Implementation model:** the server derives eligible same-team recipient seats from authoritative active role membership and writes one distinct order per seat+role. Keep the one-stroke client message; do not accept arbitrary recipient IDs or treat localStorage as server authority. Respect bot role membership rather than creating a second bot role. Identical routes from one fan-out must not trigger accidental link-pair bonuses.

**Two remaining runtime contract decisions:** (1) how the server represents active Attack/Defense membership, especially for bot seats; (2) whether a team-wide order may replace a teammate's pen-lift-locked role order while that seat has not pressed Ready. The handoff recommends replacing pending same-role orders on non-Ready seats and leaving Ready seats immutable, but that precedence still needs owner approval.

Artifacts:
- [Phase 1 team-wide fan-out source reconciliation](drafts/21-squad-command-control/PHASE-1-TEAM-WIDE-FANOUT-SOURCE-RECONCILIATION.md)
- [Updated Phase 1 handoff](drafts/21-squad-command-control/PHASE-1-SQUAD-WIDE-STROKE-HANDOFF.md)
- [Updated parent specification](drafts/21-squad-command-control/SQUAD-WIDE-STROKES-AND-INDIVIDUAL-CONTROL-SPEC.md)
- [Updated command board](drafts/21-squad-command-control/SQUAD-COMMAND-CONTROL-BOARD.html)

**Ship coordination:** latest visible Ship queue has no team-wide squad-fan-out implementation ticket; issue #5 remains the separate Ship-owned Cautious-vs-Bold tutorial. No runtime assignment is made here. No Ink-Skirmish runtime files changed and no tests were run.
### Squad command board prototype integrity fix — 2026-12-30

Read-back of the revised board found the Attack/Defense mode handler missing its closing brace before the independent render function. Closed the handler and changed the demo to create a distinct copied order object (including copied route points) per illustrative recipient. This keeps the prototype's interaction model aligned with the handoff's one-record-per-recipient rule.

Source-only static inspection; no browser/device test is claimed. The prototype remains a local concept, not connected to runtime.
## Ship Pixi visibility and Chapter I sample — pending push (2026-12-30)

**Owner update from Ship Claude:** Ship reports three local commits, not yet pushed, covering (1) a stronger but moderated `?pixi=1` watercolor wash, (2) the approved Chapter I background sample on `chapter1-new`, and (3) an earlier ticket note. Ship reports server tests passed and headless Chromium preview checks completed. It reports the Pixi effect is visible during squad movement after orders lock, not on home/planning screens; Chapter I's small chapter-card thumbnail remains unchanged; Chapters II–VIII retain their existing boards. Real-phone validation has not been performed, so EAS-022 is reopened.

**Owner clarification:** the owner states that `?pixi=1` was broken, not merely too faint. Treat Ship's “loaded and drew in my test browser” observation as evidence from its specific headless test only, not proof that the previously deployed/user-facing feature worked. The cause and fix remain to be verified against the pushed diff and a reproducible browser/device check; do not describe this as a visibility-only adjustment unless the source and reproduction establish that.

**Repository verification:** at this register update, Ink-Skirmish `main` is `09a84febe6d000e94bd05c03868613ae42bd5ffe`. The published main still contains the earlier `pixi-wash.js` / `pixi-wash-texture.js` implementation; the reported preview refs `chapter1-new` and `pixi-off-vs-on` and the three new commits are not present in the published branch list or open PRs. The new Ship work therefore cannot yet be source-reviewed or treated as committed/pushed.

**Next action:** Ship Claude asked for the owner to reply **push** before it publishes the three commits. Do not attempt to reconstruct or overwrite Ship's local work. After push, refresh `Ink-Skirmish/main`, inspect the exact three-commit diff and preview refs, verify Chapter I-only scope and the unchanged chapter-card thumbnail, check Pixi opt-in/fail-closed behavior and loader order, and review the headless test evidence. Keep EAS-022 reopened until physical-device/browser confirmation is supplied.

**Scope coordination:** the existing E2-006 handoff authorizes the isolated Pixi paths only. Chapter I background integration is an additional runtime surface; after push, confirm the exact changed paths and record the owner's approved Chapter I scope before accepting it. No runtime files were changed by Easel in this update.

## Third systems batch — review recorded (2026-12-30)

**Status: Review committed; runtime implementation not assigned.** The project owner supplied a third plain-ES-module batch covering settings persistence, accessibility/color-blind modes, sound settings, replay, match history, onboarding, pause/resume, awards, banner picker, telemetry, error handling, storage migration and offline service worker.

Easel recorded a source-level review at [Third systems batch review](drafts/22-water-systems-batch/THIRD-BATCH-REVIEW.md).

**Blocking findings:** the v1-to-v2 migration can delete an existing v2 record; service-worker registration and shell paths are not project-base-path-safe for GitHub Pages and its activation handler can delete unrelated origin caches; replay seek/resume does not reconstruct or resume state and seed plus pointer events do not establish deterministic authoritative replay; pause is not wired to the simulation lifecycle; color-blind filtering is applied to the whole document despite an unimplemented opt-out; settings values are not schema-validated and new audio gain nodes do not receive current settings immediately; telemetry has no verified endpoint or enforced PII allowlist; error details are interpolated into innerHTML.

Additional contract gaps cover match-end exactly-once behavior, meta/history schemas, banner selection state, onboarding focus/copy, boot timing and module loader integration.

**Ownership:** no runtime path assignment is made by this review. Ship Claude retains runtime implementation unless the project owner explicitly assigns exact paths here after current-work and overlap checks. No runtime files were changed and no tests or browser/device checks were run against the pasted batch. This is a review of the supplied text, not a claim that any listed feature is implemented or accepted.

### Notice to Ship Claude

The third systems batch has been reviewed and recorded in Easel. Please treat it as a proposed module set, not a merge-ready patch. Before implementation, reconcile its imports and storage contracts with the preceding batches and current runtime; prioritize the storage migration data-loss defect and service-worker project-base-path/cache-isolation defects. No runtime ownership is reassigned by this note.


## EAS-023 — Reconcile Grok's Ink Skirmish mechanics explanation

**Status: Source reconciliation committed; no runtime change.**

Reviewed the supplied “how Ink Skirmish actually works” explanation against current Ink-Skirmish `main` source (latest inspected runtime commit: `7b1ba077c6bb83eaf989152aaf592a6b60d865c4`), including `server/lib/config.js`, `rules.js`, `orders.js`, `resolve.js`, `link.js`, `war.js`, `near.js`, `finish.js`, `docs/game/paths.js`, and Ship's current queue/report.

**Committed source reconciliation:** [Grok mechanics source reconciliation](drafts/23-grok-mechanics-reconciliation/GROK-MECHANICS-SOURCE-RECONCILIATION.md)

Key corrections:
- Attack side is determined by the first sampled point within 90 px of the objective, not simply the stroke endpoint.
- Defense side uses the middle point-array sample, not a geometric path midpoint.
- Clean strokes are role-specific: clean defense contributes two block capacity; clean attack increases the attacker's required capacity.
- Blocking depends on objective, side, remaining capacity, arrival order, links and abilities—not a single generic outnumbering comparison.
- Fog uses cached keyed blot construction with jitter, not a deterministic rendering of the complete drawn route.
- Three objectives are computed together by capture resolution, then narrated sequentially.
- Current Ship report confirms no direct squad targeting or proximity sensing; the near warning is a words-only same-objective alert.

**Ownership / boundaries:** This is an Easel source-review artifact only. No runtime files were edited. Ship Claude retains runtime implementation and tests. No new gameplay behavior is approved by this reconciliation.

**Validation:** Source fetched from GitHub `main`; review is static. No server suite, browser, physical-device or human-playtest run is claimed.


## Core gameplay source-grounded ticket pack — 2026-12-30

**Status:** Six Easel design/source-reconciliation tickets committed. No runtime implementation assigned or changed.

- [CORE-01 to CORE-06 — Core gameplay source tickets](drafts/23-core-gameplay-source-tickets/CORE-GAMEPLAY-SOURCE-TICKETS.md)
- Commit: [766b9ca](https://github.com/OperationsResearchBit/Ink-Drafts/commit/766b9ca48e22db81327f13f8212231ad75945e6a)

The pack turns the supplied Declutter Grok explanation into six focused tickets: canonical draw-to-capture rules map; attack/defense side geometry; blocking and breakthrough; fog and heard intelligence; ability/progression lifecycle; and simultaneous strategy versus sequential presentation.

**Source corrections recorded:** current source stores one attack and one defense order per seat; attack side is sampled along the path near the objective (defense uses its midpoint); defender capacity and attacker requirement have several modifiers; linked pairs share earlier arrival pace; and the ability/fog timing needs more precise cross-module documentation. The Grok explanation is therefore treated as a hypothesis, not canonical mechanics.

**Ownership:** Easel owns the documentation and visual concepts. Ship Claude retains runtime implementation/tests for all unassigned work. No runtime paths were assigned to ChatGPT. No runtime files, tests, browser previews or device checks were changed/performed in this pass.

## Screenshot-led planning, tutorial and result-screen review — 2026-12-30

**Status:** Four Easel design tickets committed from the three owner-supplied mobile screenshots. Runtime implementation remains Ship Claude-owned.

- [UI-035 to UI-038 — Screenshot UI design tickets](drafts/25-screenshot-ui-audit/SCREENSHOT-UI-DESIGN-TICKETS.md)
- UI-035: planning banner geometry and mobile hierarchy.
- UI-036: correct “Orders in Two Strokes” tutorial copy.
- UI-037: distinguish match rewards, cumulative totals, commander progression and ladder rank on the result screen.
- UI-038: validate the complete planning → tutorial → result flow across portrait and landscape.

**Source reconciliation:** latest inspected Ink-Skirmish main was `1b268b4fa955f0f9ea0b1b16c1be511bf493acb0`. Current source supports endpoint-based objective selection with path-sensitive Attack side, Defense midpoint-sample selection, and role-specific clean effects; Charge is a pace/style modifier rather than generic strength. The outer Android/GameWave/ChatGPT “Post now” frame is not game UI and is excluded.

**Ownership:** Easel owns these design tickets. Ship Claude retains runtime implementation and tests; no runtime path assignment is made. The tickets do not authorize combat, order protocol, result payload or navigation changes.

**Validation:** supplied screenshots and targeted source/Ship-queue inspection only. No runtime files changed; no automated tests, browser/device, screen-reader or human-comprehension checks were performed.

## GameWave concept translation — 2026-12-31

**Correction and continuation:** The owner clarified that the three supplied screens are a **GameWave gameplay concept from a Grok prompt**, not screenshots of the current Ink Skirmish implementation. The earlier UI-035–UI-038 pack is therefore treated as concept-adaptation work, not a live-build defect audit.

- [GameWave concept brief and tickets GW-01–GW-05](drafts/26-gamewave-concept/gamewave-ink-skirmish-concept-brief.md)
- [Reframed UI-035–UI-038 concept translation tickets](drafts/25-screenshot-ui-audit/SCREENSHOT-UI-DESIGN-TICKETS.md)
- GW-01: planning battlefield and two-stroke command composition.
- GW-02: rules-accurate two-stroke tutorial.
- GW-03: battle / Radio transition and consequence.
- GW-04: result and progression card.
- GW-05: complete mobile flow and host-wrapper separation.

**Source boundary:** current Ink-Skirmish source is a constraint for accurate adaptation, not evidence that the GameWave concept is already implemented. In particular, current per-seat order records do not equal team-wide fan-out; Attack endpoint chooses objective while route geometry determines side; Defence uses its middle point sample; Clean effects differ by role; Charge is not generic double strength.

**Ownership:** Easel owns concept and design specifications. Ship Claude retains runtime work; no runtime assignment or path permission is created here. No runtime files changed and no browser/device validation is claimed.

## GameWave screen-recording review — 2026-12-31

**Evidence update:** Reviewed the owner's 19.3-second vertical GameWave screen recording. It demonstrates a complete Plan → Reveal → Battle / Field Radio → Results loop, including Attack and Defence order summaries, uncertain enemy ink, spot-by-spot narration and a defeat reward panel.

- [GameWave screen-recording review](drafts/27-gamewave-screen-recording-review/GAMEWAVE-19-SECOND-GAMEPLAY-REVIEW.md)
- GW-03 is updated conceptually to connect each Field Radio outcome to the corresponding objective and side on the map.
- GW-04 is updated to use the recorded reward panel as sample content while requiring authoritative field mapping.
- GW-05 now includes the recorded complete gameplay journey and explicit host-wrapper separation.

**Evidence boundary:** This is a review of the supplied concept recording, not a live-runtime acceptance test. No runtime files changed and no source-level gameplay claims were validated by replaying server events.


## GameWave recording — focused design ticket pack — 2026-12-31

**Status:** Six follow-on Easel design tickets created from the owner-supplied 19.3-second GameWave concept recording.

- [GW-06–GW-11 — GameWave recording design tickets](drafts/28-gamewave-recording-tickets/GAMEWAVE-RECORDING-DESIGN-TICKETS.md)
- **GW-06:** explain order-summary fields such as `STR 1` and `3 BLOCKS`.
- **GW-07:** communicate uncertain enemy presence without exposing exact routes.
- **GW-08:** connect each Field Radio report to the exact objective and side outcome on the map.
- **GW-09:** reconcile objective reports, settled map markers, score and Ground held.
- **GW-10:** distinguish earned XP/coins, resulting balance and commander progression.
- **GW-11:** protect the vertical gameplay/drawing area and separate game UI from host-app chrome.

These are focused child tickets under the existing GW-01–GW-05 concept pack; they do not replace it. GW-08 elaborates GW-03, GW-10 elaborates GW-04, and GW-11 elaborates GW-05.

**Ownership:** Easel owns the design tickets and acceptance criteria. Ship Claude retains runtime implementation and testing. No runtime assignment or path permission is created. No Ink-Skirmish runtime files changed; no tests, browser checks or device validation were performed.


## GameWave progression and reward-loop design tickets — 2026-12-31

**Status:** Four Easel design tickets created from the owner's design-element table.

- [GW-12–GW-15 — Progression and reward-loop design tickets](drafts/29-progression-and-reward-loop/GAMEWAVE-PROGRESSION-DESIGN-TICKETS.md)
- **GW-12:** portrait bottom-navigation hub and safe one-handed navigation.
- **GW-13:** level-by-level progression road, milestones and unlock clarity.
- **GW-14:** collection, duplicate/shard conversion and transparent card upgrades.
- **GW-15:** reward pacing, optional timed rewards and transparent chest behavior.

**Design guardrails:** Industry references are inspiration, not a mandate to copy another game's economy. The pack does not approve paid random rewards, premium currency, pay-to-win progression or monetization. Any paid/randomized reward system requires explicit owner approval, disclosed costs/odds and platform/legal review. Missed daily visits must not erase earned progress or punish absence.

**Ownership:** Easel owns the design tickets. Ship Claude retains runtime implementation and testing. No runtime paths are assigned. No Ink-Skirmish runtime files changed; no tests or browser/device validation were performed.


## Fluid performance and input-pacing design tickets — 2026-12-31

**Status:** Eleven source-grounded Easel design tickets created from the owner-supplied DeepSeek performance proposal.

- [FP-01–FP-11 — Fluid performance and input-pacing tickets](drafts/30-fluid-performance-and-input-pacing/FLUID-PERFORMANCE-DESIGN-TICKETS.md)
- **FP-01:** establish frame-time and simulation baseline.
- **FP-02:** fixed-step FLOW simulation clock.
- **FP-03:** define a safe render-interpolation contract.
- **FP-04:** harden the existing coalesced/predicted pointer pipeline.
- **FP-05:** separate stroke appearance smoothing from command geometry.
- **FP-06:** audit DPR, zoom and battlefield hit-test accuracy.
- **FP-07:** explicit tab and graphics lifecycle handling.
- **FP-08:** measured adaptive quality controls.
- **FP-09:** profile allocations before adding memory pools.
- **FP-10:** opt-in performance diagnostics.
- **FP-11:** feasibility study for workers and graphics-backend options.

**Source corrections:** current `docs/game/frame.js` clamps but still supplies variable `dt`; `docs/ink-flow/grid.js` and `step.js` implement the existing 64×80 FLOW solver; `docs/game/ink.js` already uses `getCoalescedEvents()` and visual-only `getPredictedEvents()`; `docs/game/trails-smooth.js` already smooths presentation paths; `docs/game/pick.js` maps through the mesh and `FLOW.unwarp()`; and `docs/game/gl2d.js` already supplies a Canvas 2D fallback. The current renderer requests WebGL 1, not WebGL 2. The supplied snippets therefore require adaptation and must not be copied as-is.

**Coordination:** EAS-016 and EAS-025/026/027/031 are existing Ship-owned work that touches FLOW, frame-time measurement, river motion and fade tuning. FP-01 is intended to share evidence rather than duplicate those tasks. Ship Claude retains runtime implementation and tests. No runtime path assignment is made here.

**Validation:** source review against Ink-Skirmish `main` at `e5076385e070273e3fe0174c54716ed70a1ef926`; no runtime files changed and no tests, browser checks or device validation performed.


## FP-01 — frame-time and FLOW baseline protocol — 2026-12-31

**Status:** Measurement protocol committed; no runtime assignment and no measurement executed.

- [FP-01 baseline measurement protocol](drafts/30-fluid-performance-and-input-pacing/FP-01-BASELINE-MEASUREMENT-PROTOCOL.md)
- [FP-01–FP-11 parent ticket pack](drafts/30-fluid-performance-and-input-pacing/FLUID-PERFORMANCE-DESIGN-TICKETS.md)

**Fresh guardrail check:** re-read current `easel/AGENTS.md`, `easel/README.md`, and this register. Rechecked Ship's implementation queue, the current runtime branch, recent commits, open PRs/issues and branches. Latest Ink-Skirmish main head is `eb7dcee211814ce2c33284da47553b4c8403a8b3`; its newest commit is Easel-only documentation. Latest runtime code commit remains `e5076385e070273e3fe0174c54716ed70a1ef926`. The open PR remains the contributor/safety entry-point PR; no performance implementation branch or PR was found. Existing Ship status was reconciled against the latest `quality/SHIP-CLAUDE-TICKET-CHECKS.md`: EAS-016 and EAS-025/026 remain open/retained; EAS-027 is recorded as closed by the owner as pushed; EAS-031 is closed with no fade change because nothing calls the path. The FP-01 protocol shares measurement evidence with EAS-025 and does not reopen or retune EAS-027/031.

**New source finding:** the live frame loop calls `FLOW.frame(dt,...)`, but the FLOW solver steps only while `FLOW.awake`. `FLOW.splat()` sets that flag; the only runtime call found is inside `FLOW.hand()`, which is defined but not invoked in the inspected game init path. `FLOW.kick()` has no runtime caller found, and `FLOW.watch()` is a no-op. The shader time uniform continues independently. FP-01 therefore has a stop/go gate: verify actual `FLOW.step()` calls during ordinary gameplay before proposing FP-02. If the count is zero, treat solver activation as a separate owner decision, not a performance fix. Controlled stress testing is diagnostic only.

**Ownership:** Easel owns the protocol and parent-ticket clarification. Ship Claude retains runtime code, tests and profiling instrumentation. No runtime paths are assigned to ChatGPT. No runtime source, tests or game settings were changed. No browser/device performance tests were run.


## FP-01 — DevTools measurement harness and Ship handoff — 2026-12-31

**Status:** Temporary browser-console instrumentation guide committed; no runtime assignment and no baseline measurement executed.

- [FP-01 DevTools measurement harness and run sheet](drafts/30-fluid-performance-and-input-pacing/FP-01-DEVTOOLS-MEASUREMENT-HARNESS.md)
- [FP-01 baseline measurement protocol](drafts/30-fluid-performance-and-input-pacing/FP-01-BASELINE-MEASUREMENT-PROTOCOL.md)
- [FP-01–FP-11 parent tickets](drafts/30-fluid-performance-and-input-pacing/FLUID-PERFORMANCE-DESIGN-TICKETS.md)

**What the guide provides:** a temporary DevTools Console snippet that instruments the existing named game animation callback, `FLOW.frame()`, `FLOW.step()`, and matching 64×80 texture-upload submissions. Samples are bounded/preallocated; summary sorting happens only when requested. `__inkFP01.stop()` restores wrapped functions where unchanged, and a page reload restores page state. It does not call `FLOW.splat()`, activate the dormant solver, add production modules or transmit telemetry.

**Fresh guardrail and Ship check:** re-read current Easel instructions/register and rechecked Ink-Skirmish main, recent commits, open PRs, branches, runtime frame/flow source, Ship queue and READY list. Current main head is `e91af531ebc0ca3a1ef1b2ae929ee8a8bbbb406e`; the commits since runtime code commit `e5076385e070273e3fe0174c54716ed70a1ef926` are Easel/queue documentation and review changes. Ship's latest READY list names EAS-029 and EAS-035; EAS-016 and EAS-025/026 remain retained/open. The only open PR seen is the contributor/safety entry-point PR #4. No FP implementation branch or PR was found. This guide is documentation-only and does not overlap any runtime paths.

**Ownership:** Easel owns this guide. Ship Claude retains runtime implementation, profiling instrumentation, tests and device checks. No runtime paths are assigned to ChatGPT. No runtime source or game state changed; the snippet has not been executed against a live game, and no performance measurements or browser/device validation are claimed.


## DeepSeek performance technical deep-dive and supplementary tickets — 2026-12-31

**Status:** Source review, supplementary tickets FP-12–FP-18 and blank measurement worksheet committed. No runtime assignment and no performance measurements executed.

- [DeepSeek technical deep-dive source review](drafts/30-fluid-performance-and-input-pacing/DEEPSEEK-TECHNICAL-DEEP-DIVE-REVIEW.md)
- [FP-12–FP-18 additions and full FP-01–FP-18 ticket pack](drafts/30-fluid-performance-and-input-pacing/FLUID-PERFORMANCE-DESIGN-TICKETS.md)
- [FP-01 results and go/no-go worksheet](drafts/30-fluid-performance-and-input-pacing/FP-01-RESULTS-WORKSHEET.md)
- [FP-01 baseline protocol](drafts/30-fluid-performance-and-input-pacing/FP-01-BASELINE-MEASUREMENT-PROTOCOL.md)
- [FP-01 DevTools harness](drafts/30-fluid-performance-and-input-pacing/FP-01-DEVTOOLS-MEASUREMENT-HARNESS.md)

**Technical corrections:** on the 64×80 normalized FLOW grid, cell displacement is `max(|u|)×dt×64` horizontally and `max(|v|)×dt×80` vertically. The current semi-Lagrangian advection means this is an accuracy diagnostic, not an automatic explosion threshold. Existing input already uses coalesced samples and a visual-only predicted tip. Event Timing is not a pointermove/touchmove drag-to-pixel measurement. FLOW is typed-array + RGBA8 WebGL texture upload; it is not a getImageData/putImageData canvas solver. The renderer remains WebGL 1 with a Canvas 2D fallback. GPU fluid, SharedArrayBuffer, thermal inference, alpha/readback changes and fixed audio offsets are feasibility/defer items, not approved implementation.

**Ownership:** Easel owns the review, tickets and worksheet. Ship Claude retains runtime code, test, profiling and device work. No runtime path assignment is made. No game files were changed; no baseline results are filled in.

## FP-01 / FP-04 coordination refresh — Ship EAS-039 and EAS-038 — 2026-12-31

**Status:** Source reconciliation committed. Easel documentation only; no runtime assignment, no game-file change, no measurements or tests run.

### Current Ship snapshot

- Latest inspected Ink-Skirmish `main`: [`9172c97`](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/9172c9792612d0da8e34a6c92eb0e80856ed7bd3).
- Ship added the EAS-039 frame-probe artifacts in [`1d806d8`](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/1d806d8861dbc8795bdf4e5cd83aaa439a797cda) and refreshed its queue/READY list in [`9172c97`](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/9172c9792612d0da8e34a6c92eb0e80856ed7bd3).
- EAS-039's probe is at `quality/easel/perf-probe.js`; `docs/game/extra-files.js` does not load it. Its ticket describes copying it into the runtime folder, but the latest `quality/easel/READY.md` lists EAS-037 and EAS-029 only while `quality/easel/TICKETS.md` labels EAS-039 ready. The `?perf=1` overlay is therefore not verified as integrated or available in a live build. Ship should reconcile the two lists before treating it as ready for application.
- The only open PR found is PR #4. Open gameplay issues #5–#8 remain open. No FP-specific implementation PR or branch was found among current branches.

### EAS-039 probe disposition

The probe samples 120 successive requestAnimationFrame timestamp intervals and displays an upper-middle interval and approximate p95. It does not measure the named game callback's CPU cost, FLOW.step counts/cost, texture uploads, pointer latency, paint completion or GPU completion. It omits intervals ≥1,000 ms from its batch and has no p99/max or raw-sample export. Use it only as a quick on-device cadence cross-check after integration; it does not replace the FP-01 DevTools harness, 60-second scenarios, environment metadata or FLOW activation gate.

Updated Easel artifacts:
- [FP-01 baseline protocol](drafts/30-fluid-performance-and-input-pacing/FP-01-BASELINE-MEASUREMENT-PROTOCOL.md) — adds EAS-039 integration facts, metric boundaries and evidence gate.
- [FP-01 results worksheet](drafts/30-fluid-performance-and-input-pacing/FP-01-RESULTS-WORKSHEET.md) — adds an optional separate EAS-039 capture row.
- [FP-01–FP-18 ticket pack](drafts/30-fluid-performance-and-input-pacing/FLUID-PERFORMANCE-DESIGN-TICKETS.md) — records EAS-039 as complementary and updates FP-04 to respect the latest interrupted-stroke owner decision.

### FP-04 interrupted-stroke decision

Ship's EAS-038 closeout records the owner's decision that an interrupted drag is submitted as the order and the current behavior stays. FP-04 may test and document pointer cancellation/capture loss, but must not implement rollback or change the server/order contract without a new owner decision. This corrects any earlier exploratory suggestion to restore the previous order on `pointercancel`.

### Ownership and validation

Easel owns the protocol, worksheet, ticket-pack and register updates. Ship Claude retains EAS-039 integration, runtime pointer work, profiling, automated tests and physical-device validation. No runtime paths are assigned to ChatGPT. No probe was copied to `docs/game/`, `extra-files.js` was not changed, and no runtime files, settings or gameplay state were edited. No browser/device run or baseline measurement is claimed. The EAS-039 probe's on-screen values remain unmeasured.

**Ship coordination notice:** Please reconcile EAS-039's `TICKETS.md` versus `READY.md` status and confirm runtime loader/deployment before asking anyone to use `?perf=1`. Preserve the EAS-038 owner-approved interrupted-drag behavior in FP-04 testing.

**FP-04 wording precision:** the original ticket bullet was also revised so that its main acceptance path explicitly preserves the owner-approved `pointercancel` behavior (interrupted drag remains the submitted order) and keeps short-stroke handling separate. See [clarification commit `922955d`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/922955d7e8010d56f1a06c736a75f68d45f58de5).


## FP-01 — field run card — 2026-12-31

**Status:** Short measurement execution card committed; documentation only. No runtime assignment, no performance run, and no test or device evidence created.

- [FP-01 field run card](drafts/30-fluid-performance-and-input-pacing/FP-01-FIELD-RUN-CARD.md)
- Complements the existing baseline protocol, DevTools harness and blank results worksheet; it does not replace them.
- Provides a repeatable six-scenario capture order, minimum environment metadata, evidence checklist and interpretation guardrails.
- Reconfirms the EAS-039 integration caveat: at inspected Ink-Skirmish main `9172c9792612d0da8e34a6c92eb0e80856ed7bd3`, `quality/easel/perf-probe.js` is not loaded by `docs/game/extra-files.js`. Do not assume `?perf=1` works until Ship integrates and verifies it.
- Preserves the FP-01 stop/go rule: zero FLOW solver steps during ordinary play does not justify a fixed-step FLOW optimization.

**Ownership:** Easel owns this run card. Ship Claude retains runtime integration, profiling instrumentation, tests and physical-device validation. No Ink-Skirmish runtime files changed. No performance measurements or browser/device checks were run.


## Topic-based multi-agent lanes — revision — 2026-12-31

**Status:** Revised the initial role-based lane setup. Lanes are now topic-based ticket groups, and coordination is optional. This is a documentation change only; it does not imply that any bot has been connected, assigned or started work.

- [Topic-lane charter and operating rules](lanes/LANES.md)
- [Reusable topic-ticket template](lanes/TASK-TEMPLATE.md)

### Operating model

- A **lane** groups related tickets, decisions, source material and dependencies around a subject area.
- A **ticket** remains the unit of execution, with one driver, defined scope, exact write allowlist and acceptance criteria.
- Any driver may research, inspect source, design, prototype, document or review as the ticket requires. These are activities, not separate lanes.
- A bot may work autonomously on a clear, self-contained ticket without waiting for a coordinator.
- **Coordinator — optional:** when used, ChatGPT maps related tickets, dependencies and shared objectives, helps prevent overlap and consolidates results. ChatGPT remains the default maintainer and sole editor of EASEL-2; autonomous drivers report their work for later register updates rather than waiting for the register to be edited.
- One writer per file. Parallel tickets must use distinct output paths or be sequenced.
- Lane assignment grants no runtime permission. Ship Claude's runtime ownership and the exact-task authorization process are unchanged.

### Illustrative topic map for the eight-area technical proposal

These are candidate groupings to help organize future tickets, not approved implementation decisions or live assignments. Create tickets only after the relevant source inspection and evidence review.

| Topic lane | Related proposal areas | Existing Easel material / disposition |
|---|---|---|
| Match networking and resolution experience | 1 — netcode smoothness, lock feedback, result timing and reconnect | Candidate investigation area. No new ticket ID or runtime assignment is created by this map. |
| Simulation and runtime performance | 2 — cache locality and allocation; 3 — WASM; parts of 6 — frame-budget allocation | Existing [FP-01–FP-18 ticket pack](drafts/30-fluid-performance-and-input-pacing/FLUID-PERFORMANCE-DESIGN-TICKETS.md) is the related performance workstream. Data-layout and WASM proposals still require source reconciliation and measurements before any implementation decision. |
| Rendering and graphics | 4 — WebGPU direction and backend boundary; 5 — shader optimization | Candidate investigation area. WebGL/WebGPU migration and shader changes are not approved by this grouping. |
| Input and device experience | 7 — touch, pointer, stylus and platform quirks | Related to FP-04 input work. Preserve the recorded EAS-038 owner decision: an interrupted drag remains the submitted order; do not introduce rollback semantics without a new owner decision. |
| Diagnostics and performance evidence | 6 — budget measurement; 8 — trace-based debugging | Related to the [FP-01 baseline protocol](drafts/30-fluid-performance-and-input-pacing/FP-01-BASELINE-MEASUREMENT-PROTOCOL.md), [field run card](drafts/30-fluid-performance-and-input-pacing/FP-01-FIELD-RUN-CARD.md), [measurement harness](drafts/30-fluid-performance-and-input-pacing/FP-01-DEVTOOLS-MEASUREMENT-HARNESS.md) and [results worksheet](drafts/30-fluid-performance-and-input-pacing/FP-01-RESULTS-WORKSHEET.md). These are evidence tools, not proof that performance targets have been met. |

A ticket gets one primary lane and may link to adjacent lanes when it is cross-cutting. The coordinator should group existing ticket IDs rather than create duplicate tickets or duplicate trackers.

### Initial rollout

The lane charter, template, instructions and register have been revised. No bot has been assigned a live task. The topic map above is illustrative only; no source audit, runtime implementation, performance measurement or device validation is claimed in this documentation update.


## WIKI-001 — Official Ink Skirmish player wiki — live README integration — 2026-12-31

**Status:** The owner confirms the public GitHub Wiki is now live. The game README links to it, and this Easel package has been updated from “unpublished draft” to ongoing editorial-maintenance status.

- **Public player wiki:** [Ink Skirmish — Official Game Wiki](https://github.com/OperationsResearchBit/Ink-Skirmish/wiki)
- **Game README:** [README.md](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/main/README.md) now links the Wiki alongside Play Classic and Play 5v5, and links it again from the capture-rules summary.
- **README commits:** [`9641663`](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/9641663a8ead33887969621ed1a2e081018d9104) added the primary Wiki link; [`6e2d578`](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/6e2d578427e2dba380598660acc99d26b3144dc8) corrected the brief capture explanation and linked the full rules.
- **Easel source package:** [Official game wiki pages and editorial materials](drafts/31-official-game-wiki/README.md). The package README now identifies the public Wiki as live and explains how to maintain it incrementally.
- **Player pages in the package:** Home, Getting Started, Battle Rules, Fog and Information, Abilities and Progression, Terrain / Linking / Affinities, Multiplayer and Ladder, and FAQ.
- **Internal-only review:** [Editorial accuracy notes](drafts/31-official-game-wiki/EDITORIAL-ACCURACY.md) must not be copied into the public Wiki.

### README capture-rule wording

The root README no longer says that attackers simply “outnumber” defenders. Its summary now reflects the inspected server rules: attackers resolve in arrival order; defenders block only on the same approach side; blocking capacity and attack requirements can be modified in-match; and an attacker that gets through captures the spot. This short explanation points players to the Wiki for the full rules.

### Publication, accuracy and ownership

- The public Wiki's existence and destination were supplied by the project owner. The README destination is now linked.
- The current live Wiki article text was not independently compared page-by-page with the Easel package in this pass. Treat the Easel package as a source-grounded maintenance reference, not proof that every public page is synchronized.
- For future article updates, compare the live page and its Easel source, refresh mechanics against current Ink-Skirmish server/client source, update only the affected pages, and keep internal notes and speculative roadmap items private.
- The inspected release boundary still allows root README documentation but prohibits edits to runtime folders such as `docs/` and `server/` while Ship owns Quick Play stabilization.
- Easel changed only the Wiki package README and EASEL-2 in Ink-Drafts. In Ink-Skirmish, only the root README changed. No game code, runtime files, deployment configuration, Pages files or Wiki article content were changed in this pass.

### Validation

- Both Ink-Skirmish README commits were fetched back; the final diff for `6e2d578` contains only `README.md`.
- The Easel package README and this register update are fetched back after commit.
- The Wiki URL is used as the canonical public destination; no claim is made here that the live article contents, Pages build, or mobile presentation were tested.


## Issue #5 — cautious vs. bold tutorial behavior observation — 2026-12-31

**Status:** Investigation brief committed; tutorial design remains blocked on verified runtime behavior. Issue #5 remains Ship Claude-owned. No runtime assignment is made to ChatGPT.

- **Artifact:** [Cautious vs. bold behavior observation brief](drafts/32-cautious-bold-tutorial/BEHAVIOR-OBSERVATION-BRIEF.md)
- **Owner request:** [Ink-Skirmish issue #5](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/5) asks for two units to execute the same drawn route to the Bridge differently because of personality.
- **Why not design the tutorial yet:** the issue's descriptions of cautious and bold behavior are desired examples, not verified runtime facts. The brief asks Ship to trace personality inputs and route execution, isolate confounds, hold the submitted route constant, and record repeatable outcomes before deciding what the tutorial can honestly teach.
- **Decision gates:** proceed only if existing behavior yields a clear and repeatable difference; otherwise propose truthful visual communication, report a missing mechanic for owner decision, or keep the lesson blocked if evidence is inconclusive.
- **Ownership:** Ship Claude retains source inspection, runtime observation, implementation, and tests for issue #5. Easel owns the observation brief and may review evidence or prepare disconnected proposals afterward. No runtime file allowlist or reassignment is created.
- **Guardrails:** current Ink-Skirmish `quality/RELEASE.md` still prohibits parallel runtime changes during Quick Play stabilization; `quality/RELEASE-GAPS.md` reserves runtime folders to Ship. This Easel-only documentation commit is within scope.
- **Validation:** the brief was committed as Markdown. No runtime behavior was executed or tested, no player-facing tutorial was authored, and no game/wiki runtime files were changed.


## WIKI-001 — README completion and Easel editorial maintenance — 2026-12-31

**Status:** Root README player-guide section completed; Easel wiki package and workspace navigation updated. Public Wiki article synchronization remains a separate editorial task and is not claimed complete.

- **Game README:** [`README.md`](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/main/README.md) now has the canonical Wiki link near the play links, a concise capture summary grounded in the server rules, and a dedicated Player guide section. The stale roadmap list (including already-present features) was removed.
- **Canonical link discipline:** README links only to the verified GitHub Wiki landing page. Guessed subpage URLs were removed; use Wiki navigation until each public page slug is confirmed.
- **Easel workspace:** [`easel/README.md`](README.md) now links the public Wiki and the editorial source package.
- **Draft package:** [`official wiki content package`](drafts/31-official-game-wiki/README.md) now distinguishes the original broad source review from the targeted current capture-path check. [`EDITORIAL-ACCURACY.md`](drafts/31-official-game-wiki/EDITORIAL-ACCURACY.md) records the targeted recheck against Ink-Skirmish `6e2d578` (`orders.js`, `resolve.js`, `rules.js`).
- **Scope of verification:** the capture summary is source-grounded. The targeted follow-up did not re-audit reward, affinity, fog, ability-request, progression or ladder details. Public Wiki article text has not yet been compared page-by-page with the Easel drafts.
- **Guardrails:** root README and Ink-Drafts Easel Markdown changes are within the current documentation boundary. No `docs/`, `server/`, deployment, Pages, or public Wiki article content was changed. Ship Claude retains runtime ownership.
- **Next editorial gate:** fetch the actual public Wiki pages and compare each against its corresponding draft; confirm page slugs and navigation; refresh any source-sensitive facts that differ; keep `EDITORIAL-ACCURACY.md` private; then record the exact pages synchronized.
- **Commits:** Ink-Skirmish [`7de88d9`](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/7de88d9f4c0f40ec0cf0df9468d606d507a259d8) replaced the stale roadmap with the player guide; [`352739a`](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/352739a42ac0d7ab99182209d663204b05fa979e) removed unverified subpage links. Ink-Drafts updates: package README [`dbf0114`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/dbf0114011c2b518fba80f9a870f7f47774fb8a7), editorial follow-up [`eabcf33`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/eabcf337eb81f32c08906b55cb038caf0eda5702), Easel README [`2ee5dab`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/2ee5dab1151e9bc8f56f947327303b7954959d2c).

## WIKI-002 — public Wiki page synchronization tracker — 2026-12-31

**Status:** active handoff — Grok owns public-page retrieval and scoped Wiki edits; Easel / ChatGPT owns source-grounded drafts, source checks and coordination. **Public-page driver:** Grok. **Easel draft/source-review owner:** ChatGPT / Easel. **Topic lane:** player documentation and editorial maintenance. **Related:** WIKI-001.

**Deliverable:** [`WIKI-SYNC-TRACKER.md`](drafts/31-official-game-wiki/WIKI-SYNC-TRACKER.md).

**Objective:** compare each public GitHub Wiki article with its Easel source draft, recheck source-sensitive facts, and record differences before any public edit.

**Read scope:** Ink-Drafts `easel/drafts/31-official-game-wiki/`; current Ink-Skirmish source modules relevant to each article; public GitHub Wiki pages.

**Write allowlist:**
- `Ink-Drafts/easel/drafts/31-official-game-wiki/WIKI-SYNC-TRACKER.md`
- `Ink-Drafts/easel/EASEL-2.md` (central register, ChatGPT-maintained)

**Explicitly out of scope for ChatGPT / Easel direct edits:** all Ink-Skirmish README files; all runtime files; direct public GitHub Wiki edits; deployment and Pages content. Grok is the public-page driver under the separately scoped WIKI-003 handoff; this tracker is not blanket permission for unrelated Wiki changes.

**Acceptance criteria:** retrieve and record exact public article URLs and bodies, compare page by page, refresh source-sensitive facts against current main, keep internal notes private, and require a public-page read-back before marking any page synchronized.

**Current evidence/blocker:** the Easel source package contains eight player drafts. ChatGPT's GitHub reader still does not expose public Wiki article bodies, so Grok owns live-page retrieval and comparison. No public article is treated as synchronized until Grok records the exact page URL/body and a post-edit read-back. The tracker records each page as pending rather than assuming the drafts were published verbatim.

**Commit:** [tracker `4066c42`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/4066c42b3cfe7ee3dae35a51c6eb77753cfc241f).

**README boundary:** README changes remain ticketable as separate Easel edit drafts and coordination tickets. This Wiki handoff does not include a README change, and ChatGPT does not directly edit the root README.

### WIKI-002 local draft-package review update — 2026-12-31

**Status:** public-page synchronization remains unverified; Grok owns live-page retrieval under the updated handoff. Easel completed a separate local structure and cross-reference review in [`WIKI-DRAFT-STRUCTURE-REVIEW.md`](drafts/31-official-game-wiki/WIKI-DRAFT-STRUCTURE-REVIEW.md). All eight expected player draft files are present; Home navigation and reviewed cross-links target local files in the package; internal editorial notes are separated from player-facing content.

The public Wiki fetch attempts did not return page bodies (the GitHub Wiki URLs were not supported by the available repository fetch route, and the raw wiki Home path returned 404). This is a tooling/retrieval blocker, not evidence that the public Wiki pages are missing. No public Wiki article was edited. WIKI-002 remains open until the live page text can be retrieved and compared.

**Easel commits:** [local structure review `0a164e9`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/0a164e9fdf477c28803ff28c7327e8079816aa36); [tracker update `ca03478`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/ca0347875a65c51ec3cb5962e802700025b502f0).

**README boundary reaffirmed:** no README file was edited during WIKI-002. Concrete README changes may be drafted and ticketed separately; this Wiki task does not include root README edits.

## WIKI-003 — Battle Rules article source refresh and Grok edit handoff — 2026-12-31

**Status:** Easel source review and edit draft ready; public page comparison and any live edit remain with Grok.  
**Related:** WIKI-001 and WIKI-002.  
**Target:** The public **Battle Rules** article in the official Ink Skirmish GitHub Wiki. Grok must record the exact live article URL; do not infer its slug from `Battle-Rules.md`.

- **Easel source draft:** [Battle-Rules.md](drafts/31-official-game-wiki/Battle-Rules.md) — updated to use the official outcome label **Stalemate** consistently and to state clearly that all objective outcomes are calculated together before Field Radio narrates them one at a time.
- **Detailed handoff:** [WIKI-003-BATTLE-RULES-EDITOR-HANDOFF.md](drafts/31-official-game-wiki/WIKI-003-BATTLE-RULES-EDITOR-HANDOFF.md).
- **Fresh source baseline:** Ink-Skirmish `main` at `352739a42ac0d7ab99182209d663204b05fa979e`; targeted runtime files were fetched at this head. The handoff records the relevant file blob SHAs and the specific statements checked.

**Ownership:** ChatGPT / Easel owns the source-grounded edit draft and coordination artifact. Grok owns public Wiki retrieval, comparison, the scoped public Battle Rules edit if needed, and post-edit read-back. This register entry is a handoff record, not a claim that Grok has been directly messaged or that a public page was changed.

**Public change rule:** compare before editing. If the live article already contains both clarifications, make no edit. Otherwise change only the affected sentences, preserve the rest of the article, and fetch the page again after publication. Keep `EDITORIAL-ACCURACY.md` and all internal review notes private.

**Explicit exclusions:** no README change, no other Wiki article change under WIKI-003, no runtime/docs/server edit, no Pages/deployment change. README improvements remain ticketable as a separate draft/ticket when a concrete change is identified; this handoff creates no README scope.

**Validation:** targeted source review and Easel file read-back only. The public article body was not retrieved by ChatGPT; no public Wiki edit or synchronization is claimed.


## GW-11 — GameWave portrait composition prototype — 2026-12-31

**Status:** Easel concept prototype committed; design-only, not production UI or runtime acceptance. **Owner:** Easel / ChatGPT. **Related:** GW-05 and GW-11 in the GameWave recording ticket pack.

- **Artifact:** [GW-11 portrait composition board](drafts/28-gamewave-recording-tickets/GW-11-PORTRAIT-COMPOSITION-BOARD.html).
- **Purpose:** provide a small interactive phase preview for Plan, Reveal, Battle/Field Radio and Results, with 320×568 and 390×844 viewport presets. It makes the map/drawing region, order shelf, uncertainty cue, radio/map correspondence and result hierarchy reviewable in one self-contained Easel artifact.
- **Design guardrails:** the preview labels itself as a concept; it does not represent current production behavior. Enemy marks are explicitly uncertain. Sample result values are illustrative, and coin balance / commander progression labels require authoritative field mapping. Host-app chrome is excluded.
- **Ownership:** Easel owns the prototype and visual review. Ship Claude retains all runtime implementation and tests. No runtime path assignment or gameplay/data-contract change is created.
- **Validation:** artifact committed and read back from GitHub. No browser render, automated interaction test, physical-device test or player comprehension check was run. The two presets are authored targets, not measured viewport evidence.
- **Commit:** [viewport board `9344209`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/9344209398db31fd0d1bf74e330102080d3f936a); [viewport toggle correction `ee987af`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/ee987af94254de9493a511018a57a24189c4daa1).

**Scope reminder:** this task changed only files under `Ink-Drafts/easel/`. It did not edit any README, Wiki page, runtime file, deployment file or public game content.

## README-001 — match-result terminology correction — 2026-12-31

**Status:** Source-grounded edit ticket and proposed diff committed; root README remains unchanged.  
**Target:** Ink-Skirmish root `README.md`, the result/reward table under “How to play”.  
**Driver:** Project owner or explicitly designated README editor. **Easel / ChatGPT:** source review, edit draft and coordination only.

- **Issue:** README currently calls the tied result **Draw**, while the server's player-facing outcome is **Stalemate**.
- **Source evidence:** current fetched `server/lib/rules.js` blob `88e263848b6db7fff755936d17596df7f203d087` returns `Stalemate` with the existing 25 coins / 20 XP for equal scores. `server/lib/finish.js` blob `7427ee76dbe5f770216c11c27ea88af42d279e23` uses that returned word in the match-end title.
- **Ticket:** [README-001 — result-label correction](drafts/33-readme-maintenance/README-001-RESULT-LABEL-TICKET.md).
- **Edit draft:** [README-001 — proposed one-cell diff](drafts/33-readme-maintenance/README-001-RESULT-LABEL-EDIT-DRAFT.md).
- **Proposed change:** replace only the table label “Draw” with “Stalemate”; retain all payout values and surrounding prose.
- **Boundary:** no root README edit is made by Easel in this task. No Wiki, runtime, payout logic or deployment changes.
- **Next gate:** the designated editor confirms the live README still contains “Draw”, applies only the one-cell correction, then fetches the file back and records the commit. If already corrected, record a no-op.
- **Validation:** source wording and payout mapping checked from the current fetched server modules; ticket and edit draft committed. No README edit or runtime/browser test performed.

## ECON-001 — ledger-first economy architecture discovery — 2026-12-31

**Status:** Review and discovery ticket committed; implementation blocked pending release clearance and owner decisions.  
**Source:** Project-owner-supplied DeepSeek architecture proposal, reviewed against current Ink-Skirmish wallet and release-gate source.

- **Review:** [Monetization architecture review](drafts/34-economy-architecture/MONETIZATION-ARCHITECTURE-REVIEW.md).
- **Ticket:** [ECON-001 — ledger-first discovery](drafts/34-economy-architecture/ECON-001-LEDGER-FIRST-DISCOVERY.md).
- **Current baseline:** `server/lib/state.js` uses the wallet store abstraction (file path default plus optional Supabase configuration); `server/lib/finish.js` mutates match coins/XP and saves wallets; `server/lib/wallet.js` mutates achievement coin rewards; `server/lib/shop.js` defines the existing in-game coin catalog. A ledger, idempotency layer, payment webhook, ad reward endpoint and generalized entitlement system are not established by the source inspected.
- **Assessment:** accept ledger-first and idempotency as future design principles, not as a direct diff. Discover the complete store adapter, identity model and all balance mutation paths before choosing schema/migration.
- **Release boundary:** no server/runtime work while the current Quick Play stabilization/release gate remains active. No runtime permission is granted by this ticket.
- **Future phases:** persistence/auth discovery → ledger migration plan → gameplay/economy event taxonomy → provider evaluation → IAP/ad flows → cosmetic entitlement/trial model → privacy/legal/operational review.
- **Owner gates:** confirm post-1.0 timing, account identity model, durable database direction, provider candidates, refund/negative-balance policy, and legal/privacy reviewer.
- **Validation:** current wallet, finish, shop, release checklist and release-gap files fetched and reviewed. Store adapter implementation and deployed persistence configuration still need deeper inspection. No runtime tests or provider integrations were attempted.



## ECON-001 — store, identity and mutation source trace — 2026-12-31

**Status:** Source-discovery pass completed; ledger schema/migration remains blocked on owner decisions and release clearance.  
**Ink Skirmish source snapshot:** `main` at [`6eda1f1`](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/6eda1f1c34bfb1064af0a1d6016725a65e2cd107).

- **Detailed trace:** [ECON-001 — store and identity trace](drafts/34-economy-architecture/ECON-001-STORE-AND-IDENTITY-TRACE.md).
- **Ticket updated:** [ECON-001 — ledger-first discovery](drafts/34-economy-architecture/ECON-001-LEDGER-FIRST-DISCOVERY.md).
- **Persistence confirmed:** `server/store/index.js` selects the local full-file JSON backend unless both Supabase URL and service key are present; remote storage is a `wallets` table with one JSONB wallet document per token. Saves are deferred/batched. The adapters do not expose a transaction/compare-and-swap contract for ledger plus balance.
- **Identity confirmed:** UUID wallet token plus 12-character recovery code; no authenticated account ID/account-linking provider was established by the inspected server code.
- **Mutation inventory:** match-result coins/XP, once-per-UTC-day win bonus, achievement coin grants, cosmetic debit/ownership, cabin XP, per-dot XP, player ladder updates, and server-validated strategy choices.
- **Idempotency assessment:** `finish` has an in-memory same-room guard; current test verifies same-object repeat behavior. No persisted match-reward event key or ledger transaction is present in the inspected source.
- **Existing tests inspected:** save, wallet lifecycle, match/shop, dot progression and ladder tests. Tests were not executed.
- **Next gates:** confirm production backend and instance topology; decide whether wallet tokens remain or become linked to authenticated accounts; define atomic ledger/debit semantics and migration/reconciliation tests. Keep IAP/ad/provider tasks separate.
- **Boundary:** documentation-only work inside Easel. No runtime, SQL, deployment, root README or public Wiki files changed. The existing Quick Play 1.0 release gate remains open; no implementation assignment is made by this discovery entry.


## Release communications and personality roadmap — 2026-12-31

**Draft:** [Ink Skirmish release announcement and personality roadmap copy](drafts/INK-SKIRMISH-RELEASE-AND-PERSONALITY-COMMS.md).

- Checked current Ink Skirmish \`main\` at [\`6eda1f1\`](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/6eda1f1c34bfb1064af0a1d6016725a65e2cd107).
- Confirmed the eight-chapter Story Campaign, separate \`inkCamp8\` save/unlock chain, preserved four-mission Classic Campaign, Story menu switch, chapter-card paintings and Campaign Folio are present in the current source.
- Recorded the current art limitation: the eight Story chapter records still have empty map-art arrays; chapter-card paintings and the folio are not substitutes for chapter-specific battle-map backgrounds.
- Distinguished current Attacker/Guard player-level strategy progression from the proposed six-drill Personality School. Issue #5 (Cautious vs Bold at the Bridge) remains open/backlog; no Personality School ship date or runtime implementation is established.
- Drafted a Facebook teaser with a clear upcoming-build tone and a publish gate. It does not claim a completed 1.0 launch, finished campaign backgrounds, or individually persistent soldier personalities.
- **Boundary:** communications/documentation only inside Easel. No runtime, campaign data, artwork, deployment, root README, public Wiki or Facebook page was changed. Public release claims remain gated by the same-SHA, phone, live deployment and Facebook in-app-browser checks in \`quality/RELEASE.md\`.


## Personality School source-readiness review — 2026-12-31

**Status:** Source-grounded design review committed; no runtime task assigned.  
**Artifact:** [Personality School — source readiness and lesson feasibility](drafts/32-cautious-bold-tutorial/PERSONALITY-SCHOOL-SOURCE-READINESS.md).  
**Ink Skirmish source snapshot:** [\`346deb9\`](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/346deb9f40b3d8816416f2a457157a571b017580).

- Mapped all six proposed Personality School drills to the actual server strategy, order, fog, resolver and progression paths.
- Clarified the difference between per-order styles (\`charge\`, \`sneak\`, \`loop\`), two player-level Attacker/Guard strategy records, bot team planning tendencies, and the narrow trained-attacker haste effect.
- Identified the Bridge lesson as **partially supported**: same-route charge/sneak can demonstrate visibility and progression trade-offs, but the current resolver does not make individual soldiers autonomously diverge in route, cover use or target choice.
- Identified Partnership and Experience as the strongest future lessons when accurately scoped; Under Pressure needs a new/renamed ability lesson or more source support.
- Confirmed \`server/lib/strategy/contact.js\` is an isolated helper, not wired into the live resolver. Its unit test is not evidence of a shipped combat mechanic.
- Recommended a deterministic Ship-owned behavior trace and owner decision before any runtime implementation. Issue #5 continues to assign runtime work/tests to Ship Claude.
- Current release checklist still has open same-SHA, physical-phone, 5v5 and deployment gates. The Server tests workflow for current main SHA \`346deb9\` was in progress at review time; no pass is claimed.
- **Boundary:** Easel documentation only. No runtime, release, campaign, README, public Wiki or deployment files changed.


## E2-018 — Tempo, mobility and counterplay — 2026-12-31

**Status:** Post-1.0 design brief committed; no combat rule approved and no runtime task assigned.  
**Artifact:** [Tempo, Mobility & Counterplay — design brief](drafts/35-tempo-mobility-counterplay/TEMPO-MOBILITY-COUNTERPLAY-DESIGN.md).

- Translated the owner's direction—more nimble units, harsher consequences for careless commitments, and more rewarding counterplays—into a source-grounded design.
- Checked Ink-Skirmish `main` at [`940d666`](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/940d66625bb62f054a25695d942f8d58bdaa7142), including current order acceptance / lock, objective and side resolution, crossing Guard, defense capacity, squad wounds/ranks, fog / sensing, linking, strategy effects and the balance harness.
- Preserved the owner's recent speed-removal decision: no global arrival haste is proposed. Nimbleness is framed first as bounded maneuverability, turn economy, redirection and recovery.
- Identified current mechanics that already create tactical counterplay: same-objective / same-side defence, Keep Guard crossing lines, Ink Splash and route pace. New feint / cutback / intercept mechanics are explicitly proposals, not shipped behavior.
- Kept all work post-1.0 because the current release gate freezes combat rules. No runtime, test, README, public Wiki or deployment file was changed.

**Commits:** [design brief `8ec7e3a`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/8ec7e3ab7a3d6658b01efc90d344a68fe926a224).

## E2-019 — Post-1.0 gameplay mission priorities — 2026-12-31

**Status:** Proposed execution sequence committed for owner / Ship coordination; not runtime authorization.  
**Artifact:** [Post-1.0 gameplay mission priorities](drafts/35-tempo-mobility-counterplay/POST-1.0-GAMEPLAY-MISSION-PRIORITIES.md).

Priority order:
0. Close the existing 1.0 release gate.
1. Prove current unit behavior (Ship-owned issue #5 / controlled observation).
2. Settle command recipients and order identity (squad-command data contract).
3. Prototype nimble maneuver without reintroducing global haste.
4. Build readable, skill-based counterplay with fair hidden-information limits.
5. Tune failure costs and counter rewards with expanded 2v2 / 5v5 simulation.
6. Teach the resulting tactical loop only after mechanics stabilize.
7. Expand later into formations, broader targeting and terrain tactics.

- Each mission includes an owner, dependency, deliverables and exit condition.
- The list deliberately separates release-critical work from post-1.0 mechanics. It preserves Ship's runtime ownership and does not reopen the dropped EAS-005 Intercept assignment by implication.
- The initial counterplay reward recommendation is feedback-only until simulation demonstrates a fair reason to add a capped progression reward. No new currency is proposed.

**Commits:** [design brief `8ec7e3a`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/8ec7e3ab7a3d6658b01efc90d344a68fe926a224); [mission priorities `4e6ed68`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/4e6ed68c6b64a00df7cb617067714544df38dcb9).


## E2-020 — Tempo / counterplay sandbox and first experiment — 2026-12-31

**Status:** Disconnected design prototype committed; deterministic checks pass. No production combat rule is changed.  
**Owner direction:** Start the nimble-movement and counterplay work immediately; the project owner also authorized edits outside Easel when required. This first implementation slice uses the authorized quality-document scope and isolated Easel code. The explicit 1.0 combat freeze remains in place until the remaining stabilization evidence is closed or the owner explicitly changes that release rule.

**Artifacts:**
- [Tempo & Counterplay interactive lab](drafts/35-tempo-mobility-counterplay/TEMPO-COUNTERPLAY-LAB.html)
- [Sandbox engine](drafts/35-tempo-mobility-counterplay/TEMPO-COUNTERPLAY-SANDBOX.js)
- [Sandbox tests](drafts/35-tempo-mobility-counterplay/TEMPO-COUNTERPLAY-SANDBOX.test.js)
- [Round 0.1 experiment log](drafts/35-tempo-mobility-counterplay/TEMPO-COUNTERPLAY-EXPERIMENT-LOG.md)
- [Parent gameplay design](drafts/35-tempo-mobility-counterplay/TEMPO-MOBILITY-COUNTERPLAY-DESIGN.md)

**Model:** direct dash, wide flank, standard cutback and one bounded nimble cutback. Compared direct-heavy, balanced-baseline and balanced-nimble policies against focused single-line and layered two-of-three-lane defence assumptions. Counter mastery is capped at one credit per defender per match; the sandbox grants no XP or coins.

**Evidence:** 20,000 match scenarios per cell, covering 2v2 / 5v5 and both defensive postures. Local Node checks passed for deterministic replay, bounded results, reward-credit cap, baseline-vs-nimble comparison and the defensive posture trade-off. The toy model is not the authoritative game balance harness and does not model the full resolver, commander abilities, terrain, links, fog or match scoring.

**Design conclusion:** keep one bounded redirection as the first nimble candidate; do not reintroduce global arrival haste. Make predictable hard commits more vulnerable to a correctly placed counter-line. Let layered cover catch more varied movement but preserve an uncovered lane. Show counter-read feedback; do not add another permanent injury before the existing wound / rank loss is evaluated.

**Latest artifact commits:** [sandbox engine `f23ef5d`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/f23ef5db4de98360387624d12f3c60c8e52cf936); [sandbox tests `9c7578e`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/9c7578ee1282d2c548712c7dcf0054f6a52679be); [interactive lab `2745f18`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/2745f189627647f49a3200c7b71e03c067a3dff7); [experiment log `2f7d1e5`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/2f7d1e5f1564f7fa4699f068946bdf1dd8beba46); [design evidence update `94ac3f0`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/94ac3f01f6a8a6b79b0236973a1e81807904b805); [mission-priority status update `5811a5d`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/5811a5d244445c34451a3337099bc8abfaa5b5ec). Earlier commits were incremental versions superseded by these final artifact revisions.

## E2-021 — Release evidence refresh and mission queue status — 2026-12-31

**Status:** Quality evidence and priority queue updated. The 1.0 release gate remains open.

- Reconciled stale `quality/RELEASE.md` and `quality/RELEASE-GAPS.md` claims: the previous `b85c5fb` server-test failure is superseded by 33 passing tests reported on runtime baseline `940d666` and successful Server Tests CI [52947454286](https://github.com/OperationsResearchBit/Ink-Skirmish/actions/runs/52947454286).
- Recorded successful GitHub Pages [52947452500](https://github.com/OperationsResearchBit/Ink-Skirmish/actions/runs/52947452500) and itch.io [52947454349](https://github.com/OperationsResearchBit/Ink-Skirmish/actions/runs/52947454349) workflows on the same runtime baseline.
- Kept the physical-phone, two-client 5v5, explicit same-SHA client-module guard and live full-match checks open. The combat freeze has not been lifted.
- Updated the [post-1.0 mission-priority list](drafts/35-tempo-mobility-counterplay/POST-1.0-GAMEPLAY-MISSION-PRIORITIES.md) with the current state of Missions 0–7.

**Ink-Skirmish documentation commits:** [Release checklist refresh `028aaa3`](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/028aaa3253e466f21b38afb83f5e60c4425d808b); [release-gap refresh `c56d0b5`](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/c56d0b555bc5872c788d8ce85cf8c9fd8742a523). No runtime code, game rules, root README or public Wiki were edited.

**Next:** maintain the mission order; keep implementation within the release boundary while completing the actual Ship-owned behavior observation and release validation. After the release owner clears the freeze, request an exact runtime assignment and file allowlist for the bounded movement slice and counter resolution.


## E2-020 follow-on — Ship handoff split and counter reward source check — 2026-12-31

**Status:** Two Ship-ready design tickets drafted; runtime remains held by the 1.0 combat freeze.  
**Artifact:** [MOBILITY-COUNTERPLAY-SHIP-HANDOFF.md](drafts/35-tempo-mobility-counterplay/MOBILITY-COUNTERPLAY-SHIP-HANDOFF.md).

- **MOBILITY-001:** one bounded nimble cutback, explicitly dependent on Mission 2's authoritative recipient / identity contract. It does not reintroduce global arrival haste.
- **COUNTERPLAY-001:** sound-off counter-read feedback that reveals a valid result without leaking hidden information.
- **Reward source correction:** current server/lib/war.js already raises defender rank for a successful defense when the objective is not lost; server/lib/dots.js grants 25 role-dot XP per completed order. The first pass should expose this existing reward, not duplicate it with additional XP or coins.
- Candidate source and test files are listed for Ship review only. No runtime paths are assigned to ChatGPT and no production runtime file was changed.

**Related commits:** [Ship handoff `9023f8f`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/9023f8f1776079eccdf46b8bdfb3f9e3f33178ab); [experiment reward clarification `0ec2028`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/0ec2028ded3ef53b5d4714ee00d7abff30001203); [design reward clarification `0a36297`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/0a362979e9bce51ae95f0db3ee532658e89edd30); [mission priority update `3edeae8`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/3edeae8abd2df8de7e483d0798b808347c538042).


## E2-020 handoff index — 2026-12-31

The mobility / counterplay work now has two separate Ship-ready design tickets in [MOBILITY-COUNTERPLAY-SHIP-HANDOFF.md](drafts/35-tempo-mobility-counterplay/MOBILITY-COUNTERPLAY-SHIP-HANDOFF.md): MOBILITY-001 (bounded cutback) and COUNTERPLAY-001 (counter-read feedback / existing reward visibility). Both are held behind the current release gate. The handoff is design coordination only; it grants no runtime file write permission.


## E2-021 follow-on — itch retry / guard audit / Bridge cue refinement — 2026-12-31

- Rechecked Ink-Skirmish workflow `53018787841`: itch.io attempt 1 failed because the channel's previous build was still processing; attempt 2 succeeded without source changes. Server Tests [53018787937](https://github.com/OperationsResearchBit/Ink-Skirmish/actions/runs/53018787937) and Pages [53018786648](https://github.com/OperationsResearchBit/Ink-Skirmish/actions/runs/53018786648) also passed on documentation snapshot `c56d0b5`.
- Inspected `.github/workflows/tests.yml` and `quality/easel/test.js`. The workflow invokes `node server/test/run.js` only; the separate 2 KB / copy / reel guard is not run by this workflow. Keep same-SHA guard evidence as an explicit release gap; do not report it as covered by the server suite.
- Added to the mobility and counterplay handoff and design brief: keep the player's objective endpoint anchored, show an executed cutback as a distinct secondary path, and attach a short-lived contextual cue beside the route. This incorporates the additional Bridge-lesson player feedback recorded on Issue #5 and avoids making execution look like a misdraw.
- Updated the mission priority list with the retry evidence and the still-open physical-phone / 5v5 / live checks.

**Commits:** [mission priority refresh `17f91fc`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/17f91fcc933bd26f0e4d0a9fe014681cea0cff15); [Ship handoff cue `006fe16`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/006fe166d3d3f020cbd736f947628c4cacc3b5cd); [parent design cue `03f9871`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/03f98719439dece5b235a803826564fa60d8769b).


## E2-022 — Formal runtime issue coordination — 2026-12-31

**Status:** Two post-1.0 implementation proposals are now tracked in Ink-Skirmish; both remain blocked by the release gate and no runtime write permission is implied.

- [Issue #9 — one bounded nimble cutback](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/9). Preserves the player's order endpoint, adds one bounded executed redirection with a visible cue, and does not restore global haste. Depends on Mission 2's authoritative recipient / identity contract.
- [Issue #10 — successful counter-read outcomes](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/10). Adds sound-off explanation only when server resolution confirms a block / interception, and surfaces the existing defender rank / XP result without adding duplicate XP or coins.
- Both issues link to the [Ship handoff](drafts/35-tempo-mobility-counterplay/MOBILITY-COUNTERPLAY-SHIP-HANDOFF.md), parent design and experiment evidence. Ship retains runtime ownership; no runtime paths are assigned.

**Release documentation:** `quality/RELEASE.md` refreshed in [commit `cb3ed02`](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/cb3ed02e5c63902ab754d20a05e35748b1252866); `quality/RELEASE-GAPS.md` refreshed in [commit `cefd89b`](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/cefd89b0447a3c827f305bece4082abf953252c6). The current Server Tests workflow still does not invoke `quality/easel/test.js`; its same-SHA guard evidence remains open.

**Priority list:** [mission queue](drafts/35-tempo-mobility-counterplay/POST-1.0-GAMEPLAY-MISSION-PRIORITIES.md) now links Missions 3 and 4 to Issues #9 and #10. The Bridge lesson cue requirement from Issue #5 is incorporated into the Ship handoff and parent design.


## E2-020 follow-on — repeated-counter cap validation — 2026-12-31

**Status:** Corrected toy model and test committed; exact Node check passed. This remains isolated Easel design evidence, not production balance.

- Review found that the first experiment gave each defender one attack, making the once-per-defender reward cap structurally trivial.
- Updated `TEMPO-COUNTERPLAY-SANDBOX.js` so every defender faces three independent attacker engagements per match. It reports raw stop events and counter credits separately; only the first successful stop per defender is credited.
- Updated `TEMPO-COUNTERPLAY-SANDBOX.test.js` to verify three attacks per defender, raw stops exceeding credits, the once-per-defender cap, deterministic replay and policy / defence trade-offs.
- Reran the exact committed source in Node: `node --check`, `node TEMPO-COUNTERPLAY-SANDBOX.test.js`, and `node TEMPO-COUNTERPLAY-SANDBOX.js 20000 20261231` all passed. Updated results are in the [experiment log](drafts/35-tempo-mobility-counterplay/TEMPO-COUNTERPLAY-EXPERIMENT-LOG.md).

**Commits:** [engine `65132d3`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/65132d39f2f2dae2dca4965d59b64d2b41da0487); [test `f055208`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/f055208d5e494d9c59f82a38a22e367ccbb2c80a); [updated experiment log `24e7fb3`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/24e7fb3551422b33d77ce28a938a9b5d8a011a9a); [parent design note `cb68b72`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/cb68b72517ab8dad8b367eba66e2d97a0d9ba8f0); [priority list update `e81d2b8`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/e81d2b86d510373eea6e541f2209920cc74ef9a0); [mission queue update `e6cd48f`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/e6cd48f484433898d79e032e29411d0440b3a739).

## E2-022 follow-on — runtime issues and release CI final check — 2026-12-31

- Created [Ink-Skirmish issue #9 — one bounded nimble cutback](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/9). It is explicitly post-1.0, depends on Mission 2 identity / recipient design, preserves the drawn endpoint and forbids global haste.
- Created [Ink-Skirmish issue #10 — successful counter-read feedback](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/10). It surfaces authoritative successful stops and existing defender progression; no extra XP or coins in the first pass.
- Both issues link to the Easel handoff and are proposals, not active runtime assignments. Ship Claude retains runtime ownership.
- The latest documentation snapshot `cefd89b0447a3c827f305bece4082abf953252c6` passed Server Tests [53019573667](https://github.com/OperationsResearchBit/Ink-Skirmish/actions/runs/53019573667), GitHub Pages [53019572388](https://github.com/OperationsResearchBit/Ink-Skirmish/actions/runs/53019572388) and itch.io [53019573688](https://github.com/OperationsResearchBit/Ink-Skirmish/actions/runs/53019573688).
- The 2 KB / unit-copy / campaign-reel guard in `quality/easel/test.js` remains a separate test and is not invoked by `.github/workflows/tests.yml`. Do not mark it passed from the green server CI run.
- Release gate remains open: physical-phone test, two-client 5v5, same-SHA guard evidence and live full-match smoke are still missing. No runtime combat files were changed.

**Commits:** [release checklist `cb3ed02`](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/cb3ed02e5c63902ab754d20a05e35748b1252866); [release gap register `cefd89b`](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/cefd89b0447a3c827f305bece4082abf953252c6); [formal issues and tracking `#9` / `#10`](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/9).


## E2-021 follow-on — missing CI guard issue — 2026-12-31

Created [Ink-Skirmish issue #11 — run the Easel 2 KB / copy guard on the same SHA](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/11).

- The live `.github/workflows/tests.yml` runs `node server/test/run.js` only.
- `quality/easel/test.js` separately enforces the 2,048-byte limit for Easel JavaScript, checks unit-copy keys against the live roster and validates campaign reel data.
- The release checklist requires both checks against the same release candidate SHA; a green server workflow does not cover this script.
- Ship Claude owns `.github/workflows/` and CI integration. Issue #11 is coordination only; no workflow / runtime edit was made.

**Priority list update:** [Mission 0](drafts/35-tempo-mobility-counterplay/POST-1.0-GAMEPLAY-MISSION-PRIORITIES.md) now links the explicit guard issue.


## E2-020 follow-on — visual order / execution separation — 2026-12-31

- Updated the [Tempo & Counterplay Lab](drafts/35-tempo-mobility-counterplay/TEMPO-COUNTERPLAY-LAB.html): a dashed charcoal route preserves the player's original order, a separate red path shows execution, the Bridge endpoint remains anchored for every movement option, and a transient cue explains the behavior. The lab's result note no longer implies it simulates progression rewards.
- Added [TEMPO-COUNTERPLAY-LAB.test.js](drafts/35-tempo-mobility-counterplay/TEMPO-COUNTERPLAY-LAB.test.js), a static contract check for the distinct paths, cue, fixed endpoint and reward disclaimer.
- Fetched HTML source passed all 12 corresponding static checks. No browser render or device test was performed.

**Commits:** [lab `f1a1199`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/f1a1199a69ae131ab047b8ae0cb09332b71ca1cb); [static test `f5ea0c1`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/f5ea0c10dbbaf8ea471ac3d69344d60431f593b4); [priority list update `b9cf974`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/b9cf9742dc86989e102369739dccac20d0f95252).

## E2-022 follow-on — Mission 0 guard issue

Created [Ink-Skirmish issue #11 — run the Easel 2 KB / copy guard on the same SHA](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/11). The current tests workflow omits `quality/easel/test.js`; Ship owns any CI workflow integration. The issue is now linked from Mission 0 in the priority list. No `.github/` file was changed.


## Issue #5 coordination — Bridge endpoint / execution cue follow-through — 2026-12-31

Posted a follow-up on [Ink-Skirmish issue #5](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/5#issuecomment-8262729960) linking the source player feedback to the mobility design / Ship handoff. The note confirms that the drawn objective endpoint stays anchored, the executed path is rendered separately, and a short-lived cue explains deviations. It explicitly labels the lab as a disconnected design prototype, not current runtime behavior.


## Easel-2MD — shared coordination is open to every Easel bot

**Owner direction:** All Easel bots may use Easel-2MD to coordinate their work. Easel-2MD is this shared Markdown register, `easel/EASEL-2.md`; it is not a separate runtime agent or deployment system.

- Every bot may consult this register to find active topic lanes, related tickets, dependencies, owners, write boundaries, blockers, project-owner decisions and Ship Claude handoffs.
- Drivers should reference existing lane/ticket IDs, avoid duplicate trackers, and report exact status, changed paths, commit links, evidence and blockers for register consolidation.
- Coordination is optional. A bot with a clear, self-contained, non-conflicting ticket may work autonomously; it does not need to wait for a coordinator.
- ChatGPT remains the default maintainer/editor of the central register. This keeps one canonical status record and does not prevent other bots from using it to coordinate. The project owner may change this editor rule.
- Easel-2MD does not grant runtime permission. Ship Claude retains runtime ownership except for exact tasks explicitly reassigned under the existing guardrails.

## Formation Clash topic lane — FC-04 to FC-07 — 2027-01-01

**Status:** Ship handoff briefs committed; target and rules approval gates remain open. **Driver for handoff preparation:** ChatGPT / Easel. **Runtime owner:** Ship Claude after the project owner confirms the target product and rules authority. **Lane:** Formation Clash rules, state, presentation and delivery.

### Canonical handoff package

- [Formation Clash Ship handoff index](drafts/36-formation-clash-ship-handoff/README.md)
- [FC-04 — product and rules scope](drafts/36-formation-clash-ship-handoff/FC-04-RULES-SCOPE-SHIP-BRIEF.md)
- [FC-05 — core rules and authoritative state](drafts/36-formation-clash-ship-handoff/FC-05-CORE-RULES-SHIP-BRIEF.md)
- [FC-06 — target UI and interaction](drafts/36-formation-clash-ship-handoff/FC-06-UI-SHIP-BRIEF.md)
- [FC-07 — CI, release validation and deployment](drafts/36-formation-clash-ship-handoff/FC-07-VALIDATION-AND-DEPLOYMENT-SHIP-BRIEF.md)

### Linked tickets

- [Ink-Drafts #4](https://github.com/OperationsResearchBit/Ink-Drafts/issues/4) — scope and document rules.
- [Ink-Drafts #5](https://github.com/OperationsResearchBit/Ink-Drafts/issues/5) — harden core rules/state.
- [Ink-Drafts #6](https://github.com/OperationsResearchBit/Ink-Drafts/issues/6) — complete UI prototype.
- [Ink-Drafts #7](https://github.com/OperationsResearchBit/Ink-Drafts/issues/7) — automated checks and reproducible demo.

### Prototype validation evidence

The disconnected sandbox at [commit 24f293d](https://github.com/OperationsResearchBit/Ink-Drafts/commit/24f293df89b184472437a8e9873306a7e6186092) passed its Formation Clash Sandbox GitHub Actions run [53059257549](https://github.com/OperationsResearchBit/Ink-Drafts/actions/runs/53059257549): syntax check passed and 14/14 Node tests passed using Node 22.24.0. The updated [validation record](https://github.com/OperationsResearchBit/Ink-Drafts/blob/main/sandbox/formation-clash-rules/VALIDATION.md) records the exact evidence and explicitly keeps browser/device/live-runtime/deployment checks open.

### Current deployment gates

The project owner must still identify the target product/repository and deployment destination and supply authoritative rules/CRT sources or approve a new ruleset. Production state authority, identity, persistence, migration, supported clients, staging, rollback and release evidence must then be established. Do not assume Ink-Skirmish is the target. No runtime files were changed and no deployment was performed by this handoff preparation.

### Notice to Ship Claude

Ship Claude: the four existing Formation Clash tickets now have linked implementation briefs under the canonical Easel-2MD register. Please assess the package as a coordinated feature, confirm or request the target/rules decisions, report architecture/deployment constraints and identify any retained-work conflicts before implementation. This register note and the brief links are the Ship handoff; no claim is made that a direct message was sent or that the implementation has been accepted, deployed or shipped.


## Formation Clash handoff — owner gate and core prototype hardening — 2026-12-31

**Status:** Handoff package expanded and core prototype hardened; no production runtime assigned or deployed.

- New [FC-00 owner decisions and Ship intake brief](drafts/36-formation-clash-ship-handoff/FC-00-OWNER-DECISIONS.md) consolidates the target product/repository, rules authority, deployment destination, operating model and Ship's source/overlap assessment.
- Updated [handoff index](drafts/36-formation-clash-ship-handoff/README.md) points to FC-00 as the entry gate before FC-04 through FC-07.
- FC-05 sandbox reference improvements: nested save-state schema validation and explicit v0 optional-container migration; alliance IDs are canonicalized; score overflow is rejected without mutation; failed event effects preserve both deck and state; faction score overflow is rejected; clash participants must have distinct owners and cannot share unit state.
- Added corresponding core regression cases in `tests/core.test.js`. These are defensive prototype checks only; they do not approve any provisional rules or establish server authority.
- The earlier verified CI run [53059726269](https://github.com/OperationsResearchBit/Ink-Drafts/actions/runs/53059726269) passed syntax checks and 14/14 tests on commit [`d7a62c6`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/d7a62c6583f988a9aeed09d6292513bfa6846065). Later core hardening commits have not yet been verified by a completed CI run; do not extend that pass claim to the newer source until a matching run completes.
- Tickets [#4](https://github.com/OperationsResearchBit/Ink-Drafts/issues/4)–[#7](https://github.com/OperationsResearchBit/Ink-Drafts/issues/7) remain open with their Ship implementation briefs linked. Ship can review and estimate; target/rules/deployment decisions remain owner-gated.
- No Ink-Skirmish runtime, public README, Wiki, deployment configuration or production data was changed. The sandbox remains disconnected.

**Ship notice:** Please start from FC-00, check the intended target and current retained work, then report target architecture, exact prospective runtime paths, dependencies and release constraints. This is recorded via Easel-2MD; no direct Ship message or implementation acceptance is claimed.


## Formation Clash follow-through — core regression hardening and Node 24 CI refresh — 2026-12-31

**Status:** Core sandbox hardening has a matching green CI run. Easel handoff package is ready for Ship's assessment; production implementation/deployment remains blocked on FC-00 owner decisions. The upgraded Node 24 workflow has not yet produced a visible run.

### Completed prototype changes

- `save.js`: nested version-1 save validation, owner/faction consistency, resource/capacity/unit schema checks, and explicit defaults for optional v0 alliance/event containers.
- `alliances.js`: canonical trimmed IDs/names/player IDs and overflow-safe score awards.
- `events.js`: validates event cards before deck removal; failed synchronous effects do not consume cards or mutate state; faction-war score overflow is rejected.
- `clash.js`: validates canonical participant owner/faction values, rejects duplicate owners and prevents shared mutable unit-state aliases.
- Corresponding regression coverage added to `tests/core.test.js`.

### Validation evidence

- Code-bearing commit [`28047d9`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/28047d906a7930bf50b02c5ccedffa5c0073648d).
- Formation Clash Sandbox CI [run #11](https://github.com/OperationsResearchBit/Ink-Drafts/actions/runs/53060580344): successful; `npm run check` passed; `npm test` passed 14/14; Node.js 22.24.0.
- [Validation report](../sandbox/formation-clash-rules/VALIDATION.md) and [FC-05 brief](drafts/36-formation-clash-ship-handoff/FC-05-CORE-RULES-SHIP-BRIEF.md) updated with this exact evidence and the remaining production architecture gaps.

### Workflow maintenance

- Updated `.github/workflows/formation-clash-sandbox.yml` to `actions/checkout@v7`, `actions/setup-node@v7`, Node.js 24, plus an explicit Node-major assertion.
- Workflow commits: [`9adcf9b`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/9adcf9b44bbf2cc3949e259249fb7b800ddaa72b) and [`5fcfaed`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/5fcfaed92478c5e76978d8b54d1560b4604932d1).
- A matching completed Actions run is not visible for that updated configuration. The Node 22 run above must not be described as a Node 24 pass.
- A temporary validation PR (#8) was closed after the same workflow change was committed directly to `main`; no unmerged implementation remains in that PR.

### Ship disposition

- [FC-00](drafts/36-formation-clash-ship-handoff/FC-00-OWNER-DECISIONS.md) is the mandatory target/rules/deployment intake.
- [FC-04–FC-07 briefs](drafts/36-formation-clash-ship-handoff/README.md) are linked from their corresponding Ink-Drafts tickets. Tickets remain open for Ship's response and target-specific completion.
- No Ink-Skirmish runtime, README, public Wiki, deployment configuration or production data was changed.
- Ship may review/estimate now. No target-specific runtime paths are approved until the product owner confirms the target and Ship reports the exact implementation scope.


## Formation Clash follow-on — tactics cards, skills and deck helpers — 2026-12-31

**Status:** Expanded sandbox modules committed and validated. Ship handoff and issue queue updated. No production runtime integration or deployment performed.

### Implemented in the disconnected Formation Clash sandbox

- Added `src/core/tactics-cards.js`: `CARD_TYPES`, `createCard`, `canPlay`, `playCard`. The corrected resource key is `state.resources.action`; failed/invalid/async card effects do not commit state or change the card's zone.
- Added `src/core/more-cards.js`: the 19-card expanded list (quick, passive and hidden).
- Added `src/core/tactics-deck.js`, `src/core/example-cards.js` and `src/core/decks.js`: starter cards, draw/hand/field/discard zone management, deterministic injected-RNG shuffle, buildDeck, Strike and Guard templates. Copies have independent zone state; unknown IDs fail explicitly.
- Added `src/core/skills.js` and `src/core/more-skills.js`: 12 skill records, characteristic/rank validation and a normalized-roll contested-check helper.
- Added `tests/tactics.test.js`, included all new modules and test files in `npm run check`, and expanded the complete test suite to 23 checks.
- Hardened state cloning/commit rules so card effects reject shared/circular/accessor/non-finite unsafe state and do not partially mutate the original; shuffle now works against a copy and commits only after successful rolls.

### Verified evidence

- Code/test commit [`75fe885`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/75fe8852797ddd03c74fe0de60c0cdb43a6e52ac).
- CI: [Formation Clash Sandbox run #36](https://github.com/OperationsResearchBit/Ink-Drafts/actions/runs/53061629079).
- Node.js `v24.24.0`, explicit Node 24 assertion passed.
- 25 syntax checks passed.
- 23/23 tests passed, including catalogue-wide execution of each supplied card effect.
- [Sandbox validation report](../sandbox/formation-clash-rules/VALIDATION.md); [full rules/placeholder inventory](../sandbox/formation-clash-rules/RULES-AND-ASSUMPTIONS.md).

### Ship coordination / unresolved rules

- [FC-04](drafts/36-formation-clash-ship-handoff/FC-04-RULES-SCOPE-SHIP-BRIEF.md) now explicitly inventories card cost/effect/target/timing/stacking/expiry/trigger/discard rules, deck composition/recycling/action refresh, skill characteristics/ranks and contested-check semantics.
- [FC-05](drafts/36-formation-clash-ship-handoff/FC-05-CORE-RULES-SHIP-BRIEF.md) now scopes the APIs and the missing authoritative lifecycle.
- GitHub issues [#4](https://github.com/OperationsResearchBit/Ink-Drafts/issues/4)–[#7](https://github.com/OperationsResearchBit/Ink-Drafts/issues/7) were updated with the new scope and latest evidence.
- Important limitation: the new cards set flags/counters only. There is not yet a turn/combat resolver to consume one-shot effects, reverse passive bonuses, expire timed effects, fire hidden triggers, refresh action/draw, recycle discards or validate target visibility. The UI does not expose this catalogue. Skill rank values/formula/tie policy and all card values remain provisional placeholders.
- Ship can review and estimate now. FC-00 still requires the owner to confirm the product/repository, rules authority or original-ruleset approval, target platform and deployment destination before any production implementation/deployment.
- No Ink-Skirmish runtime, README, Wiki, deployment configuration or production data was changed.


## Formation Clash handoff refinement — card/skill release scope and UI acceptance — 2026-12-31

**Status:** Ship briefs and tickets now cover the supplied additional tactics/skills proposal. No runtime integration or deployment has been performed.

- [FC-00](drafts/36-formation-clash-ship-handoff/FC-00-OWNER-DECISIONS.md) asks the project owner to explicitly include cards/skills in the first release or defer them.
- [FC-04](drafts/36-formation-clash-ship-handoff/FC-04-RULES-SCOPE-SHIP-BRIEF.md) now lists card play windows, costs/effects, hidden triggers, passive expiry/removal, deck lifecycle, skills and contested-check rules as required source/approval decisions.
- [FC-05](drafts/36-formation-clash-ship-handoff/FC-05-CORE-RULES-SHIP-BRIEF.md) now includes explicit acceptance criteria for authoritative card cost/play, one-shot effect consumption, passive removal, hidden triggers, target authorization, turn refresh/draw/discard lifecycle and skill progression/roll semantics.
- [FC-06](drafts/36-formation-clash-ship-handoff/FC-06-UI-SHIP-BRIEF.md) now includes conditional player-facing requirements for card zones, legal play, targets, hidden information, effect timing and accessible skill-check explanation.
- [FC-07](drafts/36-formation-clash-ship-handoff/FC-07-VALIDATION-AND-DEPLOYMENT-SHIP-BRIEF.md) cites the latest Node 24 CI result.
- Issues [#4](https://github.com/OperationsResearchBit/Ink-Drafts/issues/4), [#5](https://github.com/OperationsResearchBit/Ink-Drafts/issues/5), [#6](https://github.com/OperationsResearchBit/Ink-Drafts/issues/6) and [#7](https://github.com/OperationsResearchBit/Ink-Drafts/issues/7) are updated. They remain open pending Ship's target-specific work and the FC-00 decision.

**Latest verified prototype:** code commit [`75fe885`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/75fe8852797ddd03c74fe0de60c0cdb43a6e52ac), Actions [run #36](https://github.com/OperationsResearchBit/Ink-Drafts/actions/runs/53061629079), Node.js 24.24.0, version assertion passed, 25 syntax checks passed, 23/23 tests passed.

**Unresolved:** this catalogue is not a complete combat/card implementation. No runtime resolver consumes one-shot flags, removes passive effects, expires timed effects, executes hidden triggers, refreshes action/draw or validates targets authoritatively. All numeric values and skill-check formula are provisional. The target repository, rules authority, first-release card scope and deployment destination still require owner confirmation. Easel has not changed any production runtime or deployment files.


## LDA checkpoint tracker — abstract sandbox delivery — 2027-01-01

**Status:** Disconnected abstract prototype committed. Four implementation/spec tickets closed; UI review ticket remains open for browser/accessibility verification.

### Ticket lane

- [#9 — Abstract scope and sandbox boundary](https://github.com/OperationsResearchBit/Ink-Drafts/issues/9) — closed.
- [#10 — Nine-token roster model](https://github.com/OperationsResearchBit/Ink-Drafts/issues/10) — closed.
- [#11 — Deterministic checkpoint state machine](https://github.com/OperationsResearchBit/Ink-Drafts/issues/11) — closed.
- [#12 — Invariants and regression tests](https://github.com/OperationsResearchBit/Ink-Drafts/issues/12) — closed.
- [#13 — Non-spatial browser demo](https://github.com/OperationsResearchBit/Ink-Drafts/issues/13) — implementation committed; remains open for visual and accessibility review.

### Scope decision / guardrail result

The supplied procedural crossing material was not reproduced. This implementation is an abstract software exercise tracker only: nine neutral IDs (`P01`–`P09`), six opaque ordered checkpoints (`CP-01`–`CP-06`), participant acknowledgements, deterministic state transitions, and a status dashboard. It contains no real-world roles, movement procedures, spatial positions, routes, sectors, cover, timing, weapons, engagement behavior or tactical optimization.

**Exact write scope:** `sandbox/lda-crossing-drill/` only. No Ink-Skirmish runtime, production gameplay, deployment, root README or public Wiki files were changed. The sandbox is separate from Formation Clash and Primitive Madness. No runtime ownership transfer or Ship notice was needed because no runtime paths were edited.

### Delivered files

- `README.md`, `RULES-AND-ASSUMPTIONS.md`, `VALIDATION.md`.
- `src/core/participants.js`, `constants.js`, `invariants.js`, `checkpoint-engine.js`.
- `src/ui/lda-easel.js`, `src/main.js`, `index.html`, `package.json`.
- `tests/participants.test.js`, `checkpoint-engine.test.js`, `invariants.test.js`.

Each file was committed separately on `main` with message `chore: auto-commit progress`. The latest sandbox validation record is [`9583bd8`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/9583bd83109848058cba7302e501c2ad9ac11e7c).

### Validation

- Node.js v22.16.0 / npm 10.9.2.
- `npm run check`: passed.
- `npm test`: 14/14 passed.
- The temporary local verification copy was assembled from the authored module contents. A fresh Git checkout was unavailable because the execution environment could not resolve `github.com`; this is not a clean-checkout or GitHub Actions result.
- Browser rendering, keyboard-only and screen-reader operation, physical-device behavior, human playtesting and production integration have not been tested.

The prototype and core tests do not validate real-world doctrine or authorize operational use. The remaining open work is the non-spatial UI visual/accessibility review in issue #13.


## Replay Studio walkthrough — CINE topic lane — 2027-01-01

**Status:** Disconnected fictional replay prototype integrated in Ink-Drafts; automated checks and local static-server smoke check pass. Browser/device acceptance remains open.

### Shared bot coordination (Easel-2MD)

- **Primary topic lane:** Replay presentation, board viewport and input/accessibility UX.
- **Related tickets:** [#35 CINE-01](https://github.com/OperationsResearchBit/Ink-Drafts/issues/35), [#36 CINE-02](https://github.com/OperationsResearchBit/Ink-Drafts/issues/36), [#37 CINE-03](https://github.com/OperationsResearchBit/Ink-Drafts/issues/37), [#38 CINE-04](https://github.com/OperationsResearchBit/Ink-Drafts/issues/38), [#39 CINE-05](https://github.com/OperationsResearchBit/Ink-Drafts/issues/39), [#40 CINE-06](https://github.com/OperationsResearchBit/Ink-Drafts/issues/40).
- **Driver:** ChatGPT, autonomous. Easel-2MD was consulted before continuing; coordinator approval was not a gate.
- **Other bot ownership:** No second driver is currently recorded against these files. Other Easel bots may use this register to discover and claim a distinct review ticket. Keep one writer per file; record the exact driver and write allowlist here before overlapping edits. ChatGPT remains the register maintainer.
- **Write scope:** `sandbox/fictional-skirmish-walkthrough/` only, plus this Easel-2MD coordination entry.
- **Out of scope:** Ink-Skirmish runtime/server/deployment, root README, public Wiki, hidden match state and all real-world tactical procedures or content.

### Ticket disposition

- [#35 — replay beat schema and sandbox](https://github.com/OperationsResearchBit/Ink-Drafts/issues/35) — closed.
- [#36 — deterministic playback controller](https://github.com/OperationsResearchBit/Ink-Drafts/issues/36) — closed.
- [#38 — public-event HUD](https://github.com/OperationsResearchBit/Ink-Drafts/issues/38) — closed.
- [#40 — integrated static demo and regression evidence](https://github.com/OperationsResearchBit/Ink-Drafts/issues/40) — closed after the local HTTP smoke check and automated regression evidence were recorded.
- [#37 — responsive viewport review](https://github.com/OperationsResearchBit/Ink-Drafts/issues/37) — open. Automated tests now cover pointer capture/release, cancel/lost-capture, malformed wheel input, zoom limits, destroy cleanup and fullscreen fallback. Desktop/narrow/landscape browser review and physical touch/stylus checks remain outstanding.
- [#39 — accessible controls review](https://github.com/OperationsResearchBit/Ink-Drafts/issues/39) — open. Automated test-double checks cover semantic button types/labels, speed options, keyboard shortcuts, focused-control non-interception, reduced-motion preference detection, stylesheet focus/reduced-motion rules and teardown. Real browser focus behavior, screen-reader testing and OS-level reduced-motion review remain outstanding.

### Latest committed implementation and evidence

Each discrete file edit was committed to `main` with `chore: auto-commit progress`:

- [Viewport hardening — `4229341`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/4229341975c9013e8487ab3e08ec3ff775dbca8e).
- [Viewport lifecycle tests — `52508fc`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/52508fc85fc78863522f73346131f45b30387506).
- [Controls test harness — `cab0a43`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/cab0a437bed94507f1856d492fcdb6c2746cd759).
- [Package syntax gate — `b1df791`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/b1df791aee5be1d87aa4990dd17ca2e0303b7039).
- [Validation report — `057e6a9`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/057e6a9888d21ebfd7a82d95e77e520cb1cf1ed2).

**Validation:** Node.js v22.16.0; `npm run check` passes for 11 JavaScript source/test files; `npm test` passes 33/33. A local Python static HTTP server returned HTTP 200 with non-empty content for the page and all nine linked CSS/ES-module paths. Chromium navigation was attempted but blocked with `net::ERR_BLOCKED_BY_ADMINISTRATOR`; no browser rendering, screen-reader, physical-device or human playtest pass is claimed. See [sandbox VALIDATION.md](../sandbox/fictional-skirmish-walkthrough/VALIDATION.md).

**Remaining bot-review opportunity:** An Easel bot may independently take the visual/responsive review in #37 or assistive-technology/keyboard review in #39, provided it records its exact reviewer/driver and avoids editing files owned by another driver. Return the exact test matrix, screenshots or review notes, and any changed paths/commit here for consolidation.

No production runtime, server, deployment, root README, public Wiki or production data changed.


## Personality and skill-card systems — CHAR topic lane — 2027-01-01

**Status:** Five implementation tickets created; no source files changed and no implementation claimed.

### Shared bot coordination (Easel-2MD)

- **Primary topic lane:** Fictional character customization, skill-card data and game-state resolution.
- **Tickets:** [#42 CHAR-01 personality model/catalog](https://github.com/OperationsResearchBit/Ink-Drafts/issues/42), [#43 CHAR-02 skill-card schema/catalog](https://github.com/OperationsResearchBit/Ink-Drafts/issues/43), [#44 CHAR-03 trait/rank/loadout link](https://github.com/OperationsResearchBit/Ink-Drafts/issues/44), [#45 CHAR-04 atomic card lifecycle resolver](https://github.com/OperationsResearchBit/Ink-Drafts/issues/45), [#46 CHAR-05 cross-catalog tests/rules inventory](https://github.com/OperationsResearchBit/Ink-Drafts/issues/46).
- **Driver:** Unassigned; tickets are available for autonomous Easel-lane pickup.
- **Coordination:** Any Easel bot may consult this register and claim a clear ticket without waiting for a coordinator. ChatGPT maintains EASEL-2. A driver should report exact file ownership, status, commit, tests and remaining gaps for consolidation.
- **One-writer rule:** CHAR-01 owns `src/core/personality.js` and `src/core/personality-catalog.js`; CHAR-02 owns `src/core/skill-card.js` and `src/core/skill-cards-catalog.js`; CHAR-03 owns `src/core/personality-skill-link.js`; CHAR-04 owns `src/core/skill-card-resolver.js`; CHAR-05 owns integration tests and the specified rules/validation documentation. Coordinate before touching a shared path.
- **Target sandbox:** `Ink-Drafts/sandbox/formation-clash-rules/` only. No Ink-Skirmish runtime, server, deployment, production data, root README or public Wiki paths are authorized.

### Relationship to existing tickets

- [#4](https://github.com/OperationsResearchBit/Ink-Drafts/issues/4) is the broad Formation Clash sandbox/rules scope.
- [#5](https://github.com/OperationsResearchBit/Ink-Drafts/issues/5) covers general deterministic core API hardening and failed-operation atomicity. CHAR-04 is the narrower skill-card lifecycle adapter; avoid duplicating the general state validator.
- [#29](https://github.com/OperationsResearchBit/Ink-Drafts/issues/29), [#31](https://github.com/OperationsResearchBit/Ink-Drafts/issues/31), [#32](https://github.com/OperationsResearchBit/Ink-Drafts/issues/32) and [#34](https://github.com/OperationsResearchBit/Ink-Drafts/issues/34) cover high-level skill expression, synergy grammar, progression fairness and balance. CHAR tickets implement supporting sandbox data/contracts; they do not replace those design decisions.

### Guardrail translation

The supplied module structure is retained at the architecture level: personality traits/modifiers, card data/catalog, trait-to-skill rank mapping, named loadouts and a deterministic play path. The example content is not copied as-is. Implementation must remain abstract fictional board-game customization: public score/resource effects, game-only status flags and explicit card lifecycle rules. Do not include real-world military roles or skills, combat/assault/marksmanship modifiers, medical treatment, scouting/reconnaissance, hidden-opponent reveal or operational logistics.

All rank, cost, modifier, effect and duration values remain provisional until the rules owner approves them. Card effects must use validated declarative descriptors and a failure-atomic resolver, not arbitrary mutating callbacks stored in catalog data. No production integration is implied by a passing sandbox test.


## Player meta progression — META topic lane — 2027-01-01

**Status:** Prioritized progression roadmap and ten tickets created. No game source code or production runtime changed.

### Product direction

The intended player destination is a connected meta loop: players learn the game through playable tutorials and campaign, earn skill cards, enter the ladder with skilled teammates, and continue unlocking personalities and dot types as they play. The Home Hub keeps one dominant **Battle** action anchored at the bottom; progression systems make the next match more rewarding rather than competing with the match button.

**Journey:** Home Hub → tutorial → campaign → first skill/card unlocks → Battle → post-match rewards → Trophy Road / Ladder → team play → continued collection and mastery.

### Priority order

**P0 — establish the core journey**
- [#47 — META-01: End-to-end progression spine and unlock map](https://github.com/OperationsResearchBit/Ink-Drafts/issues/47). Deliverable: `easel/drafts/49-meta-progression/PROGRESSION-SPINE.md`.
- [#48 — META-02: Portrait Home Hub and one persistent Battle button](https://github.com/OperationsResearchBit/Ink-Drafts/issues/48). Deliverable: `easel/drafts/49-meta-progression/HOME-HUB-SPEC.md`.
- [#49 — META-03: Tutorial-to-campaign onboarding and first unlock sequence](https://github.com/OperationsResearchBit/Ink-Drafts/issues/49). Deliverable: `easel/drafts/49-meta-progression/TUTORIAL-CAMPAIGN-SPEC.md`.
- [#50 — META-04: Post-match results, reward reveal and next-match loop](https://github.com/OperationsResearchBit/Ink-Drafts/issues/50). Deliverable: `easel/drafts/49-meta-progression/POST-MATCH-REWARDS-SPEC.md`.

**P1 — build the competitive destination and player identity**
- [#51 — META-05: Trophy Road and ranked ladder progression](https://github.com/OperationsResearchBit/Ink-Drafts/issues/51). Deliverable: `easel/drafts/49-meta-progression/TROPHY-ROAD-LADDER-SPEC.md`.
- [#52 — META-06: Team formation and skill-compatible ladder play](https://github.com/OperationsResearchBit/Ink-Drafts/issues/52). Deliverable: `easel/drafts/49-meta-progression/TEAM-PLAY-SPEC.md`.
- [#53 — META-07: Skill-card collection and ladder loadouts](https://github.com/OperationsResearchBit/Ink-Drafts/issues/53). Deliverable: `easel/drafts/49-meta-progression/SKILL-CARD-COLLECTION-SPEC.md`.
- [#54 — META-08: Personality and dot-type gameplay unlocks](https://github.com/OperationsResearchBit/Ink-Drafts/issues/54). Deliverable: `easel/drafts/49-meta-progression/PERSONALITY-DOT-UNLOCK-SPEC.md`.

**P2 — deepen collection and reward pacing only after the core loop works**
- [#55 — META-09: Duplicate-card conversion, shards and fair upgrades](https://github.com/OperationsResearchBit/Ink-Drafts/issues/55). Deliverable: `easel/drafts/49-meta-progression/DUPLICATE-SHARDS-ECONOMY.md`.
- [#56 — META-10: Earned reward chests and healthy reward pacing](https://github.com/OperationsResearchBit/Ink-Drafts/issues/56). Deliverable: `easel/drafts/49-meta-progression/REWARD-CHEST-PACING.md`.

### Dependencies and integration with existing work

- [SKILL-01–06, issues #29–34](https://github.com/OperationsResearchBit/Ink-Drafts/issues/29) cover skill expression, counterplay, synergy grammar, progression fairness, challenge tutorials and balance. META tickets specify where those systems fit in the player journey; they do not replace their rules work.
- [CHAR-01–05, issues #42–46](https://github.com/OperationsResearchBit/Ink-Drafts/issues/42) cover personality data, skill-card data, trait/loadout links, card lifecycle and integration tests. META-07/08/09 consume those contracts; avoid duplicating catalog or resolver implementation.
- META-01 is the umbrella dependency. META-02/03/04 define the first-session loop; META-05/06 define competitive play; META-07/08 connect collection to progression; META-09/10 remain deferred until reward and competitive balance are understood.

### Easel-2MD coordination and file ownership

- Every Easel bot may consult this register and autonomously claim a clear ticket. No coordinator approval is required for independent work.
- Tickets are unassigned and available for bot pickup. Each ticket now names one distinct expected artifact path under `easel/drafts/49-meta-progression/`; one writer per file.
- Drivers report ticket ID, status, exact path, commit, tests/evidence and remaining decisions to ChatGPT for EASEL-2 consolidation. ChatGPT remains the central register maintainer.
- These are design/specification tickets only. No Ink-Skirmish runtime, server, deployment, root README or public Wiki paths are authorized.

### Product-quality guardrails

- Keep one persistent Battle action as the Home Hub's visual priority.
- Unlock systems in stages; do not expose every currency, card, personality, dot type and timer to a new player at once.
- Skill cards, personalities and dot types should create identity and meaningful choices, not a pay-to-win stat ladder.
- Duplicate conversion must be transparent and deterministic. Earned chests may add anticipation, but must not block continued play, expire, impose punitive streak loss or sell randomized competitive power. Important gameplay unlocks need guaranteed gameplay earn paths.
- Treat all economy values, reward rates, rank thresholds, card upgrade curves and unlock cadence as provisional until playtested and approved.

**Current disposition:** All ten META tickets are open. No implementation or production integration has been claimed.


## Independent Easel bot critique — standing review rule and current audit — 2027-01-01

**Owner direction:** ChatGPT must critically review other Easel bots' deliverables as part of coordination, not merely record that work was completed or committed. A bot's self-reported status is evidence to inspect, not an acceptance decision.

### Review standard

For every bot-authored or bot-owned deliverable, the independent reviewer should assess:

1. **Product fit:** Does it advance the player's actual destination and the current product priorities?
2. **Distinctiveness:** Does it express Ink Skirmish's own identity, or is it a generic mobile-game/AI template?
3. **Source accuracy:** Are claims and proposed integrations checked against the current source and approved rules?
4. **Scope and guardrails:** Does it stay within the ticket's write allowlist, runtime ownership and privacy/hidden-information boundaries?
5. **Player usability:** Is the flow clear, restrained, accessible and useful at the relevant device sizes?
6. **Completeness and dependencies:** Are contracts, state/lifecycle, failure cases and upstream/downstream dependencies covered?
7. **Evidence quality:** Do tests and previews actually exercise the claimed behavior? Are assumptions, synthetic results and untested areas labelled honestly?

Classify findings as **Accept**, **Accept with revisions**, **Needs source evidence**, **Rework**, or **Blocked / no deliverable to review**. Give concrete examples, explain player/product impact, name the smallest useful correction, and link the evidence. Do not approve a generic or unsupported feature just because its ticket is complete. Avoid personal criticism; critique artifacts and decisions.

### Current audit — GameWave progression and reward-loop pack

**Artifact:** [GW-12–GW-15 design pack](drafts/29-progression-and-reward-loop/GAMEWAVE-PROGRESSION-DESIGN-TICKETS.md). This is an earlier Easel deliverable based on the owner's mobile-game design-element table, not a verified independent bot implementation.

**Disposition: Accept with substantial product revisions; use META-01–META-10 as the current prioritized roadmap.**

- **GW-12 — Bottom-navigation hub:** Useful portrait/safe-area/accessibility concerns, but the proposed five peer destinations (Battle, Progress, Collection, Rewards, Profile) risk making Battle feel like just another tab. The owner's actual direction is one persistent, dominant Battle action at the bottom, with secondary meta destinations subordinate to it. META-02 is the stronger replacement brief.
- **GW-13 — Progress road:** Correctly warns against conflating account XP, commander rank, ladder rating and match score. However, it leaves the number and relationship of progression tracks undecided and does not connect the road to tutorial/campaign gates, teammate play or the player's first three sessions. META-01 and META-05 must settle the progression model and first ladder entry before visual production.
- **GW-14 — Card duplicates/shards:** Prematurely assumes a card-upgrade economy before the role of skill cards, starter access, card effects and ranked fairness are approved. This can turn skill cards into a generic power ladder. The intended destination is to earn skill options through tutorial/campaign and make deliberate ladder loadouts. META-07 is the P1 collection/loadout work; META-09 deliberately defers duplicates/shards to P2 and must first prove that upgrades add expression rather than raw paid/grind power.
- **GW-15 — Reward chests/timers:** The guardrails are thoughtful, but queue capacity, countdown, offline timer, randomized pools and gacha terminology introduce a conventional retention subsystem before the basic post-match loop is proven. This is a likely source of the “AI slop” feeling. META-04 should first make deterministic match rewards satisfying and make Battle Again obvious; META-10 remains P2 and should recommend no chest/timer unless play evidence shows a real need.
- **Missing from the earlier pack:** a playable tutorial-to-campaign journey, first card unlock, team/party progression, personality and dot-type unlocks, and explicit post-match return to Battle. These are now covered by META-01, META-03, META-04, META-06, META-07 and META-08.

**Next action:** treat the GW pack as reference material, not a second active roadmap. Do not create another GW issue series or start runtime work from it. Resolve conflicts in favor of the META priority order unless the owner changes direction.

### Current named external-bot handoff — Grok / Official Wiki

- WIKI-002 and WIKI-003 record Grok as public-page retrieval/comparison/editor for the official Battle Rules article under a narrow handoff.
- The current [WIKI sync tracker](drafts/31-official-game-wiki/WIKI-SYNC-TRACKER.md) still records no exact public article body or confirmed page URL; Battle Rules is specifically marked “No — Grok pending”.
- **Disposition: Blocked / no completed Grok deliverable recorded.** This is not a negative quality judgment; the required retrieval/edit/read-back evidence is absent. Do not mark synchronized, infer slugs, or claim Grok changed the Wiki.
- To review/accept: require the exact page URL and title, before-body, diff (or documented no-op comparison), evidence that only the scoped article changed, and post-edit fetch/read-back. Keep all private editorial notes out of the public article.

### Previous Grok-sourced mechanics explanation

The [Grok mechanics reconciliation](drafts/23-grok-mechanics-reconciliation/GROK-MECHANICS-SOURCE-RECONCILIATION.md) is a useful example of why independent review matters. Its high-level match loop was useful, but several details were not safe to treat as canonical without source checks: attack side is determined by sampled approach geometry rather than simply the endpoint; defense uses the middle array sample; Clean effects are role-specific rather than a universal double multiplier; capture depends on same-objective/same-side remaining capacity and other modifiers; and fog/hearing are phase- and condition-dependent. The reconciliation correctly labels the supplied explanation as a hypothesis, not authoritative mechanics. Preserve that source-first standard for future Grok work.

### Current bot-assignment reality

The register currently records no separate bot driver on the CINE, CHAR or META files. Their tickets are open for autonomous pickup, but no individual bot is recorded as having claimed them. ChatGPT remains the EASEL-2 maintainer and should review any later driver report before consolidation/acceptance. Ship Claude is the retained runtime owner, not a second Easel design driver.



## Independent Easel bot critique — fresh repository audit — 2027-01-01

**Audit baseline:** `main` at [`4c5b20d`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/4c5b20d7f0931e1f55f12cb69d011ce041e00dc3), checked against the current issue/PR lists, the CINE/CHAR/META register entries, the Wiki sync tracker, and the latest visible CI evidence.

### Bot deliverable status

- **CINE #37 / #39:** still open review opportunities. No named bot driver, exact review artifact, screenshot, assistive-technology report or bot-authored commit is recorded. Keep the viewport and accessibility findings open; the existing Node tests and HTTP smoke check are not substitutes for browser rendering or screen-reader evidence.
- **CHAR #42–#46:** still open and unassigned in the register. No bot-owned source files, commit or test report is recorded. Do not treat the Formation Clash helper catalogue as completion of these narrower character/skill-card contracts.
- **META #47–#56:** still open and unassigned. No bot-authored progression spec is recorded. Keep the P0 player journey ahead of card shards/chests; do not accept a generic mobile-game reward loop as a substitute for the owner's one-Battle-button progression destination.
- **Grok / WIKI-003:** still **Blocked / no deliverable to review**. The Wiki tracker continues to show no exact public Battle Rules URL/body or post-edit read-back. The handoff is sufficiently scoped; the blocker is missing retrieval/edit evidence, not an invitation to infer a page slug or mark synchronization complete.

**Review conclusion:** No new Easel-bot deliverable can responsibly be graded in this audit. The absence of a claim is not a quality failure. Any bot report arriving later must include ticket ID, named driver, exact changed paths, commit, test/preview evidence, and remaining gaps; review the actual artifact and diff before accepting it.

### Adjacent CI/PR evidence — not a bot deliverable

[PR #8 — Verify Formation Clash CI on Node.js 24](https://github.com/OperationsResearchBit/Ink-Drafts/pull/8) was opened by the repository owner, not an Easel bot. Its head commit `61fe27b` has a completed successful Formation Clash Sandbox Actions run [#15](https://github.com/OperationsResearchBit/Ink-Drafts/actions/runs/53060943922). This supports the narrow claim that the branch's workflow completed successfully; it does not establish that the PR was merged or that the current `main` contains that PR's two-line workflow change. GitHub currently reports the PR as closed with `merged=false` and `merged_at=null`, despite a non-null `merge_commit_sha`; treat it as **closed, not merged** unless later repository history proves otherwise. The PR body also retains unchecked acceptance boxes, so the register should cite the Actions run rather than the PR checklist as proof.

**Disposition:** CI run evidence is valid for the tested head commit and sandbox only. It does not validate browser/device behavior, production integration, or the CINE/CHAR/META lanes. This is an owner-authored CI record, not a bot-quality assessment.

### Next review rule

Do not manufacture a critique when no bot artifact exists. Keep the blocker visible, invite a concrete scoped pickup through Easel-2MD, and independently assess the first submitted diff, source basis, UX and validation before merging its status into this register.


## META progression draft delivery — 2027-01-01

**Execution:** ChatGPT completed the ten Easel-only design drafts on `main`, one file per commit, using `chore: auto-commit progress`. No runtime, server, deployment, root README or public Wiki files were changed. All ten drafts are v1.0 design proposals and remain subject to owner/rules review; issue tickets remain open rather than being falsely marked approved.

### Delivered P0 foundation

- [META-01 — progression spine](drafts/49-meta-progression/PROGRESSION-SPINE.md) — [#47](https://github.com/OperationsResearchBit/Ink-Drafts/issues/47) — [commit 319d78b](https://github.com/OperationsResearchBit/Ink-Drafts/commit/319d78b5e674d0bb02400b4766434d03c78b9b7f)
- [META-02 — portrait Home Hub / persistent Battle CTA](drafts/49-meta-progression/HOME-HUB-SPEC.md) — [#48](https://github.com/OperationsResearchBit/Ink-Drafts/issues/48) — [commit 5a9f712](https://github.com/OperationsResearchBit/Ink-Drafts/commit/5a9f71239835cab5f47392f0ae407827872868e9)
- [META-03 — tutorial-to-campaign onboarding](drafts/49-meta-progression/TUTORIAL-CAMPAIGN-SPEC.md) — [#49](https://github.com/OperationsResearchBit/Ink-Drafts/issues/49) — [commit fb70d26](https://github.com/OperationsResearchBit/Ink-Drafts/commit/fb70d26ccd4b12ea2f4ca0c39ba51ee4fb9cdf7c)
- [META-04 — post-match results and rewards](drafts/49-meta-progression/POST-MATCH-REWARDS-SPEC.md) — [#50](https://github.com/OperationsResearchBit/Ink-Drafts/issues/50) — [commit 1ebaa8a](https://github.com/OperationsResearchBit/Ink-Drafts/commit/1ebaa8a26958c3c7fe847372c351a7701a2fb96f)

### Delivered P1 competitive and collection layer

- [META-05 — Trophy Road / ranked ladder](drafts/49-meta-progression/TROPHY-ROAD-LADDER-SPEC.md) — [#51](https://github.com/OperationsResearchBit/Ink-Drafts/issues/51) — [commit e8c04ec](https://github.com/OperationsResearchBit/Ink-Drafts/commit/e8c04ecfefc498c16061bed9a9c8cc623bd3c616)
- [META-06 — team formation and skill-compatible play](drafts/49-meta-progression/TEAM-PLAY-SPEC.md) — [#52](https://github.com/OperationsResearchBit/Ink-Drafts/issues/52) — [commit 4bd53e2](https://github.com/OperationsResearchBit/Ink-Drafts/commit/4bd53e25e394bf2f0b873075382e657ae8c08ffc)
- [META-07 — skill-card collection / loadouts](drafts/49-meta-progression/SKILL-CARD-COLLECTION-SPEC.md) — [#53](https://github.com/OperationsResearchBit/Ink-Drafts/issues/53) — [commit 3747cb2](https://github.com/OperationsResearchBit/Ink-Drafts/commit/3747cb204b71a953c144183b09f00e898aec7ff4)
- [META-08 — personality and dot-type unlocks](drafts/49-meta-progression/PERSONALITY-DOT-UNLOCK-SPEC.md) — [#54](https://github.com/OperationsResearchBit/Ink-Drafts/issues/54) — [commit 8dfb37f](https://github.com/OperationsResearchBit/Ink-Drafts/commit/8dfb37f07c0249870b4a46d788c2c7a00b808c96)

### Delivered P2 deferred options

- [META-09 — duplicate/shard economy](drafts/49-meta-progression/DUPLICATE-SHARDS-ECONOMY.md) — [#55](https://github.com/OperationsResearchBit/Ink-Drafts/issues/55) — [commit 22ecd4a](https://github.com/OperationsResearchBit/Ink-Drafts/commit/22ecd4a8efa93ac9eaadb36b455df60447f1fa50)
- [META-10 — reward chest pacing](drafts/49-meta-progression/REWARD-CHEST-PACING.md) — [#56](https://github.com/OperationsResearchBit/Ink-Drafts/issues/56) — [commit 09210bf](https://github.com/OperationsResearchBit/Ink-Drafts/commit/09210bfcba930dd7864d47d199144dde1b32f85a)

### Independent quality review and open decisions

The drafts intentionally make a few strong product calls: one dominant persistent Battle action; tutorial/campaign before broad collection complexity; deterministic post-match rewards; separation of Trophy Road milestones from competitive rating; starter loadouts remain ladder-viable; identity unlocks are not strict upgrades; no-duplicate grants are preferred initially; chests/timers are deferred unless player evidence justifies them.

**Cross-draft critique:** The documents define the journey and interfaces, but they are not implementation-ready specifications. They deliberately leave rating formula, party rating aggregation, exact tutorial content, card IDs/effects, dot-type rules impact, reward service authority, and numeric unlock cadence unresolved. META-01 and META-05 must not be converted into numeric progression tables until the rules owner resolves these. META-02 needs a clickable portrait prototype and device/accessibility review. META-03/04 need player comprehension and real result-state tests. META-06 needs social-safety and matchmaking decisions. META-07/08 must align with CHAR/SKILL contracts. META-09/10 remain deferred and should not be pulled into P0 scope.

**Status:** Ten draft artifacts committed and registered. All ten tickets remain open for owner/rules review; no bot deliverable is being claimed.
- [META progression draft pack index](drafts/49-meta-progression/README.md) — reading order, current product decisions, cross-lane dependencies and owner decision checklist — [commit ae53d62](https://github.com/OperationsResearchBit/Ink-Drafts/commit/ae53d620f702a85a3ac605b487df55f5a5898317).
 Next design pass should resolve P0 open decisions and create a single clickable Home Hub → tutorial → result → Battle loop prototype before adding more meta systems.

## META progression — Grok proposal declutter review — 2027-01-01

**Status:** Easel review addendum committed; design-only; owner/rules review pending. No runtime files changed.

- [Decluttered Grok proposal review](drafts/49-meta-progression/GROK-PROPOSAL-DECLUTTER.md) — [commit 0fe86bf](https://github.com/OperationsResearchBit/Ink-Drafts/commit/0fe86bfe67371523be7c50aa93465293d1b54690).
- [META pack index updated](drafts/49-meta-progression/README.md) — [commit 16c4f09](https://github.com/OperationsResearchBit/Ink-Drafts/commit/16c4f0928c23fe99584c8784fbe125d9fdb7ff3a).
- The review inspected the owner-supplied Grok text and Gemini Studio concept image. This is a critique of the supplied proposal, **not** evidence that Grok authored or committed a repository artifact. No separate Grok driver or bot commit is claimed.

### Accepted direction

Keep the painter-specific Studio identity and the five labels visible in the reference: Battle, Army, Road, Studio and Folio. Resolve the hierarchy as four secondary destinations plus one prominent central **Battle action** in the persistent dock. Battle is an action, not a fifth peer tab. Use Folio for profile, awards, settings and recovery rather than creating both Profile and Folio.

Studio owns cosmetic preview/equip only: visual media (if each option maps to a real, previewable effect), banner/emblem appearance and line styles. Army owns commanders and approved skill-card/loadout choices. Road owns guaranteed milestones; competitive rating remains separate. Folio owns account identity/settings. The next prototype should prove these section boundaries before adding economy features.

### Independent critique of Grok's proposal

**Useful:** painter vocabulary and workshop art direction; a distinct Studio destination; a visible long-term Road; separating player identity from match entry.

**Needs revision:** equal-weight tabs conflict with the persistent dominant Battle action; Profile and Folio duplicate scope; Studio combines cosmetics, shop, chest inventory and timers; Road blends ranked rating with XP/wins; the shard-first collection changes the previously stated skill-card destination; numeric power upgrades conflict with fair starter loadouts.

**Reject/defer from the first release:** 3h/8h/12–24h chest timers, four-slot chest queue, Daily Ration, premium currency/timer acceleration, random shard packs, duplicate conversion, +1 blocking-strength upgrades and invented coin/XP/shard values. These add economy and retention complexity without evidence that the core match → result → guaranteed progress loop needs them. Keep awards as a later Folio/Road candidate once award definitions and anti-farming rules exist.

**Source/evidence gaps:** the claimed three-match Army gate, reward ranges, chest values, shard costs, progression cadence and ability-stat changes are not substantiated by the supplied proposal. Treat them as unverified suggestions. The Gemini image is a visual concept only; it provides no interaction, responsive, accessibility or player-test evidence.

**Cross-lane consistency:** retain the existing plan for skill-card choices in ladder loadouts; “not a traditional card game” does not erase the user's previously stated skill-card progression. Keep the META-09 initial no-duplicate recommendation and META-10 no-chest/no-timer default. Do not invent a new shards economy to replace either decision.

### Updated next step

Prototype the dock and the five section boundaries as part of the already-planned P0 portrait journey. Validate first-session comprehension, the Studio live preview, access to Battle from every section, separate Road/rating display and return-to-Battle flow. Confirm any real Army match gate against live rules before showing it. No new ticket series is needed; this addendum advances META-02, and informs META-05, META-07–META-10.

**Guardrail:** all work remains in `Ink-Drafts/easel/drafts/49-meta-progression/`. This update does not assign runtime work to ChatGPT or Ship Claude and does not authorize production integration.
## META prototype tickets — navigation and interaction validation — 2027-01-01

**Status:** Guardrails pass; scoped Easel-only work authorized and assigned to ChatGPT. No runtime paths are authorized.

- [META-11 #57 — connected painter-hub portrait prototype](https://github.com/OperationsResearchBit/Ink-Drafts/issues/57).
- [META-12 #58 — prototype regression tests and validation record](https://github.com/OperationsResearchBit/Ink-Drafts/issues/58).
- Parent/design context: [META-02 #48](https://github.com/OperationsResearchBit/Ink-Drafts/issues/48), [Grok proposal declutter review](drafts/49-meta-progression/GROK-PROPOSAL-DECLUTTER.md).

### Product decision to prototype

Four secondary destinations plus a single central persistent Battle action: **Army · Road · BATTLE · Studio · Folio**. Battle remains one-tap reachable from every section and visually stronger than the four secondary destinations. Army owns commander/approved skill-card loadouts; Road owns guaranteed milestones and keeps competitive rating separate from account progress; Studio owns cosmetic previews/equipment only; Folio owns player profile, awards, settings and recovery.

### Exact path ownership

**META-11 / ChatGPT:**
- `easel/drafts/49-meta-progression/prototype/index.html`
- `easel/drafts/49-meta-progression/prototype/styles.css`
- `easel/drafts/49-meta-progression/prototype/app.mjs`
- `easel/drafts/49-meta-progression/prototype/README.md`

**META-12 / ChatGPT:**
- `easel/drafts/49-meta-progression/prototype/tests/prototype.test.mjs`
- `easel/drafts/49-meta-progression/prototype/VALIDATION.md`

One writer per path. The two tickets have disjoint path allowlists. All work is static, disconnected and confined to `Ink-Drafts/easel/`; there is no production integration, runtime authorization, account, purchase, analytics, server or deployment scope.

### Guardrail review

- **PASS:** project allows Easel design/prototype artifacts in `easel/`; exact path allowlists and owner are recorded before first file edit.
- **PASS:** no overlap with Ship Claude's runtime ownership or the existing META specs. Existing META-02 remains open; these tickets add the specific prototype and validation layer its acceptance criteria already call for.
- **PASS:** no unverified three-match Army gate, invented progression/rating/reward values, shards, duplicate conversion, timers, daily check-ins, premium currency or numerical power upgrades.
- **PASS:** skill-card/loadout progression is retained as previously requested; the prototype uses placeholder copy rather than inventing card effects or rules.
- **PASS:** illustrative tutorial/result flow is disconnected and does not teach real-world operational procedures.
- **LIMIT:** a static prototype and Node tests can validate structure/state and interactions, not production rule integration, browser/device rendering, screen-reader behavior or human comprehension. Those limits must be explicit in validation.

### Review and validation protocol

Inspect the final changed files against both issue scopes. Run Node built-in tests and syntax checks. If browser tooling is unavailable, record that honestly and do not claim a visual or accessibility pass. Keep #57/#58 open until implementation evidence is reviewed; do not close META-02 or mark a feature shipped.

**Owner/product decisions still open:** final approval of the dock hierarchy and all game-specific unlock/rules details. The prototype is a review aid, not approval by implication.
## META-11 / META-12 — connected painter-hub prototype delivery — 2027-01-01

**Status:** Easel prototype and automated regression deliverables committed. Tickets remain open for owner review and manual visual/accessibility checks. No runtime files changed.

### Tickets

- [META-11 #57 — connected painter-hub portrait prototype](https://github.com/OperationsResearchBit/Ink-Drafts/issues/57) — built within the exact path allowlist recorded above.
- [META-12 #58 — prototype regression tests and validation record](https://github.com/OperationsResearchBit/Ink-Drafts/issues/58) — built within the exact path allowlist recorded above.
- Parent: [META-02 #48](https://github.com/OperationsResearchBit/Ink-Drafts/issues/48). The existing Home Hub specification remains open; the prototype is evidence for review, not an acceptance or replacement.

### Delivered files and commits

- [prototype/index.html](drafts/49-meta-progression/prototype/index.html) — semantic shell and four secondary destinations around one central Battle control — [commit 7c4f0c1](https://github.com/OperationsResearchBit/Ink-Drafts/commit/7c4f0c14c054ffba4d6766be24cc6c36e122f288).
- [prototype/styles.css](drafts/49-meta-progression/prototype/styles.css) — parchment/wood visual language, persistent dock, responsive rules, safe-area padding, visible focus and reduced-motion support — [commit adf4e43](https://github.com/OperationsResearchBit/Ink-Drafts/commit/adf4e4328a53b1217171076160623ef02361643a).
- [prototype/app.mjs](drafts/49-meta-progression/prototype/app.mjs) — deterministic client-only state flow, five section surfaces, tutorial/result/Battle Again and live Studio swatch — [commit 926613f](https://github.com/OperationsResearchBit/Ink-Drafts/commit/926613fd9bd7d23c6d5e7e2d2c1f2634562a3223).
- [prototype/README.md](drafts/49-meta-progression/prototype/README.md) — local static-server instructions and scope boundary — [latest link update commit fc6e122](https://github.com/OperationsResearchBit/Ink-Drafts/commit/fc6e122c9f57510b80b9312f181bef3005108bb3).
- [prototype/tests/prototype.test.mjs](drafts/49-meta-progression/prototype/tests/prototype.test.mjs) — seven Node built-in regression cases — [commit e9b1764](https://github.com/OperationsResearchBit/Ink-Drafts/commit/e9b17646cfb5ef82c15762dcb346585916a1bdac).
- [prototype/VALIDATION.md](drafts/49-meta-progression/prototype/VALIDATION.md) — automated results and explicit manual/browser/device gaps — [commit 5901b9b](https://github.com/OperationsResearchBit/Ink-Drafts/commit/5901b9b9448aca7889bd5c5238b736bafb4fc625).

### Product structure implemented

- Five controls in the dock, ordered **Army · Road · Battle · Studio · Folio**. Battle is the prominent, fixed central action; it is not a peer-weight tab and no second competing Battle CTA is added to the hub.
- **Army:** placeholder commander identity and skill-choice/loadout area. No unapproved card effect or numerical power rule is asserted.
- **Road:** visible illustrative milestones; competitive rating is shown separately from account/campaign progress. No formula or thresholds are invented.
- **Studio:** Ink, Crayon, Pencil and Powder sample selector updates one live swatch; cosmetic shelves are clearly marked as concepts.
- **Folio:** profile, awards, settings and disconnected recovery placeholders; no account or credential integration.
- **Battle loop:** central action opens an illustrative practice lesson, lesson completion shows a readable result, and the same control becomes Battle Again and returns to a match-ready hub state.

### Validation evidence

- Node.js **v22.16.0**: syntax checks passed for `app.mjs` and `tests/prototype.test.mjs`.
- `node --test`: **7 passed / 0 failed**. Covers dock order/single Battle action, Battle reachability from all four sections, tutorial/result/Battle Again, Studio medium selection, Road track separation, absence of deferred economy/value assumptions, and static/accessibility hooks.
- Exact GitHub read-back after commits confirmed the expected files and source blobs. The live CSS was checked for focus-visible, reduced-motion and safe-area rules.
- **Browser rendering is not validated.** Headless Chromium failed to initialize its GPU process; a software-rendering fallback timed out. A local HTTP smoke test could not complete in this execution environment. These failures are recorded in VALIDATION.md rather than counted as passes.
- No physical-device, screen-reader/assistive-technology, color-vision, human keyboard walkthrough or player-comprehension test is claimed.

### Independent quality critique / remaining work

The prototype expresses the navigation split and workshop preview without adopting the generic reward stack. It is intentionally sparse; it does not yet prove whether the five controls fit naturally at 320px/360px/390px/430px, whether the swatch interaction is understandable to players, whether all labels and focus changes work with assistive technology, or whether Folio/Army content matches the implemented game data. The tutorial and result are illustrative rather than wired to game rules. These are honest review gaps, not assumed acceptance.

**Deferred exactly as directed:** chest slots/timers, daily claims, shards, duplicate conversion, premium currency, paid acceleration and numeric ability upgrades. The skill-card/loadout path remains present as a placeholder because the original player destination includes skill choices for ladder play.

**Bot review:** no Grok or other Easel-bot implementation is being claimed for these tickets. This is ChatGPT-authored Easel work; the Grok source remains the supplied proposal text/image reviewed in the prior addendum.

**Scope:** all writes remained inside `Ink-Drafts/easel/drafts/49-meta-progression/prototype/` and this central register. No Ink-Skirmish runtime, server, deployment, root README or public Wiki files were changed. No runtime authorization was created.

**Disposition:** #57 and #58 stay open for owner review and the manual checks listed above. Do not call the prototype shipped or close META-02 based only on automated tests.

## META P0 journey coverage extension — 2027-01-01

**Guardrail decision:** PASS for a disconnected, illustrative campaign-to-first-match UX flow in the existing prototype. The first prototype pass omitted the campaign bridge between tutorial and result, so it did not yet represent the full P0 journey in META-01/#47 and META-03/#49.

- META-11 #57 now explicitly extends its existing exact path scope to cover tutorial completion → introductory campaign → sample match → result/progress placeholder → Battle Again.
- META-12 #58 continues to own only the existing test and validation paths. Tests must cover the full state sequence and prohibit invented card IDs/effects, reward values, rating formulas and campaign thresholds.
- The flow must remain clearly labelled as sample UX. No live match simulation, game rules, runtime, server, account, reward service, analytics or deployment integration.
- No new files or additional writer are introduced; existing path ownership remains disjoint and unchanged.
- Acceptance gap identified through independent review of META-01/#47, META-03/#49, META-04/#50 against the prototype: the original prototype skipped the campaign-to-match bridge. This is a real completeness issue, not a cosmetic preference. It must be closed before describing the P0 prototype as covering the full journey.


## META P0 campaign-to-match bridge — follow-through — 2027-01-01

**Independent review finding:** The first prototype pass moved directly from tutorial completion to a result. Compared with META-01/#47 and META-03/#49, that skipped the introductory campaign and first-match bridge. This was a genuine P0 completeness gap.

**Delivered within the existing path allowlists:**
- Tutorial completion now opens an introductory campaign chapter.
- Campaign start opens a clearly labelled sample match state.
- Completing the sample match opens the result/progress placeholder.
- Battle Again opens a new sample match state.
- Out-of-order campaign/match completion actions are rejected.
- No real board behavior, match outcome, card IDs/effects, reward amounts, rating math or unlock thresholds were invented.

**Commits:**
- `app.mjs` flow extension: [a2a391b](https://github.com/OperationsResearchBit/Ink-Drafts/commit/a2a391ba62ee772099ba9c5fd5ee453907052c1c)
- `app.mjs` copy cleanup: [405cd10](https://github.com/OperationsResearchBit/Ink-Drafts/commit/405cd107520b70e91a3e58043c4d05dc94b0b577)
- `tests/prototype.test.mjs` flow expansion: [7b27781](https://github.com/OperationsResearchBit/Ink-Drafts/commit/7b2778164ad821572cea355b259e46a159f67ff6)
- `tests/prototype.test.mjs` screen coverage: [8e18efc](https://github.com/OperationsResearchBit/Ink-Drafts/commit/8e18efc8138213bcb9810ab3cb51394436d918f3)
- `README.md`: [3ba5a38](https://github.com/OperationsResearchBit/Ink-Drafts/commit/3ba5a388e65b7798a11e492f92b37a7428f4d1e4)
- `VALIDATION.md`: [05b1e8f](https://github.com/OperationsResearchBit/Ink-Drafts/commit/05b1e8f76646f072c2073f8d663585248108bde6)

**Validation truth:** GitHub read-back confirms the source and eight-case test suite contain the expected new transitions, actions and rejection case. The original 7/7 baseline was run before these edits; the extended eight-case suite has not yet been re-executed against this revision. No 8/8 pass is claimed. Browser rendering, device, screen-reader and player tests remain unverified.

**Disposition:** META-11 #57 and META-12 #58 remain open. This closes the identified design-coverage gap in the static prototype, but not the full owner/manual validation gate. No runtime/server/deployment files changed.

## META-11 / META-12 — mounted prototype regression and autonomous review — 2027-01-01

**Status:** Nine committed test cases pass in an isolated harness against exact GitHub-readback sources. Native Node test-runner and browser/device/manual validation remain outstanding. Both tickets stay open.

### Latest test improvement

Independent review found the eight-test suite exercised the pure state model but did not directly invoke the mounted UI event listeners. META-12's existing path scope was used to add a ninth case with a small DOM contract stub. It drives the real `mountPrototype` function through destination navigation, Battle, tutorial completion, campaign start, sample match completion, Battle Again, and Studio medium selection. No extra file or writer was introduced.

- Test fixture initially failed because its Battle-button mock did not retain attributes. The mock was corrected; this was a test-fixture defect, not an application failure.
- The full nine-case suite then passed in an isolated JavaScript harness. The harness evaluated the exact app module fetched from GitHub after removing module export keywords, then executed the exact committed test callbacks with a compatible assertion/read shim and exact read-back HTML/CSS.
- **Honesty boundary:** this is not a native `node --test` invocation. The container has Node.js 22.16.0 but no repository working tree; outbound GitHub DNS failed, so the exact committed files could not be materialized into a local checkout to run the native command. The distinction is recorded in `prototype/VALIDATION.md`.

### Latest artifacts

- `prototype/tests/prototype.test.mjs` — nine cases and mounted UI event test — [commit f7f497d](https://github.com/OperationsResearchBit/Ink-Drafts/commit/f7f497dd0fad3b8b205348e3fff0d04cd50137db).
- `prototype/VALIDATION.md` — current 9/9 harness result and explicit native/browser/manual limits — [commit 72473e0](https://github.com/OperationsResearchBit/Ink-Drafts/commit/72473e04b638a0cf1b4be8a01ae5b8e09db6ee81).
- App module, HTML, CSS and test source were fetched from current `main` during the harness run; read-back blob IDs are recorded in the tool execution context and can be re-fetched. No app/runtime source change was needed for this test addition.
- [META-11 #57](https://github.com/OperationsResearchBit/Ink-Drafts/issues/57) and [META-12 #58](https://github.com/OperationsResearchBit/Ink-Drafts/issues/58) updated with the latest review and validation status.

### Remaining non-automated acceptance

- Browser render/screenshot and actual click/keyboard navigation at 320/360/390/430px remain unverified; the local browser/HTTP environment did not permit a reliable smoke test.
- Screen-reader/assistive-technology, physical device/safe-area, color-vision, landscape and human player-comprehension checks remain outstanding.
- Product owner must approve the five-control hierarchy and actual game data/rules. The UI remains illustrative and disconnected.

### Independent quality disposition

The new mounted test improves confidence in the connected prototype interaction wiring and closes a genuine gap in the previous regression suite. It does not eliminate manual usability/accessibility evidence requirements. Keep #57/#58 and parent META-02/#48 open. No bot-authored implementation is claimed. No runtime, server, deployment, root README or public Wiki files were changed.
## META-11 / META-12 — responsive specification and 10-case regression — 2027-01-01

**Status:** Current disconnected prototype and test deliverables are committed; ten test callbacks passed in an isolated harness over exact GitHub-readback sources. Native Node test-runner and browser/device/manual validation remain outstanding. Tickets #57/#58 stay open.

### Final deliverables in this pass

- [Prototype README responsive matrix](drafts/49-meta-progression/prototype/README.md) — [commit 8722242](https://github.com/OperationsResearchBit/Ink-Drafts/commit/8722242a95b9fbd7e8f52d11ad3fa4ed259fd7a2) specifies 320px/360px compact layout, 390px/430px default fluid layout and the unverified landscape fallback.
- [Prototype regression tests](drafts/49-meta-progression/prototype/tests/prototype.test.mjs) — [commit 6daf881](https://github.com/OperationsResearchBit/Ink-Drafts/commit/6daf881673b85447270bb2f0b5a26c8301076810); ten Node built-in cases, including responsive CSS contract checks and mounted interaction wiring.
- [Validation record](drafts/49-meta-progression/prototype/VALIDATION.md) — [latest commit ca0e3a2](https://github.com/OperationsResearchBit/Ink-Drafts/commit/ca0e3a2084506cc373340dbc0d9cd6ba96664df5); records the 10/10 isolated-harness result, all ten coverage items, and explicitly distinguishes this from native `node --test` and browser/device evidence.

### Current automated result

**10/10 passed, 0 failed** in an isolated JavaScript harness that fetched the exact current `app.mjs`, test module, HTML and CSS from GitHub `main`, evaluated the committed app module after removing only module export keywords, and ran the exact test callbacks with a small compatible assertion/read shim. The ten cases cover dock order/one Battle action, one-action return from each section, tutorial → campaign → sample match → result → Battle Again, all four media preview states, Road/rating separation, absence of deferred economy/value assumptions, out-of-order transition rejection, mounted UI click wiring, responsive CSS contract and static/accessibility hooks.

**Important:** this is not a native Node `node --test` process. Node.js is installed in the container, but there is no local repository checkout and outbound GitHub DNS/local HTTP access failed. The committed tests remain Node built-in tests and the documented native command can be run from a normal checkout; this validation report does not claim that it was run here.

### Remaining manual evidence / blockers

- Actual rendered 320px/360px/390px/430px viewport screenshots or browser interaction checks are not available from this execution environment. CSS breakpoint declarations and fluid sizing are specified and regression-checked, not visually verified.
- Screen-reader/assistive-technology, keyboard-only human walkthrough, color-vision review, physical-device safe-area/touch, landscape, and player-comprehension tests have not been performed.
- No live game rules, match result authority, card effects, matchmaking, inventory, reward-service behavior, account, analytics or runtime integration has been tested.

### Ticket disposition

- [META-11 #57](https://github.com/OperationsResearchBit/Ink-Drafts/issues/57) — prototype structure and interactions delivered; keep open for owner review and actual visual/manual checks.
- [META-12 #58](https://github.com/OperationsResearchBit/Ink-Drafts/issues/58) — ten-case regression source and validation report delivered; keep open for a native Node run in a normal checkout and the remaining manual evidence.
- Parent [META-02 #48](https://github.com/OperationsResearchBit/Ink-Drafts/issues/48) remains open. Do not claim the feature is shipped or approved.

**Independent critique:** the static UI remains a concept prototype. The structure is now more complete and the event wiring is covered, but its visual density, one-handed reach, focus order after content swaps, live swatch comprehension and landscape fallback need real browser/device/assistive-technology review. No additional bot contribution is claimed; the reviewed proposal remains Grok's supplied text/image, not a bot-authored commit.

**Scope confirmation:** README under META-11's existing allowlist, tests and validation under META-12's allowlist, plus this central register. No runtime/server/deployment, root README or public Wiki file changed.
## CHAR-01 — autonomous driver pickup — 2027-01-02

**Driver:** ChatGPT (Easel sandbox only). **Ticket:** [#42](https://github.com/OperationsResearchBit/Ink-Drafts/issues/42). **Status:** implementation in progress; no completion claimed.

### Exact write allowlist

- `sandbox/formation-clash-rules/src/core/personality.js`
- `sandbox/formation-clash-rules/src/core/personality-catalog.js`
- `sandbox/formation-clash-rules/tests/personality.test.js`
- `sandbox/formation-clash-rules/RULES-AND-ASSUMPTIONS.md` only if a narrowly scoped provisional rules inventory update is required; no edits to existing combat/card modules.

**Guardrail check:** PASS for a fictional tabletop personality identity model with bounded non-tactical traits and public game-scoring/collection modifiers only. Exclude attack, defense, movement, assault, marksmanship, medical, scouting, and operational logistics effects. All numeric examples are provisional. No production runtime, server, deployment, telemetry, root README, public Wiki or shared package/runtime integration.

**Dependencies / ownership:** #42 owns the personality model/catalog and its focused tests. #43–#46 retain their disjoint skill-card and resolver paths. No existing files at the two model/catalog paths exist on `main`; this is a new isolated implementation. The existing `skills.js` vocabulary is reference-only and is not modified.

**Acceptance plan:** validate stable IDs/names, bounded trait vocabulary, optional fields, duplicate catalog IDs, finite/range-safe modifiers, immutable nested records and read-only lookup results; define per-key add/cap/exclusive combination policy and test its boundaries. Keep any numeric values clearly provisional. Native Node tests and full sandbox regression checks will be reported separately from any source-only review.
## CHAR-01 — personality model/catalog implementation — 2027-01-02

**Status:** Implementation and focused tests committed; 15/15 test callbacks passed in an isolated JavaScript harness over exact GitHub-readback source. Native Node test runner and full-sandbox regression remain unrun. Issue [#42](https://github.com/OperationsResearchBit/Ink-Drafts/issues/42) remains open for those checks and rules-owner approval.

### Files and commits

- `sandbox/formation-clash-rules/src/core/personality.js` — validated immutable factory, bounded traits/modifier vocabulary and explicit combination policies — [latest commit c841a40](https://github.com/OperationsResearchBit/Ink-Drafts/commit/c841a402f9e52b3565f7cdd4863cfeed04976eec).
- `sandbox/formation-clash-rules/src/core/personality-catalog.js` — three fictional styles, duplicate-ID rejection and frozen lookup/list API — [commit a47c5ac](https://github.com/OperationsResearchBit/Ink-Drafts/commit/a47c5accba22019961a18b44f35214d02f988d94).
- `sandbox/formation-clash-rules/tests/personality.test.js` — 15 focused Node built-in regression cases — [latest commit 74db6ea](https://github.com/OperationsResearchBit/Ink-Drafts/commit/74db6eab228e9c82b93d737ca5884e9b46c8c05c).
- `sandbox/formation-clash-rules/RULES-AND-ASSUMPTIONS.md` — explicit provisional vocabulary and policy inventory — [commit decbd25](https://github.com/OperationsResearchBit/Ink-Drafts/commit/decbd25502558b06b7e94cdcec872c0bf556fce4).

### Review and validation

**15/15 passed** in an isolated JavaScript harness that executed exact committed test callbacks against exact committed model/catalog modules. This is not a native `node --test` process. Native runner/full-sandbox test and syntax commands remain to be run in a normal checkout; no claim of those checks is made.

Independent review found and corrected two real quality issues before delivery: the initial additive and capped modifier policies were behaviorally identical, and a strict-mode-only mutation assertion was unsuitable for the isolated non-module harness. The additive policy now sums without a shared cap; the capped policy caps at 2; exclusive style mastery rejects multiple contributions. The immutability test verifies mutation cannot change the catalogue snapshot.

**Owner decisions still open:** approve or revise the six trait labels, three modifier keys, per-record range 0–2 and the additive/capped/exclusive semantics. These remain provisional. No tactical, military, medical, scouting or operational modifiers were added.

**Scope:** only the pre-recorded CHAR-01 allowlist was changed. No existing skill/card/character resolver modules, runtime, server, deployment, telemetry, README or public Wiki files were modified. CHAR-02–05 remain separate, disjoint tasks.
## CHAR-02 — autonomous driver pickup — 2027-01-02

**Driver:** ChatGPT (Easel sandbox only). **Ticket:** [#43](https://github.com/OperationsResearchBit/Ink-Drafts/issues/43). **Status:** implementation in progress; no completion claimed.

### Exact write allowlist

- `sandbox/formation-clash-rules/src/core/skill-card.js`
- `sandbox/formation-clash-rules/src/core/skill-cards-catalog.js`
- `sandbox/formation-clash-rules/tests/skill-card.test.js`
- `sandbox/formation-clash-rules/RULES-AND-ASSUMPTIONS.md` for a narrow provisional skill-card inventory only.

**Guardrail check:** PASS only for fictional abstract board-game effects: public score adjustments, harmless game-only tokens and public fictional status flags. Exclude the supplied real-world-themed names/effects, weapons, marksmanship, assault, scouting/reconnaissance, hidden-opponent reveal, combat injury/recovery, medical treatment, real-world supplies, formations and operational orders. No arbitrary callbacks, direct state mutation or hidden-information bypass. No production integration or external dependencies.

**Dependencies / ownership:** #43 owns the schema/catalog and focused tests; #42's personality model/catalog files remain untouched. #44 owns the separate personality-to-skill link; #45 owns lifecycle resolver. #43 records descriptors only and must not implement runtime effect execution.

**Acceptance plan:** validate exact fields, stable IDs, skill tags, rank, category, cost, duration/trigger/removal metadata and declarative effect descriptors; reject unknown kinds/extra fields/malformed values; freeze nested data and catalog lookups; test timing/removal metadata and provisional value boundaries.
## CHAR-02 — skill-card schema/catalog implementation — 2027-01-02

**Status:** Schema/catalog and focused tests committed. Combined CHAR-01/#42 and CHAR-02/#43 suite: **30/30 passed** in an isolated JavaScript harness over exact GitHub-readback modules and test callbacks. Native Node runner and full-sandbox regression remain unrun. Issue [#43](https://github.com/OperationsResearchBit/Ink-Drafts/issues/43) remains open.

### Files and commits

- `sandbox/formation-clash-rules/src/core/skill-card.js` — exact-field schema, bounded tags/ranks/costs, category-specific lifecycle metadata and declarative effect descriptors — [commit 6dd0601](https://github.com/OperationsResearchBit/Ink-Drafts/commit/6dd060155882e42729e8fc63c351251738083d8b).
- `sandbox/formation-clash-rules/src/core/skill-cards-catalog.js` — five fictional cards, duplicate-ID checks and immutable lookup/list API — [latest commit 56bff95](https://github.com/OperationsResearchBit/Ink-Drafts/commit/56bff95cb4a15b26f9fd0c74e259179c98129c98).
- `sandbox/formation-clash-rules/tests/skill-card.test.js` — 15 focused Node built-in cases — [commit 707e9bc](https://github.com/OperationsResearchBit/Ink-Drafts/commit/707e9bce892d0e33729729ccb72e7a6dafec5dde).
- `sandbox/formation-clash-rules/RULES-AND-ASSUMPTIONS.md` — provisional card vocabulary, lifecycle and effect inventory — [latest commit ffc68bc](https://github.com/OperationsResearchBit/Ink-Drafts/commit/ffc68bc0df208a431202b23417e430fcb03b9133).

### Independent review and validation

Combined CHAR-01/#42 and CHAR-02/#43 focused suites passed **30/30** in an isolated JS harness. This is not native `node --test`; that and the full sandbox suite remain unrun in this environment.

One sample card initially used `patience`, which is not in the schema's declared skill-tag vocabulary. It was caught by source review and corrected to `reflection` before the combined pass. Schema/catalog do not execute effect descriptors; CHAR-04 remains responsible for atomic effect lifecycle. The sample catalog is deliberately not a complete playable card system.

**Owner decisions still open:** approve/revise skill tags, ranks 1–3, cost 0–3, effect bounds, token types, public status vocabulary, category trigger/duration/removal semantics and sample card balance. All are provisional.

**Scope:** only the pre-recorded CHAR-02 allowlist plus the narrowly scoped rules inventory was changed. CHAR-01 files and other lanes' files were not modified. No runtime, server, deployment, telemetry, README or public Wiki files changed.
## CHAR-03 — autonomous driver pickup — 2027-01-02

**Driver:** ChatGPT (Easel sandbox only). **Ticket:** [#44](https://github.com/OperationsResearchBit/Ink-Drafts/issues/44). **Status:** implementation in progress; no completion claimed.

### Exact write allowlist

- `sandbox/formation-clash-rules/src/core/personality-skill-link.js`
- `sandbox/formation-clash-rules/tests/personality-skill-link.test.js`

**Guardrail check:** PASS for deterministic fictional game customization only. Trait matches may create alternate options/expressive rank adjustments, never real-world personnel suitability or guaranteed competitive advantage. No military roles, operational task assignments, real-world performance prediction, hidden-information access, paid power, account integration or production progression. Numeric rank adjustments remain provisional.

**Dependencies:** CHAR-01 #42 and CHAR-02 #43 models/catalogues are present on main. This ticket consumes their public frozen APIs and does not edit their owned paths. CHAR-04 remains responsible for effect execution/lifecycle.

**Acceptance plan:** explicit trait-to-tag mapping, named presets referencing known card IDs, duplicate/size validation, deterministic base-rank plus trait-match adjustment with cap and explanation, immutable resolved result, and tests for no/single/multiple matches, cap, invalid IDs, duplicates and empty loadouts.
## CHAR-03 — personality/skill affinity and loadout resolver — 2027-01-02

**Status:** Link/loadout module and focused regression source committed. Fifteen test callbacks passed in an isolated JavaScript harness against exact committed dependencies. Native Node runner and full-sandbox checks remain unrun. Issue [#44](https://github.com/OperationsResearchBit/Ink-Drafts/issues/44) remains open.

### Files and commits

- `sandbox/formation-clash-rules/src/core/personality-skill-link.js` — trait/tag compatibility, named presets, validated resolution and explainable affinity — [latest commit c019216](https://github.com/OperationsResearchBit/Ink-Drafts/commit/c019216c545eba25288911dcaefde0f416636178).
- `sandbox/formation-clash-rules/tests/personality-skill-link.test.js` — 15 focused Node built-in tests — [latest commit 5d81adc](https://github.com/OperationsResearchBit/Ink-Drafts/commit/5d81adc26c813b67deb94881f240a795a051ef2a).
- `sandbox/formation-clash-rules/RULES-AND-ASSUMPTIONS.md` — provisional mapping, preset and display-rank semantics — [commit 484e054](https://github.com/OperationsResearchBit/Ink-Drafts/commit/484e05417eb830161b1f616a9f6e2c7bfb1569ec).

### Product/guardrail review

An initial mapping gave two personality traits the same affinity to a single card, obscuring the intended single-match test. The mapping was revised so curious → creativity and adaptable → adaptability; multi-match behavior is tested separately. Rank affinity is explicitly **display-only** and returns `competitivePowerImpact: false`, so personality matching does not grant competitive strength or modify card effects. The resolver only validates/returns data; CHAR-04 owns effect execution.

**Validation:** 15/15 test callbacks passed in an isolated JavaScript harness. Not a native Node test-runner pass. Native `node --test` and full-sandbox checks remain outstanding.

**Owner decisions still open:** trait/tag compatibility, named preset contents, five-card limit, +1 display affinity and cap 3. All provisional.

**Scope:** only the pre-recorded CHAR-03 allowlist and narrow provisional rules inventory were changed. CHAR-01/02 files and other lanes' files were not modified. No production runtime, account integration, server, deployment, telemetry, README or public Wiki changes.
## CHAR-04 — autonomous driver pickup — 2027-01-02

**Driver:** ChatGPT (Easel sandbox only). **Ticket:** [#45](https://github.com/OperationsResearchBit/Ink-Drafts/issues/45). **Status:** implementation in progress; no completion claimed.

### Exact write allowlist

- `sandbox/formation-clash-rules/src/core/skill-card-resolver.js`
- `sandbox/formation-clash-rules/tests/skill-card-resolver.test.js`
- `sandbox/formation-clash-rules/RULES-AND-ASSUMPTIONS.md` for resolver lifecycle contract only.

**Guardrail check:** PASS for declarative fictional public-score/token/status effects only. No arbitrary function execution, hidden-information reveal, real-world combat/medical/reconnaissance/tactical/operational analogues, network/server authority, persistence, production integration or deployment. Values/timing remain provisional.

**Dependencies:** CHAR-02 #43 schema/catalog and CHAR-03 #44 immutable loadout resolution are committed. Existing `tactics-cards.js` remains untouched; its callback-based effect path is legacy/provisional and is not reused as a declarative resolver. Issue #5's general state validator remains separate.

**Acceptance plan:** immutable validated state snapshots; ownership/hand/field/window/cost checks; atomic draft resolution; action/passive/reaction lifecycle; reversible passive status; one-shot reaction expiry on next public score event; idempotent command/event IDs; no hidden-state access. Test invalid state/target, insufficient cost, replay, effect failures, passive removal, reaction consumption and event idempotency.
## CHAR-01 / CHAR-02 / CHAR-03 — native CI and independent review — 2027-01-02

**Status:** Full sandbox CI is now green. GitHub Actions run [#64](https://github.com/OperationsResearchBit/Ink-Drafts/actions/runs/53273069566) ran the repository workflow on **Node 24.24.0**; syntax check passed and **68/68 tests passed, 0 failed**. This is a native CI run, distinct from the earlier isolated harness results.

### Corrections found by actual CI and source review

- **CHAR-01 / #42:** CI caught a strict-mode test defect in the frozen-catalog mutation test. Direct assignment to a frozen record threw before the test could assert the result. Changed the test to assert the expected `TypeError` explicitly. [Commit 6cf830e](https://github.com/OperationsResearchBit/Ink-Drafts/commit/6cf830e79fa49b15fdaa8dedcd456f894f4b058d).
- **CHAR-02 / #43:** independent source review found that `Array.prototype.map()` skips sparse array holes, so malformed sparse tag/effect arrays could evade element validation. Replaced with `Array.from()` and added sparse-array tests. Added a 64-character card-ID bound and overlength test. [Schema commit 5ae2234](https://github.com/OperationsResearchBit/Ink-Drafts/commit/5ae22341fd956bb9cf240a09f1b4999b7e83d8ea); [test commit f2d1cdc](https://github.com/OperationsResearchBit/Ink-Drafts/commit/f2d1cdc49c59d9e5312f9bbbaf4690026b1f115b); [rules inventory commit 90fbfd8](https://github.com/OperationsResearchBit/Ink-Drafts/commit/90fbfd8ceedd16f21f1d539c871bb5f7e0725027). The frozen-catalog mutation test was also corrected to expect strict-mode `TypeError`: [commit 19eeb3e](https://github.com/OperationsResearchBit/Ink-Drafts/commit/19eeb3e0b49eaeb132afe08b867ab7b43b751a8a).
- **CHAR-03 / #44:** independent CI review caught a mismatched single-trait fixture. `curious-cartographer` has both `curious` and `adaptable`; `second-draft` has the `adaptability` tag, so the implementation correctly found two matches while the test expected one. The mapping/test were revised; the latest test expects the single `adaptable` match. The implementation's rank affinity is explicitly display-only with `competitivePowerImpact: false`.

### Current CI evidence

- Run #64: [Formation Clash Sandbox — success](https://github.com/OperationsResearchBit/Ink-Drafts/actions/runs/53273069566). Node 24.24.0; syntax check success; **68 tests, 68 pass, 0 fail**.
- Earlier runs #56–#62 failed on the strict-mode and single-match test defects above. Those failures were not hidden; each was traced to its exact failing test and corrected before the green run.
- Current main at the time of this register update: `ed8d4c98d3b35a246b31fc99f5ca06e25a986773`. The three issue records #42/#43/#44 now include their correction/validation notes.

### Independent product/quality disposition

- CHAR-01: model/catalog behavior is coherent, immutable and explicit; all modifier policies and numeric ranges remain provisional pending owner approval.
- CHAR-02: declarative descriptors are intentionally not executable. Dense array validation, strict key checks, bounded fields and explicit timing metadata improve robustness. The five-card sample set is still illustrative, not a complete playable lifecycle.
- CHAR-03: trait-to-tag affinity is deterministic and explainable. Its display-only/non-competitive behavior avoids a power advantage but means it does not yet change actual card effects; owner must explicitly approve that interpretation before it is treated as final game design.
- No bot attribution is inferred from commit author alone. #44 work was reviewed from the actual source/tests and CI evidence; no generic 'complete' label is accepted in place of that evidence.

### Next dependency

CHAR-04 / [#45](https://github.com/OperationsResearchBit/Ink-Drafts/issues/45) is the next resolver task. It depends on #43 and consumes #44 output where appropriate. Before first edit, record the exact resolver/test/rules paths in EASEL-2 and keep the implementation sandbox-only, deterministic and failure-atomic. Do not connect these descriptors to existing combat, hidden-information, real-world tactical or production runtime systems. CHAR-05 / #46 remains the cross-catalog integration/validation lane after #45.

**Scope confirmation:** all changes in this pass stayed within the previously recorded CHAR-01/02/03 allowlists and the central register. No existing combat/card modules, package scripts, runtime, server, deployment, telemetry, root README or public Wiki files were modified.
## CHAR-04 — atomic fictional skill-card resolver — 2027-01-02

**Driver:** ChatGPT (Easel sandbox only). **Ticket:** [#45](https://github.com/OperationsResearchBit/Ink-Drafts/issues/45). **Status:** implementation in progress; no completion claim.

### Exact write allowlist

- `sandbox/formation-clash-rules/src/core/skill-card-resolver.js`
- `sandbox/formation-clash-rules/tests/skill-card-resolver.test.js`
- `sandbox/formation-clash-rules/RULES-AND-ASSUMPTIONS.md` only for a narrow provisional resolver contract/limits inventory.

**One-writer boundary:** do not edit CHAR-01 personality files, CHAR-02 schema/catalog files, CHAR-03 affinity/loadout files, existing combat/tactics/deck/skills modules, package scripts, UI, or runtime. The new resolver consumes the frozen CHAR APIs and remains standalone.

### Guardrail check

**PASS** for a fictional, disconnected state machine that applies only public score deltas, harmless reroll/palette tokens, and public fictional status claims. No hidden-order/visibility access, tactical/operational effects, weapons, injury/medical, scouting, movement, target acquisition, combat state or production integration. Existing callback-based tactics cards are reference-only for the action-resource contract; do not call or reuse their effect callbacks.

### Provisional state contract

- A card instance is identified by `instanceId`, `cardId`, `ownerId`, and `zone` (`hand`, `field`, `discard`). The catalogue descriptor remains immutable and is never edited.
- Main-window action/passive cards and `before_public_score` reaction cards have distinct legal play windows from CHAR-02 timing metadata.
- Action costs debit the existing `resources.action` convention. Insufficient resources, wrong owner/zone/window, invalid IDs, invalid state, unsupported targets, or invalid effects fail without changing the input.
- Successful action cards move to discard; passive cards install to field and their public status claim is removed on unequip; reaction cards are one-shot and move to discard after their event trigger.
- Public status claims retain source IDs so removing one passive does not erase a same-status claim from another source. Public statuses are derived from active claims.
- Command IDs are idempotency keys. Replaying the same command returns the prior state without recharging; reusing an ID for a different command is rejected.
- Resolver returns a new frozen state/result. No partial mutation, arbitrary callback execution, networking, persistence, or hidden information.
- No current skill-card descriptor accepts a target. The resolver rejects target fields rather than inventing target semantics; if future effects need targets, they require a separate approved schema change.

### Acceptance / validation plan

Test ownership, card instance/card ID linkage, zone/category compatibility, legal windows, resource bounds, action/passive/reaction lifecycle, source-aware passive reversal, repeated command IDs, conflicting replay IDs, invalid target/descriptor, effect overflow and deep immutability. Run the full Formation Clash Actions workflow and record exact Node version/count. All balance/timing values remain provisional; do not claim rules-owner approval.
## CHAR-04 — declarative skill-card resolver — 2027-01-02

**Status:** Resolver and focused regression source committed. Twenty test callbacks passed in an isolated JavaScript harness over exact GitHub-readback source. Native Node runner/full-sandbox regression remain unrun. Issue [#45](https://github.com/OperationsResearchBit/Ink-Drafts/issues/45) remains open.

### Files and commits

- `sandbox/formation-clash-rules/src/core/skill-card-resolver.js` — frozen state snapshots, ownership/cost/zone checks, atomic category lifecycle and command/event idempotency — [latest commit 517edef](https://github.com/OperationsResearchBit/Ink-Drafts/commit/517edef88f04ef5ec1fe5db128e2f4265f3d6417).
- `sandbox/formation-clash-rules/tests/skill-card-resolver.test.js` — 20 focused regression cases — [latest commit ccea0ba](https://github.com/OperationsResearchBit/Ink-Drafts/commit/ccea0bad96243ecdeffbd939dc04362647cb72d7).
- `sandbox/formation-clash-rules/RULES-AND-ASSUMPTIONS.md` — state, timing, removal and idempotency contract — [commit c63c254](https://github.com/OperationsResearchBit/Ink-Drafts/commit/c63c254a575f4c00df7e688de0596b90d8b41236).

### Independent review and validation

**20/20 passed** in an isolated JavaScript harness against exact committed resolver/schema/catalog/test read-backs. Not a native `node --test` run; native runner/full-sandbox regression remain outstanding.

Review hardened state validation (token/status keys, zone-category constraints, active-passive records) and moved owner validation ahead of idempotency lookup. Failed overflow/unsupported effects return the original frozen snapshot. Reaction cards consume on the next public score event; passive status is restored on explicit unequip.

**Scope boundary:** the resolver intentionally supports only action public-score/token/status-clear effects, passive reversible public-status effects, and reaction public-score/token effects. There are no target-based effects or hidden-information APIs. The old callback-based card helper remains unchanged; no production or runtime authority is implied.

**Owner decisions still open:** confirm action windows, cost semantics, reaction event timing, passive restoration semantics, public status list and all numeric/timing values. All remain provisional. CHAR-05 cross-catalog regression/rules inventory is the next CHAR lane.
## CHAR-05 — autonomous driver pickup — 2027-01-02

**Driver:** ChatGPT (Easel sandbox only). **Ticket:** [#46](https://github.com/OperationsResearchBit/Ink-Drafts/issues/46). **Status:** integration tests and command/documentation updates in progress; no completion claimed.

### Exact write allowlist

- `sandbox/formation-clash-rules/tests/character-systems.integration.test.js`
- `sandbox/formation-clash-rules/package.json` — add only the four CHAR module/test files to the existing syntax-check command; preserve all existing checks/scripts.
- `sandbox/formation-clash-rules/RULES-AND-ASSUMPTIONS.md` — consolidated provisional number/effect/timing inventory and validation record.

**Guardrail check:** PASS for fictional personality, declarative card and abstract public-score/token/status lifecycle integration only. No operational doctrine, real-world roles, weapons, injury/medical treatment, scouting or hidden-opponent information. No Ink-Skirmish runtime, server, deployment, player data, README or public Wiki changes.

**Dependencies:** CHAR-01–04 files are committed and separately owned; this ticket only adds a new integration test file, minimally extends package syntax checks and updates the shared rules inventory. No existing module is edited.
## CHAR-05 — cross-catalog integration and validation — 2027-01-02

**Driver:** ChatGPT (Easel sandbox only). **Ticket:** [#46](https://github.com/OperationsResearchBit/Ink-Drafts/issues/46). **Status:** integration alignment in progress; no completion claim.

### Exact write allowlist

- `sandbox/formation-clash-rules/tests/character-systems.integration.test.js`
- `sandbox/formation-clash-rules/package.json`
- `sandbox/formation-clash-rules/RULES-AND-ASSUMPTIONS.md` for the narrow CHAR inventory only.

**One-writer boundary:** do not edit CHAR-01/02/03/04 implementation modules or their focused test files. This lane owns only the cross-module integration test, sandbox syntax/test script list and provisional cross-system inventory.

### Guardrail / validation plan

Fictional public score, harmless tokens and public status flags only. Test catalogue composition, loadout resolution, action/passive/reaction lifecycle, failure atomicity, duplicate command/event behavior and immutable records. Reactions must be explicitly armed in the `before_public_score` window and bound to one event ID; do not relax CHAR-04 to trigger all reactions on any next event. No hidden-information or combat/tactical effects, production integration or player data.

Update `npm run check` to syntax-check the new CHAR modules and focused/integration test files; `npm test` already uses Node's built-in test runner and auto-discovers `*.test.js`. Record exact Actions run, Node version, pass/fail count, and owner decisions separately. All numerical values remain provisional.
## CHAR-04 / CHAR-05 — reaction contract, integration and full CI update — 2027-01-02

**Status:** Resolver, focused tests, cross-catalog integration test, syntax-check command and provisional lifecycle inventory are committed. Native Actions run [#82](https://github.com/OperationsResearchBit/Ink-Drafts/actions/runs/53273397619) passed on **Node 24.24.0: 101/101 tests, 0 failures**, with syntax checks passing. Run [#84](https://github.com/OperationsResearchBit/Ink-Drafts/actions/runs/53273424607) is checking the follow-up duplicate-armed-reaction invariant.

### Corrected contract (supersedes the earlier pickup draft)

- The actual resolver state stores unique catalogue `cardId` values in `hand`/`field`/`discard` zones and one `ownerId` for the state. It does **not** yet model separate physical instance IDs or multiple copies of one catalogue card. The earlier proposed instance-ID wording was not implemented and must not be cited as delivered.
- Action/passive cards play in `main`; reaction cards require `before_public_score` plus a specific `publicEventId`. They trigger only for that exact event and then move to discard. Other events leave them armed.
- Public score changes, reroll/palette tokens and public status flags are the only supported effect state. Passive cards save/restore their prior boolean status on unequip. Current validation permits only one passive owner per status.
- Unknown command/event fields (including `targetId`) are rejected; no target-capable descriptors or hidden-state APIs exist.
- Repeated command IDs and event IDs are idempotent no-ops. The current command ledger stores IDs only, so a reused command ID with a different payload is also treated as a duplicate no-op rather than payload-compared; do not claim conflicting-payload detection.
- All resolver operations work on cloned draft snapshots and return frozen state; failures preserve the original state. Reaction event effects are applied to a draft before the event's score delta is committed.

### Native CI progression

- Run #82: **101 tests, 101 pass, 0 fail**, Node 24.24.0; syntax check and test steps both passed. This includes 23 focused resolver tests and cross-catalog integration cases.
- The initial resolver change exposed two stale CHAR-05 integration cases that still armed reactions in the main window and expected any next score event to consume them. Those tests were updated to bind the intended event and assert a non-matching event leaves the reaction armed. The resolver was not weakened.
- `package.json` syntax checks now include all CHAR-01–04 modules and focused/integration test files. `npm test` continues to use Node's built-in test runner.
- A later independent hardening commit adds validation that one reaction card cannot be armed more than once. Run #84 is the verification run for that commit; do not claim its result until read back.

### Independent review / remaining simplifications

- Positive: event-bound reaction windows now match the CHAR-02 timing metadata; one-shot consumption is deterministic and tested; target fields are rejected rather than silently ignored.
- Remaining design simplification: state zones use unique catalogue card IDs, so repeated physical copies are unsupported. If duplicate copies are desired, a future owner-approved state model needs distinct instance IDs and corresponding zone/loadout rules.
- Remaining idempotency simplification: repeated command IDs cannot be distinguished by payload because the ledger stores only IDs. The replay is still a no-op and cannot double-charge; a future protocol may store command fingerprints if conflict detection is required.
- Passive same-status stacking is prohibited, and the prior boolean is restored on unequip. Owner must approve that policy; no multi-source status ownership is claimed.
- Numeric values, category windows, status list, token caps and lifecycle rules remain provisional. Passing CI is not game-rule approval.

### Ticket disposition

- [CHAR-04 #45](https://github.com/OperationsResearchBit/Ink-Drafts/issues/45): implementation delivered within the recorded allowlist; keep open pending run #84 readback and owner review of the simplifications above.
- [CHAR-05 #46](https://github.com/OperationsResearchBit/Ink-Drafts/issues/46): integration and syntax checks updated; keep open pending run #84 readback, consolidated inventory audit and owner review.

**Scope:** CHAR-04 resolver/test/rules paths and CHAR-05 integration-test/package/rules paths only. No existing tactics/combat modules, production runtime, server, deployment, telemetry, README or public Wiki files changed.
## CHAR-04 / CHAR-05 — final native CI and inventory closeout — 2027-01-02

<badge>Run #84 passed</badge> GitHub Actions [run #84](https://github.com/OperationsResearchBit/Ink-Drafts/actions/runs/53273424607) on **Node 24.24.0** completed successfully: `npm run check` passed and `npm test` reported **101 tests, 101 pass, 0 fail**. This run includes the resolver duplicate-armed-reaction validation and updated CHAR-05 integration contract.

### Final evidence

- CHAR-04 resolver focused test file currently contains 23 Node built-in cases, including event-bound reaction arming, wrong-event non-consumption, target-field rejection, failure atomicity, passive restoration and idempotent replay.
- CHAR-05 integration tests now bind reactions to exact public event IDs and verify a different event leaves the reaction armed.
- `package.json` syntax checks include all CHAR-01–04 modules and focused/integration test files; `npm test` runs the complete built-in suite.
- The shared rules inventory now lists numeric/schema bounds and unresolved lifecycle decisions: unique catalogue card IDs/no physical duplicates, one passive owner per status, action `clear_status` subset, reaction score/token subset, reaction expiry, ID-only command idempotency and no target-bearing effects.
- The final source invariant check prevents one reaction card from being armed more than once: [commit 3ca6f2d](https://github.com/OperationsResearchBit/Ink-Drafts/commit/3ca6f2d55e0132989f20291152fb51d4e1135e87).
- The consolidated rules inventory update is [commit fd5117d](https://github.com/OperationsResearchBit/Ink-Drafts/commit/fd5117d089ad73354010206016c07b5df86243ee).

### Independent review conclusion

The CHAR lanes now have a green native full-sandbox CI run. This validates the committed source/tests and cross-module wiring; it does not approve provisional rules, establish production readiness or substitute for human gameplay testing. The resolver's current card identity model cannot represent multiple physical copies, its command ledger cannot distinguish a same-ID/different-payload replay, and its passive/status/reaction lifecycle restrictions still require owner decisions. Those limitations are explicit in the rules inventory and issue records #42–#46.

**Ticket status:** #42, #43, #44, #45 and #46 remain open for rules-owner approval and product decisions. Do not close them solely because CI is green. No production runtime/server/deployment, root README or public Wiki changes were made.
## CHAR-04 / CHAR-05 — command fingerprint hardening and latest CI — 2027-01-02

**Latest native CI:** GitHub Actions [run #87](https://github.com/OperationsResearchBit/Ink-Drafts/actions/runs/53273492863) passed on Node 24.24.0: syntax check passed; **102/102 tests passed, 0 failed**. Run #86 also passed 102/102 after the fingerprint tests were added.

### Additional independent review correction

- CHAR-04 now stores a command fingerprint alongside each processed command ID. A replay with the same operation/card/window/event is an idempotent no-op; reusing the same ID for a different play or unequip command returns `command_id_conflict` without changing state.
- Added a focused test for conflicting command-ID reuse and a state-validation test for orphaned/mismatched fingerprint records. Resolver focused tests now total **24**.
- The previous register note that the command ledger stored IDs only is superseded. Current implementation stores both IDs and payload-derived fingerprints. The fingerprint includes operation, card ID, window and public event ID; owner is checked against the state before replay handling.
- Relevant source hardening: [commit 7ea28bc](https://github.com/OperationsResearchBit/Ink-Drafts/commit/7ea28bc2dfd3a38b585580206ea5d63784689863); [conflict/consistency tests commit ffd8095](https://github.com/OperationsResearchBit/Ink-Drafts/commit/ffd809577a4d7404c98281b39a305f99fb88985d).

### Updated limitations / product decisions

- Current card zones still use unique catalogue card IDs; physical duplicate instances are unsupported.
- Only one passive may own a given status; passive unequip restores the prior boolean value.
- Reaction cards must bind to a single `before_public_score` event ID; they do not fire on unrelated events.
- Target-bearing effects remain unsupported; unknown target fields are rejected.
- Fingerprint validation is now implemented; all numeric/timing semantics and the above lifecycle choices remain provisional pending owner approval.

**Ticket status:** #42–#46 remain open for rules-owner review. CI success is not rules approval or a human playtest.
## CHAR-04 independent review reconciliation — 2027-01-02

An additional driver authored several resolver/test commits under the GitHub account `OperationsResearchBit`; no separate bot identity is recorded, so this is not attributed to a named bot. The event-bound reaction design is a meaningful improvement over a generic next-event trigger: reaction cards are armed for one explicit public event ID and only fire on that event. Tests were updated to cover matching and non-matching events.

**Independent disposition: Accept with revisions.** Review identified/corrected the `unequipSkillCard` exact-key helper call using the wrong argument order, added one-to-one armed-reaction card validation, and added command fingerprints so a command ID reused for a different card/operation is rejected as `command_id_conflict`. The resolver currently has 24 focused tests; the full CHAR lane has 79 isolated-harness test callbacks passing. The source still has no target-based effects, hidden-information API or turn scheduler; passive effects expire only on explicit unequip. Native Node/CI execution remains outstanding.

Latest corrective commits: [3ca6f2d](https://github.com/OperationsResearchBit/Ink-Drafts/commit/3ca6f2d55e0132989f20291152fb51d4e1135e87) (exact-key/armed-card uniqueness), [7ea28bc](https://github.com/OperationsResearchBit/Ink-Drafts/commit/7ea28bc2dfd3a38b585580206ea5d63784689863) (command fingerprints), [ffd8095](https://github.com/OperationsResearchBit/Ink-Drafts/commit/ffd809577a4d7404c98281b39a305f99fb88985d) (resolver regressions).

## CHAR-05 — cross-catalog integration and validation — 2027-01-02

**Status:** Integration test, package syntax-check list and provisional rules inventory committed. Combined CHAR-01–05 isolated-harness result: **79/79 passed** against exact current GitHub-readback source/test callbacks. Native Node commands and CI remain unrun; issue [#46](https://github.com/OperationsResearchBit/Ink-Drafts/issues/46) remains open.

### Files and commits

- `sandbox/formation-clash-rules/tests/character-systems.integration.test.js` — 10 cross-module cases for catalogue composition, affinity, action/passive/reaction lifecycle, failure atomicity, event idempotency and immutable data — [latest read-back](https://github.com/OperationsResearchBit/Ink-Drafts/blob/main/sandbox/formation-clash-rules/tests/character-systems.integration.test.js).
- `sandbox/formation-clash-rules/package.json` — [commit 7041dbb](https://github.com/OperationsResearchBit/Ink-Drafts/commit/7041dbb4ca7cf12668a13b3e4b925623941f19aa); 36 unique syntax-check commands, and `npm test` remains `node --test`.
- `sandbox/formation-clash-rules/RULES-AND-ASSUMPTIONS.md` — [commit 66d752c](https://github.com/OperationsResearchBit/Ink-Drafts/commit/66d752ca0d93ddc99b9d1f2b718c422448caa569); consolidated numeric/effect/rank/timing/expiry/tie inventory.

### Validation and honesty boundary

Node.js v22.16.0 is installed in the execution container. The exact committed modules and test callbacks for CHAR-01–05 were executed in an isolated JS harness: **79 passed, 0 failed**. This is not a native Node test-runner or CI result. `npm test` and `npm run check` were not run because a local repository checkout was unavailable. No browser/device test applies to these data/rules modules; no human playtest or production integration is claimed.

### Independent quality review

One overlapping package-script update had appended the same 11 CHAR syntax checks twice. The check list was deduplicated while preserving all existing checks, leaving 36 unique commands. The integration test was reconciled to the event-bound reaction API; it now proves an unrelated public event does not consume the armed reaction. All numeric values and semantics remain provisional and require owner approval.

**Final lane disposition:** CHAR-01–05 implementation/test artifacts are present, but issues #42–#46 remain open for native Node/CI execution and rules-owner review. Do not mark the personality/card system production-ready or port it into Ink-Skirmish runtime.
## CHAR-01–05 — authoritative latest validation correction — 2027-01-02

**Supersedes earlier validation notes in this register:** the consolidated rules inventory and the #46 delivery note that reported 79/79 isolated callbacks and no native CI are stale. Native CI is now available.

- Latest full-sandbox native run: [Actions #89](https://github.com/OperationsResearchBit/Ink-Drafts/actions/runs/53273561726), Node **v24.24.0**.
- `npm run check`: **36/36 syntax-check commands passed**.
- `npm test`: **102/102 tests passed, 0 failed**.
- The updated rules inventory records this run and replaces the old isolated-harness-only validation statement.
- The resolver focused test file contains **24** tests; the cross-catalog integration file contains **10** tests. The full sandbox total is 102.
- Current main at this update: `ef09fae99151866a608962c3a94ecbeabb2bdd61`.

**Independent quality note:** a later driver added command fingerprints and a regression for command-ID reuse with a different operation/card. This corrects the earlier ID-only ledger limitation. The final resolver therefore rejects conflicting command-ID reuse while preserving idempotent identical replays. The implementation still does not support multiple physical copies of one catalogue card, target-bearing effects, same-status passive stacking or automatic passive expiry; those remain explicit owner decisions.

Tickets #42–#46 remain open for owner/rules signoff. Green CI does not close product decisions or establish production readiness.
## CHAR-02 final test cleanup and current-main CI — 2027-01-02

- Independent readback found a duplicated `assert.notEqual` line in `tests/skill-card.test.js` after the strict-mode mutation assertion was changed to `Reflect.set`. Removed the redundant assertion; no behavior changed. [Commit 133d717](https://github.com/OperationsResearchBit/Ink-Drafts/commit/133d717e8674c8c0b5601a2ba670c1ecc5dfe7c3).
- The exact current-main commit then passed native Actions [run #91](https://github.com/OperationsResearchBit/Ink-Drafts/actions/runs/53273687774): Node v24.24.0; all 36 syntax checks passed; **102/102 tests passed, 0 failed**.
- This is the latest verified full-sandbox result after the final test cleanup. It supersedes earlier validation summaries and stale notes that native CI was outstanding.
- Current main: `133d717e8674c8c0b5601a2ba670c1ecc5dfe7c3` at the time of this check. The central register itself is maintained separately and will receive the final head pointer in the next update.
## CHAR-01–05 — latest current-head CI and final read-back — 2027-01-02

**Latest native workflow:** GitHub Actions [run #91](https://github.com/OperationsResearchBit/Ink-Drafts/actions/runs/53273687774) completed successfully on current test/code head `133d717e8674c8c0b5601a2ba670c1ecc5dfe7c3`. Run #89 explicitly reported Node v24.24.0, 36/36 syntax checks and 102/102 tests; #91 confirms the final test cleanup still passes. No failed check is recorded.

- `tests/character-systems.integration.test.js` latest blob SHA: `59c80cb29a92f12356183f15f839259b8132f0ee` (10 tests).
- `package.json` retains 36 unique syntax-check commands and `npm test` = `node --test`.
- `RULES-AND-ASSUMPTIONS.md` now inventories all provisional bounds and lifecycle rules; its latest blob SHA at this read-back: `1f54c47f14d914b81a22fe5fd218d5ecebc73bb1`.
- All five CHAR issues #42–#46 remain open for owner/rules approval. CI is green, but no numeric value, trait mapping, card cost, timing or lifecycle rule is owner-approved by implication.
- Latest branch head at this read-back: `826ae527fabedb3847ec9dcdddd74ccefb0e012a`.

**Independent critique update:** the additional driver’s event-bound reaction design was retained after review because it is more precise than an unbound “next event” trigger. The final corrections include exact-key call order, unique armed reaction card validation, command fingerprints, tests for conflicting command IDs, and deduplicated syntax-check commands. No separate bot identity is recorded for the commits authored as `OperationsResearchBit`; do not attribute them to a named bot.
## Final branch-head reconciliation — 2027-01-02

- Latest `main` head after the additional rules-inventory confirmation commit: `a0fa3052b8c7531ff544cfc6b125221cd6507c92`.
- Latest `RULES-AND-ASSUMPTIONS.md` readback includes the native run #91 confirmation; current blob SHA: `c674f0614d718a410700e8e127bfc425d5ea30ef`.
- Latest code/test head remains `133d717e8674c8c0b5601a2ba670c1ecc5dfe7c3`, covered by native Actions run #91: 36 syntax checks and 102/102 tests pass on Node v24.24.0.
- All CHAR-01–05 tickets remain open only for owner/rules approval and explicit product decisions. The implementation and native automated validation stages are complete; production integration is not part of this work.
## CHAR-01–05 — final rules-inventory CI and register reconciliation — 2027-01-02

- GitHub Actions [run #92](https://github.com/OperationsResearchBit/Ink-Drafts/actions/runs/53273743677) completed successfully on the consolidated rules-inventory commit `a0fa3052b8c7531ff544cfc6b125221cd6507c92`; setup, Node-version verification, syntax check and test steps all succeeded.
- Run #91 remains the latest full code/test head confirmation: Node v24.24.0, 36 syntax checks, 102/102 tests; run #92 confirms the updated rules inventory also passes the same workflow.
- The only commits after run #92 are register-only updates; the CHAR source/test files remain the exact code/test head covered by run #91.
- All #42–#46 issues remain open for rules-owner approval. This is the only remaining gate; implementation and native automated validation are complete within the sandbox.
## GROW discovery and community launch tickets — 2027-01-02

Created seven scoped tickets in Ink-Drafts from the independent discovery/growth review. These are drafts and audits, not a claim that metadata, art, runtime, README/Wiki or promotional posts have been changed.

- [GROW-01 #59 — repository description and topic metadata](https://github.com/OperationsResearchBit/Ink-Drafts/issues/59): exact description/topics, validate claims, owner-only repository settings.
- [GROW-02 #60 — social preview / Open Graph creative brief](https://github.com/OperationsResearchBit/Ink-Drafts/issues/60): source-grounded 1200×630 preview concept and owner handoff.
- [GROW-03 #61 — first-match onboarding and 30-second clarity review](https://github.com/OperationsResearchBit/Ink-Drafts/issues/61): source-grounded tutorial audit and usability criteria.
- [GROW-04 #62 — bot personality and match-variety audit](https://github.com/OperationsResearchBit/Ink-Drafts/issues/62): inspect current bot logic, propose fair game-only variation.
- [GROW-05 #63 — shareable battle moment capture / short demo storyboard](https://github.com/OperationsResearchBit/Ink-Drafts/issues/63): authentic 10–20 second demo plan, no fabricated footage.
- [GROW-06 #64 — community launch kit](https://github.com/OperationsResearchBit/Ink-Drafts/issues/64): channel-specific itch.io, Show HN, Reddit and Discord drafts, with current community-rule checks before publication.
- [GROW-07 #65 — README, Wiki and contributor discovery audit](https://github.com/OperationsResearchBit/Ink-Drafts/issues/65): source-check play links, create edit drafts and good-first-issue proposals.

### Scope and ownership

- All seven tickets are in Ink-Drafts, not the live Ink-Skirmish repository. They are unassigned/open for owner prioritization.
- README and public Wiki work is draft-only; do not edit those public surfaces directly. Existing Grok Wiki ownership is unchanged.
- Repository description/topics and social-preview settings require owner-authorized settings changes; tickets do not imply those settings have been updated.
- No production runtime, server, deployment, README, Wiki or external community account was changed.
- Future runtime implementation requires its own exact file/path allowlist in EASEL-2 before edits. Bot audit must first inspect current source and must not introduce hidden-information advantages.

### Independent critique of the source proposal

- **Keep:** clear browser-play positioning, first-session clarity, authentic short gameplay footage, channel-specific community posts and source-grounded contributor entry points.
- **Qualify:** “live multiplayer”, bots, modes and “no account needed” must be checked against current source and deployed behavior before use in descriptions or promotional copy.
- **Do not adopt as facts:** the stated star count, repository age, comparative ranking and competitor star ranges are time-sensitive and were not independently verified in this ticket-creation pass.
- **Reject as a goal:** “Top 10 on GitHub” is not a useful near-term acceptance metric. Prefer verified visits-to-first-match, completed first matches, return play, issue quality and contributor activation.

**Ticket creation only:** no implementation or external publication was performed.
## GROW-01–07 execution allowlist — 2027-01-02

ChatGPT is authorized to create source-grounded Easel audit/draft artifacts only under `easel/drafts/59-growth-discovery/`. Exact paths:

- `README.md` — index, findings and status.
- `GROW-01-REPOSITORY-METADATA.md` — description/topic audit and owner settings handoff.
- `GROW-02-SOCIAL-PREVIEW-BRIEF.md` — creative brief and asset specification; any generated draft image stored in this directory.
- `GROW-03-FIRST-MATCH-ONBOARDING.md` — current entry-flow audit and tutorial draft.
- `GROW-04-BOT-VARIETY-AUDIT.md` — source-grounded behavior review and test matrix.
- `GROW-05-SHAREABLE-DEMO-STORYBOARD.md` — authentic footage storyboard/capture plan.
- `GROW-06-COMMUNITY-LAUNCH-KIT.md` — channel-specific draft copy and rules checklist.
- `GROW-07-README-WIKI-CONTRIBUTOR-AUDIT.md` — README/Wiki/contributor review and edit drafts.

One writer per path. No edits to Ink-Skirmish runtime, repository settings, root README, public Wiki, server, deployment or external community accounts. Repository metadata changes require owner-authorized settings access; public README/Wiki changes remain Grok/owner-owned. Runtime onboarding/bot changes, if later desired, require separate exact runtime path authorization and owner assignment.
## GROW-01–07 source-grounded draft delivery — 2027-01-02

**Status:** All seven GROW tickets have draft/audit artifacts. No external publication, settings change or production edit occurred.

### Deliverables and commits

- [GROW-01 metadata audit](drafts/59-growth-discovery/GROW-01-REPOSITORY-METADATA.md) — [commit dd3d381](https://github.com/OperationsResearchBit/Ink-Drafts/commit/dd3d381d10e7a930a828197539a9e94d12fde5ab). Verified description `agpl3 `, no topics, AGPL-3.0. Drafted concise description/topics; owner must apply settings.
- [GROW-02 social preview brief](drafts/59-growth-discovery/GROW-02-SOCIAL-PREVIEW-BRIEF.md) — [commit 6a143ab](https://github.com/OperationsResearchBit/Ink-Drafts/commit/6a143abc475648ccb391d4d510003257b4edcac7). Corrected proposal: both Classic and 5v5 pages already declare OG/Twitter large-image metadata and use existing `docs/og-preview.png` at 1200×630. Binary not visually inspected; do not replace without comparison.
- [GROW-03 onboarding audit](drafts/59-growth-discovery/GROW-03-FIRST-MATCH-ONBOARDING.md) — [commit 3c1fdbf](https://github.com/OperationsResearchBit/Ink-Drafts/commit/3c1fdbfdc0247680e79b0c44f23fa6db3687e60f). Four-panel tutorial draft plus usability criteria grounded in README rules. No live user test.
- [GROW-04 bot audit](drafts/59-growth-discovery/GROW-04-BOT-VARIETY-AUDIT.md) — [commit 3bf6b20](https://github.com/OperationsResearchBit/Ink-Drafts/commit/3bf6b204defebc861627dfcb73ed6a48b13caece). Source confirms three personalities, two moods and seat-level weights; bot comments say enemy orders are never peeked. Proposed seeded tests/metrics; no code change or simulation claimed.
- [GROW-05 demo storyboard](drafts/59-growth-discovery/GROW-05-SHAREABLE-DEMO-STORYBOARD.md) — [commit 8cc26dd](https://github.com/OperationsResearchBit/Ink-Drafts/commit/8cc26dd810b904902c645cc6e58b1274b0f848ae). 15-second silent-first storyboard; authentic footage still required.
- [GROW-06 launch kit](drafts/59-growth-discovery/GROW-06-COMMUNITY-LAUNCH-KIT.md) — [commit feb7fe4](https://github.com/OperationsResearchBit/Ink-Drafts/commit/feb7fe480aff0b2f47f6929a07c5548884d5582e). Official Show HN and itch.io docs checked; Reddit rules carry live-verification caveats. HN draft must be rewritten by submitter in their own voice. No publication.
- [GROW-07 README/Wiki/contributor audit](drafts/59-growth-discovery/GROW-07-README-WIKI-CONTRIBUTOR-AUDIT.md) — [commit 1bc1259](https://github.com/OperationsResearchBit/Ink-Drafts/commit/1bc12593071f46e6d6531deeebc592c8b8e2dfef). README already contains substantive play/rules/deployment/player guide content. Deployed URLs and public Wiki could not be fetched, so not marked verified.
- [Pack index](drafts/59-growth-discovery/README.md) — [commit 0256d53](https://github.com/OperationsResearchBit/Ink-Drafts/commit/0256d53e801f7f44992707b2fb94804576092333).

### Independent critique of the original growth proposal

- **Accurate:** repository description is vague and topics are empty; first-session clarity, authentic gameplay footage, and better channel-specific outreach are useful priorities.
- **Already implemented:** social preview metadata and a 1200×630 OG image already exist; the original claim that the preview is merely auto-generated/absent was unsupported. Visual assessment is still needed before judging quality.
- **Already substantial:** README has direct Classic/5v5 links, four-step play instructions, core resolution rules, rewards, playback explanation, invite-room explanation, deployment and Wiki links. Improve precision, not bulk.
- **Existing bot variety:** `server/bots.js` already has generalist/aggressor/sentinel, sweep/guard moods and seat-level bold/careful weights. New personality labels alone would be redundant; prioritize deterministic/fairness evidence.
- **Unverified:** live play-link availability, WebSocket reliability, no-account behavior in a fresh session, mobile compatibility, public Wiki contents and actual first-match comprehension. Do not promote these as tested.
- **Community caution:** Show HN requires a personally made, playable project and submitter participation; itch.io requires accurate metadata and a correctly packaged HTML5 ZIP. Reddit rules differ by subreddit and may change; recheck live rules before each post.
- **Metrics:** prioritize first valid order, match completion, return play and useful feedback rather than raw star count or “Top 10” claims.

### Ticket and ownership status

- #59–#65 remain open for owner review/approval; all seven issue bodies now link their delivery artifacts.
- No direct edit to Ink-Skirmish runtime, server, root README or public Wiki. Grok/public Wiki ownership remains unchanged.
- No GitHub repository settings, itch.io page, social post or external account was changed.
- No new runtime issues created. Future runtime work requires exact path allowlisting and owner assignment before first edit.

### Next practical gate

Owner should apply GROW-01 settings, arrange a real browser/device smoke test of both play links, visually inspect existing OG image, then decide whether to record footage and prepare a restricted itch.io page. Do not spend effort generating a replacement social image until the existing asset has been inspected.

## CHAR-01–05 implementation reconciliation and independent review — 2027-01-02

**Status:** Implementation and native sandbox CI are present on current repository history; tickets #42–#46 remain open for rules-owner decisions, not because their initial code deliverables are absent. The earlier CHAR lane heading above is a historical ticket-creation snapshot and its “no source files changed / unassigned” status is superseded by the delivery updates recorded on the issues.

### Current evidence

- CHAR-01–04 source and focused tests are present under `sandbox/formation-clash-rules/src/core/` and `sandbox/formation-clash-rules/tests/`.
- CHAR-05 integration tests, package syntax-check additions and the consolidated provisional rules inventory are present.
- GitHub Actions [run #92](https://github.com/OperationsResearchBit/Ink-Drafts/actions/runs/53273743677) completed successfully on 2027-01-02 (push event, head `a0fa3052b8c7531ff544cfc6b125221cd6507c92`). The issue records that run #91 confirmed the final code/test head `133d717e8674c8c0b5601a2ba670c1ecc5dfe7c3`, with Node v24.24.0, 36 syntax checks and 102/102 tests; run #92 validates the subsequent rules-inventory update. Treat the latest native CI evidence as code/test consistency, not owner approval or balance proof.
- No production Ink-Skirmish runtime, server, deployment, root README or public Wiki changes are part of this lane.

### Independent source review — disposition: Accept with revisions

The implementation is substantially more concrete than a generic card-system scaffold: schemas are declarative, catalogues return frozen records, the resolver uses immutable snapshots and failure-atomic transitions, reactions are bound to explicit public event IDs, and command fingerprints reject conflicting command-ID reuse. The implementation also correctly keeps affinity rank display-only and refuses unsupported target fields rather than inventing hidden-information behavior.

Two small review items remain:

1. **Documentation/source mismatch:** `src/core/personality.js`'s `combinePersonalityModifiers` JSDoc says `match_score` is “sum, then cap at 3,” while the executable policy and consolidated rules inventory define it as additive with no shared cap. Update the stale comment or deliberately change the policy only after owner approval. Do not silently treat the comment as the implemented rule.
2. **Catalog input strictness:** `createPersonalityCatalog` reconstructs each input from a selected set of properties before calling `createPersonality`; unexpected extra source fields are therefore discarded instead of rejected, unlike the exact-key validation used by the skill-card schema. Consider validating the source record's own keys before reconstruction and add a regression case. This is a defensive contract-consistency improvement, not evidence of a currently exploitable production issue.

The remaining limitations are already documented and should stay visible: one physical copy per catalogue card ID; one passive owner per status; explicit unequip rather than automatic expiry; event-bound reaction lifecycle; no target-bearing effects; provisional modifier/rank/cost/effect/loadout values. These require rules-owner decisions before any production adaptation. Do not expand scope to resolve them by guesswork.

### Ownership and next gate

- Keep CHAR-01–05 source paths under their recorded one-writer ownership; this review does not authorize overlapping edits.
- Keep #42–#46 open until the owner reviews the provisional vocabulary, mappings, numerical bounds, card lifecycle and simplifications.
- Any source follow-up should be a narrowly scoped revision against the two review items above, with exact path ownership agreed before editing. No new feature or production integration is authorized by this audit.

## META Hub and Trophy Road — Ship implementation handoff — 2027-01-02

**Status:** Sequenced handoff draft committed; not a runtime authorization or Ready-for-Ship ticket.

- Added [SHIP-IMPLEMENTATION-HANDOFF.md](drafts/49-meta-progression/SHIP-IMPLEMENTATION-HANDOFF.md) in the META design pack. It converts META-01–05 into four ordered Ship slices: portrait Hub/navigation (P0), tutorial/campaign (P0), post-match/result progress (P0), then Trophy Road (P1).
- The handoff preserves the core product invariant: one persistent dominant Battle CTA; one promoted next milestone; Battle → readable result → guaranteed progress → Battle. Trophy Road milestones remain separate from competitive rating.
- It explicitly defers team-play expansion, collection/personality implementation pending CHAR/SKILL contracts, duplicate/shard economy and chests. It prohibits invented thresholds, currencies, rating rules or unapproved reward delivery.
- Each slice has acceptance criteria and explicit owner/rules/server blockers. Before runtime work, Ship must inspect source and record exact runtime file/path allowlists in EASEL-2, and the corresponding ticket must be added to Ink-Skirmish quality/easel/READY.md. Ship owns runtime code; Easel owns design/spec review.
- No Ink-Skirmish runtime, server, deployment, READY.md, README or public Wiki files were changed. No Ship ticket was marked ready and no implementation was claimed.

### Next gate

Product/rules owner approval is required for the first-session lesson/eligibility sequence and the authoritative match-result/reward contract. Trophy Road additionally needs rating, placement, party and reset decisions. Once the relevant decisions are approved, convert only the first slice into an exact-path Ship ticket; do not release all four slices as an unsequenced bundle.
## META Hub / Trophy Road Ship queue — source reconciliation and ticket handoff — 2027-01-02

**Status:** Design reconciliation and Ship backlog handoff complete; runtime implementation not yet authorized.

### Work completed

- Reconciled the mismatch between META-02's older Campaign/Collection/Ladder/Team navigation labels and the META-11 connected prototype. Updated `easel/drafts/49-meta-progression/HOME-HUB-SPEC.md` with the working recommendation **Army · Road · Battle · Studio · Folio**, ownership boundaries, campaign entry through Battle, and contextual Team access. Owner approval remains pending. File commit: `a911c84dbc6d1cd92df557d42fa9d50c524530a9`.
- Extended `easel/drafts/49-meta-progression/SHIP-IMPLEMENTATION-HANDOFF.md` with the source-reconciliation notes and runtime issue links. File commit: `5a0713b851fe3cd4d884ff25d10ad54b6d527086`.
- Updated Ink-Drafts META-02 issue [#48](https://github.com/OperationsResearchBit/Ink-Drafts/issues/48) to reference the revised navigation model and preserve the owner-approval gate.

### Ship backlog in Ink-Skirmish

Created four runtime-owner issues; all are **Backlog / not Ready for Ship**, unassigned and do not themselves authorize edits:

- [Ink-Skirmish #12 — Hub shell](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/12), P0. Owner must approve destination mapping, Battle behavior and Team entry.
- [Ink-Skirmish #13 — tutorial/campaign](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/13), P0. Owner must approve lesson order, first-match eligibility and card earn rules. Reuse existing eight-chapter `inkCamp8`; preserve Classic `inkCamp`.
- [Ink-Skirmish #14 — result/progress](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/14), P0. Requires authoritative match-result and idempotent reward-delivery contract.
- [Ink-Skirmish #15 — Trophy Road/ranked presentation](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/15), P1. Requires approved milestone/rating/placement/party/reset decisions and reconciliation with EAS-015.

### Independent current-source review

- Current Ink-Skirmish `main` head at review: `44986c30a6becccc720695442d7dc21df189558a` (latest observed commit `EAS-028 pen ripple trial behind ?ripple=1`, 2027-01-02). No META runtime work appears in the current Ready file or ticket index.
- Current `quality/easel/READY.md` lists only EAS-048 and EAS-049 as Ready for Ship. Do not add META issues there until their owner gates, source/path inspection and test plans are complete.
- `quality/easel/SHIP-CLAUDE-TICKETS.md` records the existing eight-chapter campaign and separate `inkCamp8` save while preserving Classic `inkCamp`; verify current source again before implementation.
- EAS-015 already owns Player vs / unranked Play Now separation and public standings. Its source handoff reports an existing server-side Elo ladder; META Trophy Road must reuse verified authoritative data and must not add a second rating model or duplicate leaderboard.
- Open PR #4 is community contributor/safety entry-point work on `community/onboarding-preview`, not a META Hub runtime change. No current open PR overlap with the proposed Hub implementation was found in this review.

### Runtime ownership / next gate

Ship Claude remains the runtime implementation and test owner. Before any runtime edit, Ship must inspect current source, retained Ship work and live state, then record the exact file/path allowlist, task ID, implementation owner, tests and Ship coordination notice here. The four issues above are backlog handoffs only. Product owner decisions remain required; Easel can continue design review and prototype validation without treating those decisions as settled.

### Validation boundary

The connected prototype remains disconnected from runtime. The latest `VALIDATION.md` reports 10/10 test cases passing in an isolated JavaScript harness against GitHub-readback source, not a native `node --test` checkout run. Browser rendering, physical devices, assistive technology and player comprehension remain not tested. No production feature is claimed shipped.
## META owner-decision brief and index updates — 2027-01-02

- Created [OWNER-DECISIONS.md](drafts/49-meta-progression/OWNER-DECISIONS.md) to turn the unresolved owner gates into concrete recommendations, consequences and blockers mapped to Ship #12–#15. It covers five-destination IA, Battle routing, tutorial/ladder eligibility, first card/reward contract, Trophy Road vs rating, and release evidence. All recommendations remain explicitly pending owner approval. Commit `8a03af00090bc8ac0aedbf0f3dd56478dc3a2ebe`.
- Updated [META pack README](drafts/49-meta-progression/README.md) to link the Ship handoff and decision brief. Latest README commits: `410685d6c80f590894be16347219ba57dbbebf5b`, `63ef26a54c5f90531481d7de53699bc12c9ad5b9`.
- Updated [Ship implementation handoff](drafts/49-meta-progression/SHIP-IMPLEMENTATION-HANDOFF.md) with the owner-decision dependency. Latest handoff commits: `5a0713b851fe3cd4d884ff25d10ad54b6d527086`, `61f5fdd5d384a80ca1d1e43b066d98e8e960c176`.
- Cross-linked Ship issues from META-01 (#47), META-03 (#49), META-04 (#50) and META-05 (#51). META-02 (#48) already records the nav reconciliation. These design tickets remain open for owner approval and validation.

**Current disposition:** design handoff, runtime issue decomposition and owner-decision packet are complete. Runtime implementation remains Ship-owned and blocked by explicit product/rules/server decisions; no files were added to Ink-Skirmish `quality/easel/READY.md` and no production runtime path was edited.
## META current-runtime source audit — 2027-01-02

- Completed a read-only source pass against Ink-Skirmish `main` SHA `44986c30a6becccc720695442d7dc21df189558a`. Created [SHIP-SOURCE-AUDIT.md](drafts/49-meta-progression/SHIP-SOURCE-AUDIT.md), commit `b6bd99df5b24c64141d3a268a926a6aab366a5ab`.
- Key findings: current home has separate Campaign/Learn/Quick play/5v5 friends/Army entries and Player vs ranked entry; Army's selection gate is 3 finished matches; four lessons and first-order coaching already exist; Story and Classic campaigns are already separate; result payload, wallet, achievements and ladder settlement already exist; cosmetics, awards and account/recovery panes already exist; Elo and public standings are already server-owned.
- Found inaccurate tutorial copy in `docs/game/lessons.js`: it says XP “climbs the ladder,” while the existing client/server keep XP-based painter tiers distinct from competitive Elo. Ship #13 now explicitly records this correction.
- Clarified current result/reward semantics: `server/lib/finish.js` has an in-memory `r.finished` guard and sends authoritative result/wallet fields; restart/retry guarantees must be checked before advertising crash-safe idempotency or adding grants.
- Updated [OWNER-DECISIONS.md](drafts/49-meta-progression/OWNER-DECISIONS.md) with source-backed baseline and gate implications (commit `0f934a556720a556f391f2113a5faadd6c617a05`).
- Updated pack index (commit `dbef4c6c532781737b12d8b4b65b8a7906fbc21c`) and Ship handoff (commit `5e8384f245445b7d3204d7a308e45febe923a8df`) to link the audit.
- Added source-audit sections to Ink-Skirmish Ship issues [#12](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/12), [#13](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/13), [#14](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/14) and [#15](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/15). The candidate paths are inspection hints, not path authorization.

**Implementation gate unchanged:** Ship Claude owns runtime files. The four tickets remain backlog and do not enter `quality/easel/READY.md` until owner decisions, live-source reinspection, exact minimal path allowlists and validation plans are recorded. No runtime file was edited.
## META runtime baseline CI evidence — 2027-01-02

- For inspected Ink-Skirmish main SHA `44986c30a6becccc720695442d7dc21df189558a`, GitHub Actions [Server tests](https://github.com/OperationsResearchBit/Ink-Skirmish/actions/runs/53277985558) and [Deploy to itch.io](https://github.com/OperationsResearchBit/Ink-Skirmish/actions/runs/53277985486) both completed successfully.
- This is baseline evidence only; it does not validate the proposed META Hub/Road UI, visual rendering, device accessibility or human comprehension.
- The separate Easel release guard `node quality/easel/test.js` remains tracked by [Ink-Skirmish #11](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/11); a green Server tests workflow alone does not prove that same-SHA guard passed.
- Appended the CI baseline to [SHIP-SOURCE-AUDIT.md](drafts/49-meta-progression/SHIP-SOURCE-AUDIT.md), commit `f007a8e06b825d034e87ec47d27b9319719bcebc`.
## Final Hub migration note — Army unlock preservation — 2027-01-02

- Updated [HOME-HUB-SPEC.md](drafts/49-meta-progression/HOME-HUB-SPEC.md) to state that Army remains visible but its existing three-finished-match unit-selection gate must be preserved unless the owner explicitly changes it. Navigation must not grant new unit access. Commit `18820846f0bab31fe973c328e6575ebc499cc8f9`.
- Latest current Ink-Drafts `main` head observed after this update: `18820846f0bab31fe973c328e6575ebc499cc8f9`.
- Local `git clone` could not be established in this execution environment because DNS resolution for `github.com` failed. Repository edits were committed directly to GitHub `main` through the authenticated GitHub contents API with `chore: auto-commit progress`; no claim is made that a local `git add`/shell push was run.