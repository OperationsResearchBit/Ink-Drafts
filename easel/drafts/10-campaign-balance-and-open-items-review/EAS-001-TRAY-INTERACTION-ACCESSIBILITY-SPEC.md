# EAS-001 — tray interaction and accessibility specification

**Owner:** Easel — interaction design, visual states, and review criteria  
**Runtime implementation owner:** Ship Claude  
**Status:** Design specification drafted; implementation and hands-on accessibility validation remain open  
**Source:** User-pasted Unity AI review status for EAS-001  
**Scope:** Mid-stroke feedback, cancellation while the tray is open, lost pointer-capture recovery, keyboard access, and screen-reader clarity  
**Boundary:** This is an Easel design artifact only. It does not change input code, order rules, gesture recognition, or runtime tests.

## Purpose

The tray shell is reported as accepted. The remaining work is about making the tray understandable and safe when normal interaction is interrupted, and making the same controls usable without touch.

The tray is a supporting command surface. It must never compete with the player's direct battlefield drawing interaction or leave the player unsure whether an order was issued.

## Interaction principles

1. **The battlefield gesture remains primary.** Beginning a direct battlefield stroke takes priority over an open or opening tray.
2. **No ambiguous completion.** An interrupted or cancelled stroke must not look like a successfully issued order.
3. **Dismissal is not an order.** Closing the tray must not activate a command, select a default action, or commit an unfinished drawing gesture.
4. **Focus remains recoverable.** Keyboard and assistive-technology users must be able to open, use, and dismiss the tray without losing their place.
5. **State is communicated in more than one way.** Important states must not rely only on color, animation, or sound.
6. **Motion is optional.** Reduced-motion settings preserve the same state changes and input priority without requiring sliding animation.

## State and feedback model

| State | What the player sees | Interaction meaning |
|---|---|---|
| Tray closed / ready | Only the accepted collapsed handle or entry cue is visible. Battlefield remains unobstructed. | Normal battlefield input is available. |
| Tray opening | The tray moves toward its open position without overshoot. Its controls are not presented as fully ready until the open state is reached. | A new battlefield stroke can interrupt the transition immediately. |
| Tray open / idle | The tray content is stable; the active section and available actions are clear. The battlefield remains visible around it. | Tray controls can be operated. A battlefield pen-down dismisses/yields the tray. |
| Stroke started | The tray retracts or yields immediately. The live stroke/ink preview is the dominant feedback. | The battlefield owns the interaction. No tray control may activate from the same contact. |
| Stroke active | The developing stroke remains visually continuous and attached to the input point. Avoid adding a second status panel or unrelated animation. | The player is still drawing; the order is not presented as complete. |
| Stroke cancelled | The incomplete stroke is visibly removed or marked as cancelled, and the battlefield returns to its neutral ready state. | No order is issued from the incomplete stroke. |
| Focus moved to tray | A clear focus indicator marks the currently focused handle or control. | Keyboard or assistive-technology navigation is active; no battlefield order is created by focus movement. |

### Mid-stroke feedback

- The live stroke itself is the primary indication that a drawing action is in progress.
- Preserve a clear distinction between a provisional stroke and a completed order. Do not show the final order marker, success treatment, or completion message before the stroke is committed.
- Keep the player's input point and the visible stroke visually connected; avoid lagging decorative effects that could make the stroke appear detached.
- While the stroke is active, tray surfaces remain visually and interactively subordinate.
- If the stroke is interrupted, transition to the cancelled state rather than leaving a partial line that resembles a valid order.

**Design restraint:** do not add a persistent “drawing” banner or extra HUD element unless a screenshot review demonstrates that the live stroke is insufficient.

## Cancellation while the tray is open

Cancellation and dismissal are different outcomes and must be distinguishable.

- The tray must provide a predictable way to dismiss it without selecting an action.
- A clearly labelled close/dismiss affordance should be available; tapping the backdrop may also dismiss only if that behavior is consistent with the existing interaction model.
- If an unfinished order draft can coexist with the open tray, provide an explicit way to cancel that draft. Do not overload the tray close affordance to mean both “close tray” and “cancel order.”
- Cancelling a draft must visibly remove or mark the provisional stroke as cancelled and return the interface to a neutral ready state.
- Closing the tray must not commit a provisional order or trigger the currently highlighted/default command.
- Escape should dismiss the tray for keyboard users, following the same non-committing behavior.

**Required distinction in labels:** use “Close” or “Dismiss” for the tray; reserve “Cancel order” for an actual provisional order. Do not use a generic “Cancel” label for both actions in the same state.

## Lost pointer-capture recovery

The player must never be left in a stuck drawing or stuck-tray state after the input device or browser loses pointer capture.

Expected player-facing recovery:

