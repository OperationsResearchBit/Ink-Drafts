# Banner / Options — player-facing presentation specification (BANNER-02, 03, 07)

**Owner:** Easel — visual language, copy, interaction feedback, and design acceptance criteria  
**Runtime owner:** Ship Claude — state calculation, account reconciliation, rendering implementation, and tests  
**Status:** Design recommendation; requires review against current UI screenshots  
**Source:** User-pasted Unity AI review recorded in `DESIGN-TICKETS.md`  
**Scope:** XP-only unlock labels (BANNER-02), offline-to-account restoration feedback (BANNER-03), and chip readability/state hierarchy (BANNER-07)  
**Boundary:** This is a presentation specification only. It does not define or change purchase rules, ownership authority, account reconciliation, toast logic, canvas scale, or runtime code.

## Shared presentation principles

1. **The label must tell the truth.** Do not show a coin price when the item has no coin cost.
2. **The current state must be obvious.** A player should be able to distinguish locked, available, selected, equipped, and unavailable without interpreting several faint visual effects.
3. **Offline and account state must not be conflated.** A local/offline choice should not be presented as a permanent account purchase or saved account selection.
4. **Text remains readable when a control is disabled.** Disabled means non-interactive, not visually invisible.
5. **Use a consistent vocabulary.** The same state should not receive different labels in the banner chip and the related next/unlock panel.
6. **Keep the panel compact through grouping, not tiny text.** Where the number of chips exceeds the available width, use clear grouping or scrolling rather than shrinking labels until they are difficult to read.

---

## BANNER-02 — XP-only unlock wording and state presentation

### Player-facing problem

A zero-coin / XP-required item should not be described as costing “0 coins.” That wording adds noise and can make the player wonder whether the item is broken or whether a coin payment is still required.

### Recommended copy system

| Item state | Primary label | Supporting information |
|---|---|---|
| XP requirement not met | **Locked** | “Requires [X] XP” or the remaining XP amount, using the value already presented by the UI |
| XP requirement met; item can be collected | **Claim** | No coin-price label |
| XP requirement met; item becomes available without a separate claim action | **Free** | No coin-price label |
| Item already owned/equipped | Preserve the existing **Owned** / **Equipped** vocabulary | Do not show a purchase label |

**Copy decision:** Use **Claim** when the player must activate a claim action. Use **Free** only when the item is simply available without a claim step. Do not show both labels simultaneously on the same primary control.

### Visual hierarchy

- The primary action/state word is the strongest text in the chip.
- An unmet XP requirement is secondary but fully readable.
- The coin-price area is absent when the coin component is zero; do not replace it with “0 coins.”
- Keep the same state wording in the matching next/unlock panel so the player sees one coherent unlock model.

### Acceptance checklist

- [ ] An XP-only item never displays “0 coins.”
- [ ] A locked item states the XP requirement clearly.
- [ ] A collectible item uses “Claim”; an immediately available item uses “Free.”
- [ ] Owned and equipped states are not confused with an available-to-claim state.
- [ ] Chip and next/unlock panel use consistent wording.
- [ ] The label remains readable at the narrowest supported phone layout.

### Trade-off

“Free” is shorter and easy to scan, but it can imply that the item is already available. “Claim” is more explicit when a player action is required. The design must reflect the actual state presented by the runtime; Easel does not decide whether an item requires a claim action.

---

## BANNER-03 — offline selection and account-restoration feedback

### Player-facing problem

The supplied review reports that an offline banner choice may be replaced by the account banner after reconnection without an explanation. The player needs to understand which banner is currently active and why it may differ from the offline choice.

### Recommended message hierarchy

When an account banner is restored and differs from the local/offline selection:

**Primary message:** “Your account banner has been restored.”

**Optional clarification:** “Your account selection is now active.”

The message should describe the resulting state without implying that a paid item was removed, that an offline preview was permanently purchased, or that the user's account data was lost.

### Preferred presentation

Use a compact inline status in the banner/Options area when the restoration changes the visible selection. This is preferred over a transient toast because the player may need to compare the restored banner with the one they had selected offline.

- Keep the status close to the banner preview or selection control it explains.
- Give the restored account banner a clear selected/equipped treatment.
- If a prior offline choice is shown, label it explicitly as a local/offline choice; do not make it look like the active account banner.
- Keep the notice concise and visually subordinate to the selected banner.
- Do not cover the preview, chip labels, or primary controls.
- If the UI cannot show both selections, state the restored result plainly rather than implying a comparison that is not available.

A brief toast may supplement the inline notice, but should not be the only explanation when the active selection changes.

### State vocabulary

| Concept | Recommended wording |
|---|---|
| Account selection is active | “Account banner restored” |
| A local/offline choice is not the active account selection | “Offline selection” |
| Account state is not yet confirmed | “Waiting for account sync” only if this is a real visible state in the product |
| Restoration has completed | “Your account banner has been restored.” |

