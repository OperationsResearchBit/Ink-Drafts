# Ink Skirmish — sliding menu and battlefield layout design tickets

**Owner:** Easel (visual design and interaction-design drafts only)  
**Implementation owner:** Ship Claude  
**Status:** Proposed design tickets for review; not approved runtime requirements.  
**Location:** `Ink-Drafts/easel/drafts/07-sliding-menu-and-layout/`  
**Evidence basis:** User-provided observations and prior design decisions summarized below. No runtime source files were inspected or changed for this design pack.

## Shared design direction

The battlefield owns the screen. Menus should overlay the battlefield rather than reserve permanent vertical space or resize the playfield. The menu system should feel like sliding paper command folios around a live ink battlefield, not a stack of conventional app panels.

The design uses three presentation states:

- **Collapsed:** only a small handle/status hint is visible.
- **Peek:** a compact summary is visible without covering the active tactical area.
- **Expanded:** the full command or Radio Traffic content is available.

Two primary drawers establish the system:

- **Top Command drawer:** command/status and tactical overview.
- **Bottom-up Radio Traffic drawer:** event feed and concise battle communication.

A **contextual squad menu** is a separate third surface, shown only when a squad is selected.

### Global interaction rules

1. Drawers overlay the battlefield. They must not change the battlefield's layout dimensions or cause the playfield to reflow.
2. An active pen stroke has absolute input priority. On pen-down, open drawers retract immediately and any menu gesture is cancelled. A menu must never capture, delay, bend, or reinterpret an in-progress order stroke.
3. Only drawer handles accept swipe-to-open/close gestures. Do not make the whole drawer content a swipe surface.
4. Drawer transitions are interruptible and support reduced motion. No bounce, spring overshoot, or lingering invisible touch blockers.
5. Avoid opening competing panels. Opening one primary drawer closes the other; the contextual squad menu yields to a new direct drawing command.
6. Keep status and action labels legible at phone size. Prefer short labels and clear icon-plus-text combinations over tiny icon-only controls.
7. Do not let decorative controls, flags, or bottom navigation overlap the battlefield edge or become clipped.
8. Keep the battlefield visually dominant. The map and unit tokens remain the primary focus; drawer surfaces should be visually quieter until opened.

### Motion guidance

| Interaction | Target feel | Design timing |
|---|---|---:|
| Quick control / collapse on pen-down | Immediate, crisp | 120–160 ms |
| Drawer open/close and navigation | Smooth, controlled | 220–300 ms |
| Cinematic event / battle playback transition | Deliberate, readable | 350–550 ms |

These are design targets for motion studies, not measured runtime timings. Reduced-motion presentation should remove decorative travel and use a short opacity/state change.

---

## Ticket EASEL-MENU-01 — Landscape-first battlefield layout

**Priority:** P0 · Foundation  
**Type:** Visual layout and responsive composition  
**Problem statement:** The current layout is reported to leave too much vertical space outside the battlefield: top and bottom bars reserve space, the battlefield is reported around 828px wide on desktop but only 278px in phone landscape, portrait framing trims map edges, rails are too small to read, and the bottom flag clips. The menu should give the battlefield more usable screen area without distorting its logical coordinate space.

**Design task**

- Establish a landscape-first composition in which the battlefield is the dominant, stable canvas.
- Move secondary navigation and command surfaces into overlay drawers rather than permanent top/bottom bars.
- Keep the complete battlefield visible within the available safe area. In portrait, use a deliberate fit/crop strategy that does not silently cut off important map edges or objective bases.
- Increase rail and status text to a phone-readable size; do not solve crowding by shrinking labels.
- Keep the bottom flag and all edge-mounted controls inside the safe visual boundary.
- Keep menu width generous enough to read when expanded, while preserving a visible portion of the battlefield in peek state.
- Make the layout work across desktop, phone portrait, and phone landscape without changing the battlefield's logical geometry.

**Composition to explore**

- Battlefield: full available stage, fixed aspect/coordinate relationship.
- Top edge: compact Command handle and essential match status.
- Bottom edge: compact Radio Traffic handle and a small playback/status strip.
- Expanded drawers: float over the stage with opaque enough surfaces for legibility and restrained borders/shadows that match the paper-and-ink art direction.
- No permanent blank bands reserved for collapsed drawer contents.

**Acceptance / review checks**

- [ ] Battlefield is not resized when either drawer opens.
- [ ] Collapsed drawers do not reserve large vertical bands.
- [ ] Portrait and landscape compositions keep important battlefield content visible.
- [ ] Bottom flag is fully visible and not clipped.
- [ ] Rail labels and key status text are readable at phone scale.
- [ ] Expanded drawers are wide enough for their content and still feel attached to the battlefield.
- [ ] No horizontal page overflow or accidental page-level scroll is introduced.
- [ ] The visual hierarchy remains battlefield first, controls second.

**Non-goals:** Changing map dimensions, objective coordinates, combat rules, order resolution, or server behavior.

