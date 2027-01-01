# FC-06 — Formation Clash target UI and interaction

**Source ticket:** [Ink-Drafts #6](https://github.com/OperationsResearchBit/Ink-Drafts/issues/6)  
**Depends on:** FC-04 product/client decisions and FC-05 stable domain API.  
**Implementation owner:** Ship Claude after target confirmation.

## Objective

Deliver a target-native, responsive, accessible interface for the approved Formation Clash experience. The current canvas demo is an interaction reference only; it is not a production design system or an approved final layout.

## Prototype behaviors worth evaluating

- The missing noise module is now supplied; water texture rendering writes image pixels locally without external packages.
- InkStroke validates finite points, includes the final segment and restores canvas state using try/finally.
- EaselBar scales pointer coordinates through the canvas bounding rectangle and removes its pointer listener on destroy.
- The HTML demo also provides visible controls with keyboard focus styling and an ARIA live status region.
- Canvas and DOM controls currently expose overlapping command surfaces. Ship should choose one coherent production interaction model and prevent duplicate command submission.

## Requirements

1. Build the UI only after target and viewport/device requirements are agreed.
2. Treat the UI as a command client: show pending, accepted, rejected and resolved states from the authoritative domain/API. Do not optimistically imply a command was accepted.
3. Give clear feedback for resource shortages, invalid commands, stale state, offline/reconnect, save failure and server rejection.
4. Ensure touch/pointer coordinates are transformed correctly for CSS-scaled canvases and high-DPI displays; handle pointer capture, cancellation and lost capture according to the approved interaction contract.
5. Keep all essential actions operable by keyboard and assistive technology. Provide accessible names, focus order, visible focus, status announcements and non-color-only state signals.
6. Respect reduced motion and test color contrast, text scaling and mobile orientation.
7. Protect the drawing/board area from accidental page scroll/zoom only while interacting with it; preserve reachable navigation and controls.
8. Never use unsafe HTML insertion for user/player-controlled text. Use text nodes/textContent or a safe rendering component.
9. Avoid external runtime dependencies unless the owner approves their supply-chain, availability and hosting impact.

## Deliverables

- Production UI design/interaction spec or approved visual reference.
- Target-native implementation connected to the FC-05 domain API.
- Browser-based tests for control and state flows; mocked canvas tests where canvas is retained.
- Accessibility checklist and results (keyboard, screen reader, contrast, reduced motion).
- Viewport/device test matrix with screenshots or recordings.
- Clear fallback for unavailable canvas, storage and network where relevant.

## Acceptance criteria

- [ ] All required actions can be completed without hidden canvas-only hit targets.
- [ ] Pointer/touch positions remain correct at supported scales and orientations.
- [ ] Pointer capture/cancel/lost-capture behavior matches the approved interaction design.
- [ ] Duplicate action submission is prevented and server acceptance/rejection is shown truthfully.
- [ ] Keyboard and assistive-technology use works for every essential action.
- [ ] Contrast, text scaling and reduced-motion behavior pass the agreed checks.
- [ ] No unsafe HTML sink is used for untrusted text.
- [ ] Resource, save, network and validation errors are visible and recoverable.
- [ ] Browser test suite passes on the exact candidate SHA.
- [ ] Supported mobile/desktop device smoke tests are recorded; untested devices are listed explicitly.

## Explicit non-goals

Do not port the prototype UI without target design review. Do not invent game rules in labels/tooltips. Do not add account/auth/persistence behavior outside the approved architecture. Do not claim the current standalone canvas demo is production-ready because its mock UI tests pass.

## Completion report

Record changed paths, viewport/browser/device evidence, accessibility checks, console/network errors, screenshots/recordings, test results and remaining limitations. Keep #6 open until all supported-device UI acceptance checks are complete.