1. Stop treating the interrupted contact as active.
2. Do not synthesize a successful pointer-up or commit an incomplete order.
3. Clear the provisional stroke or give it an unmistakable cancelled treatment.
4. Return the tray and battlefield to a stable, interactive state.
5. Ensure the next independent tap or stroke works normally.
6. Where an assistive-technology announcement is appropriate, communicate that the in-progress drawing was cancelled; do not repeatedly announce transient pointer events.

A lost capture must not leave an invisible overlay, disabled battlefield, stuck pressed appearance, or stale focus indicator.

## Keyboard interaction

Keyboard operation should mirror the visible tray hierarchy rather than expose a separate, undocumented command system.

- The tray handle is reachable by normal keyboard navigation and exposes whether the tray is expanded or collapsed.
- When opened, focus moves to a predictable first useful control or remains on the handle if the design requires the user to choose a section first. Pick one behavior and keep it consistent.
- Tab and Shift+Tab move through visible, enabled controls in a logical visual order.
- Enter and Space activate the focused button or disclosure control.
- Escape closes the tray without issuing an order and returns focus to the tray handle.
- Focus is always visibly indicated with a high-contrast outline or equivalent treatment that is not clipped by the tray edge.
- Disabled or unavailable actions are visibly distinct and are not presented as operable.
- Keyboard focus movement must never draw on the battlefield or activate a command merely because focus passes over it.

Do not introduce letter-key shortcuts in this specification; any future shortcut system should be separately designed to avoid conflicts with browser and assistive-technology commands.

## Screen-reader semantics

Use the platform's native semantic controls and meaningful names. The visual label and accessible name should agree.

- Expose the tray handle as a button or disclosure control with a concise name and an expanded/collapsed state.
- Give the tray a meaningful label, such as “Command tray,” and keep its heading available to assistive technology.
- Ensure every action has a unique, descriptive name. Avoid icon-only controls with no accessible label.
- Preserve a logical reading order that matches the visible order of controls.
- Announce meaningful state changes, such as tray expanded/collapsed and an interrupted drawing cancelled, without announcing every animation frame or pointer movement.
- Do not rely on color, position, or icon shape alone to communicate selected, disabled, cancelled, or expanded states.
- Keep focus within the visible interaction model; closing the tray restores focus to the element that opened it when that element remains available.

This document specifies user-facing semantics, not a particular code framework or accessibility API implementation.

## Motion and visual treatment

- Opening/closing motion should be restrained and interruptible.
- If a battlefield stroke begins during a transition, the tray yields immediately; it must not finish a stale animation before allowing the stroke.
- Reduced-motion mode removes drawer travel and uses a brief state/opacity change while preserving all focus and input behavior.
- Focus indicators must remain visible in both light and dark visual contexts and must not be hidden beneath clipped tray edges.
- The cancelled-stroke treatment should be visibly different from a valid completed order but should not add persistent clutter.

## Acceptance checklist

### Touch and pen interruption
- [ ] Opening, open, and closing tray states all yield to a new battlefield stroke.
- [ ] The same contact that begins a battlefield stroke cannot also activate a tray control.
- [ ] A provisional stroke is distinguishable from a completed order.
- [ ] An interrupted stroke is visibly cancelled and does not appear to have issued an order.
- [ ] The next independent tap or stroke works after cancellation.

### Cancellation and recovery
- [ ] The tray can be dismissed without selecting a command.
- [ ] Tray dismissal does not commit an unfinished order.
- [ ] If a draft can coexist with the tray, “Close tray” and “Cancel order” are distinct actions.
- [ ] Lost pointer capture returns the interface to a stable state.
- [ ] No ghost stroke, invisible input blocker, or stuck pressed state remains.

### Keyboard
- [ ] The tray handle and every enabled visible control are reachable by keyboard.
- [ ] Focus order follows the visual hierarchy.
- [ ] Enter and Space activate the focused control.
- [ ] Escape dismisses the tray without issuing an order.
- [ ] Focus returns to the tray handle after dismissal.
- [ ] Focus is visible and not clipped.

### Screen reader
- [ ] The tray handle announces its name and expanded/collapsed state.
- [ ] The tray has a meaningful label and heading.
- [ ] Controls have descriptive accessible names and correct disabled states.
- [ ] State changes are announced without noisy transient announcements.
- [ ] No important state is communicated by color or animation alone.

### Validation evidence
- [ ] Test with keyboard-only navigation.
- [ ] Test with at least one screen reader on a supported platform.
- [ ] Exercise pointer-capture loss and interrupted gestures.
- [ ] Review the tray at phone portrait and landscape sizes.
- [ ] Record the device/browser/assistive-technology combination and observed results.

## Evidence and ownership boundary

The source review reports that the tray shell was accepted, but does not provide current screenshots, a keyboard test log, a screen-reader test log, or a reproduced pointer-capture failure. The states and checks above are a design specification, not a claim that those validations have passed.

Easel owns this interaction-design document and visual review criteria. Ship Claude owns any changes to runtime input handling, focus management, semantics, and automated/runtime tests. No runtime code, game rules, or tests were inspected or changed for this document.
