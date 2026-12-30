# Ink Skirmish — campaign balance and open Easel ticket review

**Owner:** Easel — review documentation and visual/design follow-up inside `Ink-Drafts/easel/`  
**Runtime implementation owner:** Ship Claude  
**Status:** Review record; owner decisions and several acceptance items remain open  
**Source:** User-pasted Unity AI review and its reported independent enumeration of the proposed campaign resolver rule  
**Scope:** Record the supplied balance findings and EAS-001 through EAS-007 status. This document does not approve a balance change, resolve owner decisions, or modify runtime code.

## Review summary

The Unity AI reviewer reports independently enumerating the resolver rule as described in the proposal. It says all eight rows match the previously supplied tables, including legal allocations, wins, ties, losses, and star counts. This is a model of the described rule, **not a run of `camp-res.js`**.

The principal balance concern is Chapter VI: although labelled Hard and assigned a 4/5 target, its reported 60% win share and 7% loss share make it more forgiving by this measure than the preceding 3/5 chapters. The review proposes changing only Chapter VI's defense from `ed:[1,0,0,0]` (existing value as described in the review context) to `ed:[0,1,1,1]`, while keeping its attack `ea:[2,0,1,0]`. The proposed result is 31% wins, 20% losses, and 15 three-star allocations.

**Decision required:** the proposed Chapter VI change is not approved by this document. The owner must choose whether to adopt it or retain Chapter VI as a breather and relabel its target 3/5.

Chapter V reportedly has no losing allocation. The reviewer considers this acceptable because it is intentionally forgiving at 3/5, but recommends stating that explicitly in the chapter notes.

---

## Balance review — Chapter VI

### Reported comparison

| Chapter | Target | Win share | Loss share |
|---|---:|---:|---:|
| IV | 3/5 | 28% | 21% |
| V | 3/5 | 37% | 0% |
| VI | 4/5 | 60% | 7% |
| VII | 4/5 | 46% | 12% |
| VIII | 5/5 | 37% | 21% |

These shares are allocation-model outcomes, **not observed player win rates**.

### Proposed alternative — pending owner approval

- Keep rival attack: `ea:[2,0,1,0]`.
- Set rival defense: `ed:[0,1,1,1]`.
- Reported model outcome: 31% wins, 20% losses, and 15 three-star allocations.
- The reviewer says this is the smallest-number-change option among the alternatives it found and places Chapter VI between IV and VIII on the reported measure.
- The reviewer interprets the revised defense as guarding the Quay, Gate, and Cove, aligning with the chapter's “save the ships or hold the gate” framing and making the defenders-only scout report more useful.

### Proposed perfect-play example

```js
a: [1, 2, 1, 0],
d: [2, 0, 1, 0]
```

The reviewer describes this as taking the Shipyard and Burning Quay while blocking the Shipyard and Gate attacks: a 2–0 result and three stars.

### Ship Claude implementation handoff — conditional

Only if the owner approves the proposed defense change:

1. Update the Chapter VI record in the runtime campaign data.
2. Add the proposed perfect-play case to `server/test/campaign.test.js`.
3. Confirm the reported totals: 700 legal allocations, 217 wins, 140 losses, and 15 three-star allocations.

These are runtime/code and test tasks for Ship Claude, not Easel implementation work. The totals and perfect-play case remain unverified against the live resolver until Ship runs the tests.

### Chapter V note

Add a chapter note explaining that Chapter V intentionally has no losing allocation and is designed as a forgiving 3/5 chapter. This is a content/design follow-up; do not alter its balance unless separately requested.

---

## Existing Easel ticket status register

The statuses below are transcribed from the supplied review. They are not independently re-tested in this task.

| Ticket | Reported status | Open work |
|---|---|---|
| EAS-001 — tray | Shell accepted | Mid-stroke state; cancel while open; lost pointer capture; keyboard; screen reader |
| EAS-002 — campaign | Visual accepted at 320px and landscape | Chapter VI owner decision; chapter 1–7 result screens not reviewed |
| EAS-003 — art | Card art accepted | Chapter map backgrounds undecided |
| EAS-004 — contrast | Done | None reported |
| EAS-005 — fog/intercept | Waiting for owner | Decide sensing yes/no and intercept yes/no |
| EAS-006 — six-dot shelf | Accepted | Permanent dot ID required before any XP or identity system |
| EAS-007 — follow-ups | One P2 open | Chapter VIII labels collide at 568×320: “Lower Gate” and “East Redoubt” counts run together |

### EAS-001 — Tray interaction completion

