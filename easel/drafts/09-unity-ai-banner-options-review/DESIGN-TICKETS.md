# Ink Skirmish — Unity AI banner and Options panel review tickets

**Owner:** Easel — UI/visual review and design-ticket drafting inside `Ink-Drafts/easel/`  
**Runtime implementation owner:** Ship Claude  
**Status:** Proposed tickets for review; findings are not independently reproduced  
**Source:** User-pasted Unity AI review of 18 banner and Options panel files. The reviewer says the findings are from code reading only and that the code was not run.  
**Scope:** Banner / Options panel presentation, interaction feedback, and related code-review triage. No runtime or source files are changed by this document.

## Review summary

The Unity AI review describes a well-separated implementation: shared state in `data.js`, one job per file, and player-provided text assigned through `textContent`. The reported concerns include two chip-state bugs, silent offline-to-account restoration, a possible emblem mismatch, banner canvas cost, toast overlap, state coercion, duplicated level calculation, small/faded controls, duplicate style mounting, and missing file headers.

The seven ticket groups below preserve the review's suggested grouping. Each is marked as a report to verify, not a confirmed live defect.

---

## BANNER-01 — Locked item with no price must not crash

**Priority:** P0 · Reliability  
**Type:** Shop-chip state and fallback presentation

### Reported issue
The review says that when a player does not own an item and the shop has no matching price entry, `p` is undefined. The chip then evaluates `p[0] + ' coins'`, which may throw. The click path may also issue a buy action without a valid price.

### Design / behavior task
- Define a clear unavailable state for an unowned item with no shop entry.
- Show **Unavailable** rather than a price or purchase affordance.
- Make the chip visibly and semantically disabled.
- Ensure the unavailable state cannot appear purchasable or equipped.

### Acceptance checks
- [ ] Missing price data does not produce a broken chip or visible error state.
- [ ] Unowned items without a price show “Unavailable”.
- [ ] The chip is disabled and cannot trigger a buy action.
- [ ] Owned items continue to display their owned/equipped state normally.
- [ ] The fallback is legible at phone size.

**Implementation note:** The guard and click-path protection are runtime code work for Ship. Easel's scope is the visible state and its clarity.

---

## BANNER-02 — XP-only unlocks should not display “0 coins”

**Priority:** P1 · State clarity  
**Type:** Unlock-cost label

### Reported issue
The review says an item with a cost tuple such as `[0, xp]` can display “0 coins” even when the XP requirement is met. It notes that `pane-next.js` already skips zero coin costs.

### Design task
- Use **Free** or **Claim** for an XP-only item once its XP requirement is met.
- Keep the XP requirement clear while the item remains locked.
- Do not display a coin price when the coin component is zero.
- Keep the label consistent with the corresponding next/unlock panel.

### Acceptance checks
- [ ] No eligible XP-only unlock displays “0 coins”.
- [ ] An unlocked zero-coin item has a clear Free or Claim label.
- [ ] A still-locked XP-only item explains the remaining XP requirement.
- [ ] The chip's label and enabled state agree.

**Implementation note:** Cost interpretation and state calculation require runtime verification; Easel defines the user-facing wording and visual hierarchy.

---

## BANNER-03 — Offline banner picks need clear account-restoration feedback

**Priority:** P1 · Player trust  
**Type:** Offline state and confirmation messaging

### Reported issue
The review says that offline, every chip is treated as owned and selections are saved locally. When the player reconnects, `wallet.js` replaces the local banner with the server banner without explaining the change.

### Design task
Explore a clear and non-alarming message when the account banner is restored, such as **“Your banner was restored from your account.”** The alternative is to preserve meaningful locked/free states while offline, if runtime behavior supports it.

- Make the distinction between local preview/selection and account-saved selection understandable.
- Do not imply an offline pick was permanently purchased or saved to the account.
- Avoid presenting the restoration message as an error or loss of paid content.

### Acceptance checks
- [ ] Reconnection that replaces a local selection has an understandable explanation.
- [ ] The message does not imply an account purchase was reversed.
- [ ] The final equipped state is visually clear after restoration.
- [ ] The message does not obscure the Options panel or important controls.
- [ ] Offline and connected states have consistent labels and affordances.

**Trade-off:** A toast is lightweight but can be missed; a persistent inline status is clearer but occupies panel space. Review both options.

**Implementation note:** Offline ownership semantics and server reconciliation must be verified by Ship. This ticket does not prescribe a change to account authority.

---

## BANNER-04 — Header side emblems should match the selected emblem, if intended

**Priority:** P2 · Visual consistency  
**Type:** Header emblem presentation

### Reported issue
The review says the two small header emblems are always drawn with `B.emblem(c,0,10)`, while the large header emblem and corner emblems use the player's selected emblem `E`.

### Design task
- Confirm whether the two small side emblems are intended as fixed Drops decoration or as representations of the player's selected emblem.
- If they represent the player choice, align their visual state with the selected emblem.
- If they are intentionally fixed decoration, preserve them and make their decorative role visually clear enough not to imply selection.

### Acceptance checks
- [ ] The intended meaning of the side emblems is documented.
- [ ] If player-linked, all player-linked header emblems reflect the same selection.
- [ ] If decorative, they do not visually contradict the selected emblem.
- [ ] Header composition remains balanced at narrow widths.