Do not display “Saved,” “Purchased,” “Lost,” or “Refunded” unless the actual account state and transaction semantics support that wording.

### Acceptance checklist

- [ ] A changed selection after reconnection has an understandable explanation.
- [ ] The active account banner is visually unmistakable after restoration.
- [ ] An offline/local selection is not presented as a permanent account purchase or saved account choice.
- [ ] The message does not imply loss or reversal of paid content.
- [ ] The notice does not obscure the banner preview or essential controls.
- [ ] The player can tell which selection is currently active without relying on color alone.
- [ ] If no selection changed, the interface does not show a misleading restoration notice.

### Trade-off

An inline notice is harder to miss and supports comparison, but takes up panel space. A toast is compact, but can disappear before the player understands a changed selection. The preferred inline treatment should be used only when there is a meaningful visible change to explain.

---

## BANNER-07 — chip typography, state visibility, and opacity

### Player-facing problem

The supplied review reports chip labels around 10px and section headings around 11px, plus locked/disabled chips that may become excessively faint due to layered opacity. The result can be a dense panel where the player cannot comfortably read labels or tell which items remain usable.

### Typography direction

Use these as design targets for the phone-size review, not as claims about current rendered measurements:

- **Chip label:** target approximately 13–14 CSS px at the standard phone layout.
- **Section heading:** target approximately 14–16 CSS px, with weight or spacing establishing hierarchy.
- **Secondary requirement text:** target approximately 12–13 CSS px; do not reduce it to the same tiny scale as decorative metadata.
- Preserve a clear difference between section headings, chip names, and secondary requirement text.

If all chips cannot fit at these sizes, prefer fewer visible rows with scrolling or grouping over shrinking the entire panel.

### State differentiation

Use a combination of wording, iconography, outline, and surface treatment. No state should be represented by opacity or color alone.

| State | Visual treatment | Text / cue |
|---|---|---|
| Available | Normal contrast and normal emphasis | Item name; action only where needed |
| Locked | Muted surface with readable text and a distinct lock cue | “Locked” or the unmet requirement |
| Unavailable | Clearly disabled surface, still readable | “Unavailable” |
| Selected | Strong outline or clear selection marker | Selected state is apparent without color alone |
| Equipped | Stable, unmistakable marker distinct from a temporary selection highlight | “Equipped” or existing equivalent |
| Owned but not equipped | Normal readable surface, lower emphasis than equipped | “Owned” or existing equivalent |

### Opacity and contrast direction

- Avoid multiplying opacity at multiple nested levels.
- Treat disabled/locked presentation as a deliberate palette and border treatment rather than fading the whole chip and its contents independently.
- Keep names and requirements legible in locked and disabled states.
- Keep a visible edge or state marker so low-emphasis items do not disappear into the panel background.
- Maintain the same state grammar across chip categories.

### Acceptance checklist

- [ ] Chip labels are comfortably readable at the narrow phone layout.
- [ ] Section headings establish hierarchy without dominating the panel.
- [ ] Locked and unavailable chips remain readable.
- [ ] Locked, unavailable, selected, equipped, and owned states are visually distinguishable.
- [ ] State is not communicated by opacity or color alone.
- [ ] A chip's text does not become faint because opacity has been applied more than once.
- [ ] The layout remains usable without forcing all chips into a single dense view.

### Trade-off

Increasing type size may reduce the number of chips visible at once. That is preferable to labels that are technically present but difficult to read. Use grouping, scrolling, and consistent chip dimensions to preserve order and scanability.

---

## Cross-ticket review sequence

1. Review the XP-only locked and claimable states together, including the matching next/unlock panel.
2. Review the offline-to-account restoration state with a visible selection change and with no selection change.
3. Review chip typography and all state variants at the narrowest supported phone width, then at a wider phone width.
4. Check that the three treatments share one visual vocabulary and do not conflict.

## Evidence required before acceptance

The Unity AI source review was reported as code-reading only and did not include current UI screenshots or a live interaction run. Before marking these presentation items accepted, review current screenshots or a running build that shows:

- An XP-only item with unmet XP.
- An XP-only item that can be claimed or is immediately available.
- Reconnection where the account banner differs from the local/offline choice.
- Locked, unavailable, selected, equipped, and owned chips.
- The Options panel at narrow and wider phone widths.

Record the viewport and state for each example. Do not describe this document as proof that the current UI already meets these criteria.

## Ownership and non-goals

- Easel owns the copy recommendations, visual state hierarchy, layout guidance, and design acceptance criteria in this document.
- Ship Claude owns verification of underlying data/state behavior, account reconciliation, rendering implementation, tests, and performance.
- This document does not define a new purchase flow, change account authority, decide offline ownership semantics, or specify toast queue logic.
- BANNER-04 emblem intent remains a separate owner decision.
- No runtime source, production art, or tests were inspected or changed for this specification.