**Remaining design/validation scope**
- Define the visible mid-stroke state.
- Define cancellation while the tray is open.
- Specify recovery when pointer capture is lost.
- Confirm keyboard operation and screen-reader semantics.

**Acceptance checks**
- [ ] Mid-stroke feedback is unambiguous.
- [ ] A player can cancel while the tray is open without accidentally issuing an order.
- [ ] Lost pointer capture leaves the interface in a recoverable state.
- [ ] Keyboard users can reach, operate, and dismiss the tray.
- [ ] Screen-reader labels and state announcements describe the tray and its actions.

### EAS-002 — Campaign presentation completion

**Reported accepted scope:** visual presentation at 320px and in landscape.

**Remaining scope**
- Chapter VI balance is a separate owner decision; do not treat it as visually accepted or approved.
- Chapter 1–7 result screens have not yet been reviewed.

**Acceptance checks**
- [ ] Review result screens for Chapters 1–7 at representative narrow and landscape sizes.
- [ ] Record any hierarchy, legibility, overflow, or state-feedback issues as separate design follow-ups.
- [ ] Keep any balance recommendation distinct from presentation acceptance.

### EAS-003 — Art completion

**Reported accepted scope:** card art.

**Remaining scope**
- Chapter map backgrounds remain undecided.

**Acceptance checks**
- [ ] Compare chapter map background directions against the accepted card-art treatment.
- [ ] Confirm that map labels, objectives, and paths remain readable over the backgrounds.
- [ ] Record the selected direction as a concept decision before treating it as approved art.

### EAS-004 — Contrast

**Reported status:** done. No open work was identified in the supplied review.

### EAS-005 — Fog / intercept owner decisions

The review explicitly leaves two binary design decisions to the owner:
- Should sensing be approved?
- Should intercept be included at all?

**Easel boundary:** do not implement or silently infer either decision. Once the owner decides, Easel can document the chosen player-facing behavior and its visual feedback. Runtime rules remain Ship Claude's responsibility.

### EAS-006 — Six-dot shelf identity dependency

**Reported status:** accepted.

**Remaining dependency:** establish a permanent dot ID before introducing XP or identity.

**Acceptance checks**
- [ ] A stable ID exists before any XP or identity feature relies on a dot.
- [ ] Display order or visual position is not treated as identity.
- [ ] Any later identity presentation uses the stable ID consistently.

### EAS-007 — Chapter VIII label collision

**Reported status:** one P2 follow-up remains open.

**Reported issue:** at 568×320, the “Lower Gate” and “East Redoubt” counts run together.

**Visual recommendation:** move the affected spots only on chapters where label collisions occur, so each label can sit below its spot. This is a scoped layout recommendation, not an instruction to move every chapter's spots.

**Acceptance checks**
- [ ] At 568×320, “Lower Gate” and “East Redoubt” labels and counts are visually separate.
- [ ] Each label can sit below its corresponding spot without obscuring paths or objectives.
- [ ] Spot movement is limited to chapters with actual collisions.
- [ ] Other supported viewport sizes remain readable after the adjustment.

---

## Validation limits

The supplied review says all prior checks were performed in headless Chromium. It reports that neither a physical-phone check nor a human playtest has been completed.

- [ ] Test on a physical phone.
- [ ] Conduct a human playtest.
- [ ] Verify Chapter VI counts and the perfect-play case against the actual runtime resolver if the owner approves the rebalance.
- [ ] Review Chapter 1–7 result screens.

Do not describe headless Chromium results as physical-device or human-playtest validation.

## Recommended next order

1. Obtain the owner's Chapter VI decision before any balance change is made.
2. Obtain the two EAS-005 decisions on sensing and intercept.
3. Resolve the EAS-007 Chapter VIII label collision at 568×320.
4. Complete EAS-001 tray interaction and accessibility states.
5. Review EAS-002 Chapter 1–7 result screens.
6. Decide the EAS-003 chapter map background direction.
7. Preserve EAS-006's permanent-ID dependency before introducing XP or identity.
8. Schedule physical-phone testing and a human playtest.

## Ownership and evidence boundary

- Easel owns this review record and may revise it only inside `Ink-Drafts/easel/`.
- Ship Claude owns runtime code, resolver behavior, tests, and implementation of any owner-approved balance change.
- The balance percentages and proposed new totals are reported from the supplied independent enumeration of the described rule; they are not confirmed by running `camp-res.js`.
- Ticket statuses and outstanding items are transcribed from the user-pasted Unity AI review and have not been independently re-tested in this task.
- No runtime files, assets, tests, or game rules were changed.