---

## Ticket EASEL-MENU-02 — Command and Radio Traffic sliding drawers

**Priority:** P0 · Primary menu behavior  
**Type:** Drawer visual states and interaction choreography  
**Problem statement:** Fixed bars consume battlefield space and compete with direct tactical interaction. Players need access to commands and battle information without losing the map.

**Design task**

Create coordinated top and bottom drawers with three clear states:

1. **Collapsed:** small handle, current section cue, and optional one-line status.
2. **Peek:** enough information to preview the drawer's contents and reveal that it can expand.
3. **Expanded:** complete readable content and controls.

**Top Command drawer**

- Presents the command/status area and the tactical overview switch.
- Tactical overview has two clear views: **Orders** and **Fronts**.
- A compact command-status tab or label remains visible in collapsed/peek state.
- The expanded view should group related actions rather than present a dense undifferentiated button grid.

**Bottom Radio Traffic drawer**

- Presents battle events and short communications in a chronological, scannable feed.
- Keep the collapsed state to a handle plus the newest concise status cue.
- The expanded state should not obscure the selected squad or the most active objective more than necessary.
- Keep playback controls compact and centered when playback is active; avoid a wide permanent control bar.

**Interaction and motion**

- Open one primary drawer at a time; opening Command closes Radio Traffic and vice versa.
- Handle-only swipe gestures open/close. Buttons and content retain their normal tap behavior.
- A pen-down immediately collapses both drawers and cancels an unfinished drawer gesture.
- Transitions must be interruptible; a second command during motion reverses or redirects cleanly rather than queuing a stale animation.
- Use the motion targets in the shared section above and provide a reduced-motion variant.

**Acceptance / review checks**

- [ ] Collapsed, peek, and expanded states are visually distinct.
- [ ] The drawer handle is discoverable and has a comfortable touch target.
- [ ] Opening one drawer closes the other without a visual jump.
- [ ] A pen-down wins immediately, including during an opening/closing transition.
- [ ] No transparent panel remains to intercept battlefield input after collapse.
- [ ] Radio Traffic remains scannable and does not become a wall of tiny text.
- [ ] Playback controls are compact and do not compete with order drawing.

**Non-goals:** Defining new command abilities, changing battle events, or altering the content emitted by the runtime.

---

## Ticket EASEL-MENU-03 — Contextual squad inspection menu

**Priority:** P1 · After primary drawers  
**Type:** Contextual selection and squad information layout  
**Problem statement:** Squad information and abilities should be available near the selected unit without introducing another permanent panel or obscuring the player's drawing surface.

**Design task**

- Design a contextual squad surface anchored near the selected squad token, with collision-aware placement so it stays inside the viewport.
- Use a compact summary in the default state: squad identity, current order/status, and only the most relevant available action cues.
- Expand to show inspection details and available abilities, with a clear close/dismiss affordance.
- Keep the selected squad visually identified on the battlefield while the menu is open.
- Avoid placing the menu directly over the squad's immediate route or the objective being contested.
- Dismiss or yield when the player begins a new direct drawing command.
- Keep the surface visually distinct from the global Command drawer so players understand local squad context versus global command context.

**Acceptance / review checks**

- [ ] Context menu is visibly attached to the selected squad without covering its token.
- [ ] Menu placement adapts near screen edges.
- [ ] Selection remains clear while the contextual surface is open.
- [ ] A new pen stroke dismisses/yields to drawing immediately.
- [ ] Global drawer and contextual menu do not stack into competing panels.
- [ ] Labels and action targets remain readable and tappable on phone screens.

**Non-goals:** Rebalancing abilities, changing squad stats, or inventing actions that are not already available in the game.

---

## Ticket EASEL-MENU-04 — Interrupted-touch and input-priority states

**Priority:** P0 · Cross-cutting interaction safety  
**Type:** Interaction-state storyboard and visual validation  
**Problem statement:** Sliding gestures and menu transitions must never interfere with the game's core pen-drawn order input. The active drawing gesture is the highest-priority interaction.

**Design task**

Create a state storyboard covering:

1. Drawer collapsed → finger starts on handle → drawer begins opening.
2. Drawer opening → player begins a battlefield pen stroke.
3. Drawer expanded → player presses battlefield to draw.
4. Drawer peek → player taps a normal drawer control.
5. Drawer gesture is cancelled or interrupted by a second gesture.
6. Contextual squad menu open → player starts a new order stroke.
7. Device rotates while a drawer is collapsed, peeking, or expanded.
8. Fullscreen enters/exits while a drawer is open.

For every interruption case, show which surface owns the input, what closes, and what remains visible.

**Priority rule:** battlefield pen-down > direct command drawing > contextual squad action > drawer swipe/navigation > decorative animation.

**Acceptance / review checks**