**Open decision:** Unity AI explicitly marks this as conditional. Do not change the art until the intended meaning is confirmed.

---

## BANNER-05 — Reduce banner canvas cost on phones

**Priority:** P1 · Mobile performance  
**Type:** Canvas presentation / responsive rendering

### Reported issue
The review estimates that an 800×1070 banner rendered at 2× creates a 1600×2140 canvas, approximately 13–14 MB of pixel storage before any additional cloth-shader copy. It suggests capping the scale at `Math.min(2, devicePixelRatio)`, or using 1.5 on small screens.

### Design / review task
- Establish a responsive visual-quality target for the banner at phone sizes.
- Compare crispness and memory/performance implications at 1×, 1.5×, and 2×.
- Avoid visible softness, jagged edges, or inconsistent detail when scale changes.
- Keep the banner visually stable during viewport changes.

### Acceptance checks
- [ ] Phone-sized layouts do not render at an unnecessarily high backing scale.
- [ ] Banner text, emblem, and cloth detail remain legible at the selected scale.
- [ ] Scale changes do not create visible jumps or blurry transitions.
- [ ] Performance and memory are measured on representative devices before selecting a final cap.

**Implementation note:** Actual backing-store scale and shader allocation are runtime/performance work. The supplied review's memory estimate is not independently measured here.

---

## BANNER-06 — Toast queue, numeric state coercion, and server-owned level

**Priority:** P2 · Feedback and state consistency  
**Type:** Combined technical/UI review

### Reported issues
The review groups three observations:
1. Toasts all use `top:14px`, so simultaneous award and `Banner.say` messages can overlap.
2. `wallet.js` accepts `color`, `pattern`, `emblem`, and `skin` without numeric coercion; string values may fail strict selected-state comparisons.
3. `pane-acct.js` calculates level as `1 + floor(xp/100)` client-side, which may diverge if the server's level rule changes.

### Design task
- Design a toast stacking/queue presentation that keeps simultaneous messages readable without covering key controls.
- Define consistent selected-state visuals for banner chips, independent of how state values are represented internally.
- Ensure the account panel presents one authoritative level value and does not show contradictory level/progress information.

### Acceptance checks
- [ ] Two simultaneous messages do not overlap or become unreadable.
- [ ] Toasts have a clear order and dismiss/timeout behavior.
- [ ] Exactly one selected chip is visibly selected for each relevant category.
- [ ] Account level and XP progress remain internally consistent.
- [ ] Toast placement adapts to narrow screens and does not cover essential controls.

**Implementation note:** Toast queue logic, numeric coercion, and server-provided level data are runtime tasks for Ship. Easel defines the visible behavior and review criteria; no client/server authority change is assumed here.

---

## BANNER-07 — Improve chip text size and avoid compounded fading

**Priority:** P2 · Mobile readability  
**Type:** Options panel visual hierarchy

### Reported issue
The review says chip labels are around 10px and section headings around 11px, which may be too small on phones. Locked and disabled chips reportedly fade twice (0.4 × 0.6), making them nearly invisible.

### Design task
- Increase chip-label and section-heading readability at phone scale.
- Keep locked, unavailable, disabled, selected, and equipped states visually distinct.
- Avoid compounded opacity that makes the chip or its label disappear.
- Use more than color alone to distinguish state: label, icon, outline, or pattern may help.
- Preserve a compact panel without making controls cramped.

### Acceptance checks
- [ ] Chip labels are readable at representative phone widths.
- [ ] Section headings establish hierarchy without overwhelming the panel.
- [ ] Disabled and locked items remain legible while clearly non-interactive.
- [ ] Selected/equipped state is distinguishable from merely available state.
- [ ] Opacity treatment is applied consistently and does not compound unintentionally.

**Trade-off:** Larger labels improve readability but reduce the number of visible chips. Prefer clear grouping and scrolling over shrinking text below comfortable size.

---

## Additional code-maintenance note — style mounting and file headers

The review also notes:
- Repeated `mount()` calls append another `<style>` element.
- The reviewed files do not use the repository's `/* System: <name>. … */` header convention.

These are not separate visual-design tickets. Ship should verify whether repeated mounting occurs in actual lifecycle paths and apply the project's current source-file convention when files are next edited. Easel has not inspected the repository instructions or source files for this review.

## Suggested review order

1. **BANNER-01** — prevent broken/unavailable shop chips.
2. **BANNER-02** — make XP-only unlock labels truthful.
3. **BANNER-03** — explain offline-to-account restoration.
4. **BANNER-05** — validate mobile banner rendering cost.
5. **BANNER-07** — improve phone readability and state visibility.
6. **BANNER-06** — resolve toast and state-consistency concerns.
7. **BANNER-04** — confirm emblem intent before changing it.

## Ownership and evidence boundary

- Easel owns this ticket document and may revise it only inside `Ink-Drafts/easel/`.
- Ship Claude owns source changes, runtime behavior, performance measurement, and testing.
- Findings are transcribed from the user-pasted Unity AI code review. They have not been reproduced or verified against the 18 files in this task.
- No runtime code, assets, or server behavior were changed.
- Next validation: Ship reviews the referenced files and confirms each finding; design review should then compare the Options panel at 320px and 390px widths and verify the proposed states against real screenshots.