- [ ] Pen-down takes priority in every drawer state.
- [ ] Menu gestures are cancelled cleanly when the battlefield claims input.
- [ ] No delayed order begins after a menu gesture ends.
- [ ] No menu overlay remains hit-testable after it visually retracts.
- [ ] Rotation and fullscreen changes preserve a coherent drawer state.
- [ ] Reduced-motion behavior preserves the same input priority.
- [ ] The storyboard covers interrupted gestures, not only ideal tap sequences.

**Non-goals:** Implementing gesture recognition or changing the game's drawing/input engine.

---

## Ticket EASEL-MENU-05 — Compact playback and tactical overview controls

**Priority:** P2 · Supporting navigation  
**Type:** Control hierarchy and small-screen layout  
**Problem statement:** Playback controls and tactical overview modes need to remain discoverable without recreating the permanent top/bottom-bar problem.

**Design task**

- Place playback controls in a compact centered group when playback is active.
- Keep the group visually subordinate to the battlefield and avoid a full-width control rail.
- Place the Orders / Fronts tactical overview switch within the Command drawer, not as a competing permanent panel.
- Give selected states unmistakable visual treatment, with short labels that remain legible at phone size.
- Ensure the playback group does not cover the currently selected squad or critical objective markers.

**Acceptance / review checks**

- [ ] Playback controls are centered, compact, and clearly state their current mode.
- [ ] Orders / Fronts is easy to find within Command.
- [ ] Selected and unselected states are distinguishable without relying on color alone.
- [ ] Controls do not obstruct critical battlefield content.
- [ ] The phone layout does not reduce labels to unreadable icon-only marks.

**Non-goals:** Changing replay timing, battle simulation, or the meaning of Orders / Fronts.

---

## Recommended review order

1. EASEL-MENU-01 — establish the landscape-first battlefield composition.
2. EASEL-MENU-04 — validate pen-drawing priority before polishing gestures.
3. EASEL-MENU-02 — design the two primary drawers.
4. EASEL-MENU-03 — add the contextual squad surface.
5. EASEL-MENU-05 — finish compact playback and overview controls.

The first two tickets are gates for the remaining visual work. Do not polish drawer animation until battlefield fit and pen priority are clear.

## Source note: supplied art and pen-sim review

The accompanying user-provided review also identifies art-only cleanup opportunities (desk prop rectangles, white patches and clipped battlefield bases, heavy black river, low-contrast plain fighters, fighter-sheet artifacts, and inconsistent colored-tier rendering). Those are intentionally not mixed into this menu ticket pack: they should be separate visual-art tickets so menu review remains focused.

The supplied pen-sim code review describes possible measurement, terrain, latency, trail, shared-bounds, and module-export changes. Those are code/simulation topics, not Easel visual design tasks, and are not specified here.

## Ownership and evidence boundary

- Easel owns this design-ticket pack and may revise these files inside `Ink-Drafts/easel/`.
- Ship Claude owns runtime implementation and runtime testing.
- These tickets are design artifacts only. They do not authorize runtime edits or claim that any change is implemented.
- Reported dimensions and clipping observations are user/context-provided, not independently re-measured in this review.
- No runtime code, tests, menu screens, or source files were inspected or modified for this commit.
- Next validation: review the visual hierarchy against current menu screenshots at 320×568, 390×844, 844×390, and 1024×768, then refine the layout before implementation is considered.


---

## Source-grounded refinement — 2026-12-30

A direct review of the current Ink Skirmish main branch found that the live HUD is not the two-primary-drawer arrangement sketched in the original concept. The current source has a read-only top status area, a persistent Attack / Ready / Defend / Units action row, one bottom field tray, and a separate left-edge playback drawer. Radio, My dots and conditional Ability live inside the field tray.

The next source-aligned visual pass is the [Sliding Field Tray board](SLIDING-FIELD-TRAY-BOARD.html), supported by the [source review and design brief](SLIDING-FIELD-TRAY-SOURCE-REVIEW.md).

**Design correction:** Treat the earlier top Command + bottom Radio dual-drawer composition as an unverified concept, not as a description of current runtime or an implementation requirement. Do not add a second command drawer without a separate product decision. Preserve the existing three-state field tray and pen-priority behavior.

Verified source snapshots:
- hud.js: 80f40a340cec12e6fc3345889589586ad589900b
- hud-drawer.js: 4434d53b3916c1a87a6058cf321d12f2817e2f8e
- hud-duck.js: 50d5764a49f7bfadb90dd021d35b085f82864e8c
- menus.js: 5c0133dc7d4fb0fe8f82952b1268f0c232e46e1e
- hud-render.js: cd02a2b15f22ae7c0839d448ff314c1d2f337726
- drawers-playback.js: 49c6a35384d313f85b0a797af0a96cd0c4bb5f08
- tray-now.js: 0f8128a934507def3103fd93ca28d230106e2661

This remains a design-only refinement. Ship Claude owns any runtime implementation and all runtime testing. No source, gameplay, server, asset-loader or production files were changed.
