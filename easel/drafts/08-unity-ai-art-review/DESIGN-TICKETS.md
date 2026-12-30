# Ink Skirmish — Unity AI art review tickets

**Owner:** Easel — visual design, art-direction review, and design-ticket drafting only  
**Runtime implementation owner:** Ship Claude  
**Status:** Proposed visual cleanup tickets; not approved production-art requirements  
**Source:** User-pasted Unity AI review (art observations only). The reviewer stated that it inspected attached art assets, not the live UI screens or the wider JavaScript codebase.  
**Scope:** Art and visual presentation. All work and revisions remain inside `Ink-Drafts/easel/`.

## Review summary

The supplied review describes a distinctive visual identity built around pen-nib fighters, hand-inked maps, red/blue watercolor team language, and illustrated spot icons. It identifies cleanup and small-size readability as the main weaknesses.

The strongest existing assets, according to the review, are the Ridge, Bridge, Village, and HQ spot icons. The red/blue ink language is also considered effective. The tickets below preserve those strengths while addressing the reported defects.

---

## EASEL-ART-01 — Desk prop edge cleanup

**Priority:** P1 · Asset polish  
**Type:** Background-art cleanup

### Reported issue
The book corners, inkwell, pen, and compass appear to sit inside visible rectangular patches of different wood, making the props look pasted onto the desk.

### Design task
- Prepare a clean plank background without the prop patches.
- Re-export the props as separate transparent assets where practical, or blend the patch edges into the existing wood grain.
- Preserve the existing desk composition, prop placement, lighting direction, and overall warm tabletop identity.
- Check the edges at 100% zoom and at typical game display scale.

### Acceptance checks
- [ ] No obvious rectangular patch boundary remains around a prop.
- [ ] Wood grain reads as continuous beneath and around the props.
- [ ] Prop edges remain clean against the plank texture.
- [ ] The fix does not introduce halos, hard cutout seams, or inconsistent lighting.

**Trade-off:** Separate transparent props provide the most flexibility but may require asset-layer changes; blending patches is a smaller-scope alternative.

**Non-goals:** Redesigning the desk, changing the battlefield composition, or changing UI placement.

---

## EASEL-ART-02 — Battlefield map base and river cleanup

**Priority:** P0 · Map readability  
**Type:** Map-art correction

### Reported issue
The review identifies two white patches (one over part of the Ridge base and one on the right riverbank), flat-cropped bottoms on the HQ, Ridge, and Village oval bases, and a solid-black river that draws attention away from the objective spots.

### Design task
- Remove the two reported white patches.
- Restore complete oval bases for HQ, Ridge, and Village so each looks placed on the map rather than cut off.
- Rework the river as a lighter grey-blue ink wash or lighter fill with darker outlines.
- Keep the Bridge readable as the river crossing and tactical focal point.
- Preserve the existing map geography, spot positions, and hand-inked visual language.

### Acceptance checks
- [ ] No white patch remains on the Ridge base or right riverbank.
- [ ] All five spot bases read as complete, intentional ovals.
- [ ] River is visually quieter than the key spot markers.
- [ ] Bridge remains immediately identifiable at phone size.
- [ ] A greyscale review still gives the spots stronger visual priority than the river.
- [ ] No map positions or gameplay geometry are changed as part of the art pass.

**Trade-off:** A lighter river improves objective hierarchy, but too little contrast could weaken riverbank and crossing legibility. Review both color and greyscale versions.

**Non-goals:** Changing objective locations, river route, map dimensions, terrain effects, or combat rules.

---

## EASEL-ART-03 — Plain fighter silhouette differentiation

**Priority:** P0 · Small-screen unit readability  
**Type:** Unit-art visual language

### Reported issue
The plain fighters in the top four rows of the supplied sheet are differentiated mainly by small chest emblems that may disappear at phone size.

### Design task
Give each plain fighter a second, silhouette-level identity cue while retaining the shared base style. Explore restrained options such as:
- a faint, controlled body tint;
- a larger head or helmet shape distinction;
- a recognizable spear profile;
- a distinct pose or stance.

The cue should be visible without requiring the player to zoom in or inspect the chest.

### Acceptance checks
- [ ] Any two plain fighters can be distinguished in a 48 px-tall comparison.
- [ ] The added cues remain readable in grayscale.
- [ ] The fighters still look like one coherent base-tier family.
- [ ] The changes do not rely solely on tiny chest emblems.
- [ ] Team red/blue language remains clear and does not become confused with fighter identity.

**Trade-off:** Stronger silhouettes improve recognition but can make the base tier feel too visually varied. Favor one consistent cue system rather than unrelated decoration.

**Non-goals:** Changing unit stats, class behavior, rarity, progression, or combat balance.

---

## EASEL-ART-04 — Fighter-sheet artifact cleanup and colored-tier consistency

**Priority:** P1 · Asset-sheet quality  
**Type:** Sprite-sheet cleanup and rendering standard

### Reported issues
The review notes yellow speed streaks beside row 1, column 4, thin brown tick marks and cell-border remnants beneath several row-5 figures, and inconsistent rendering across the colored fighter tier (rows 5–8): some figures are glossy, some are flat watercolor, and aura/background washes vary in scale.

### Design task
- Remove the reported yellow streaks, brown tick marks, and visible cell-border artifacts.
- Define one rendering rule for the colored tier and apply it consistently.
- Use a restrained watercolor body treatment, a consistent highlight approach, and a controlled aura/background scale.
- The supplied review suggests an aura no wider than approximately 1.3× the figure as a starting point; treat this as a visual exploration target, not a fixed production measurement.
- Keep each fighter centered and fully contained in its own cell with clean spacing.

### Acceptance checks
- [ ] No stray streaks, tick marks, or cell-border artifacts remain.
- [ ] All colored-tier figures use a consistent rendering language.
- [ ] Aura/background scale feels coherent across the full tier.
- [ ] No figure is clipped or visually crowded by an adjacent cell.
- [ ] The sheet remains easy to scan as a collection at thumbnail size.

**Trade-off:** A consistent treatment strengthens the tier as a set, but excessive uniformity could erase the distinctive identity of individual fighters. Preserve each figure's unique silhouette and motif.

**Non-goals:** Replacing the full fighter roster, changing rarity/progression rules, or altering unit capabilities.

---

## EASEL-ART-05 — Desk and battlefield style-cohesion exploration

**Priority:** P2 · Optional art-direction study  
**Type:** Alternative visual treatment

### Reported issue
The review describes a style mix between a painted/realistic desk, sketchy paper battlefield art, and cute chibi fighters. The “map on a desk” framing can justify the mix, but a softer, more illustrated desk might connect the pieces more naturally.

### Design task
Prepare two alternative desk treatments for side-by-side review:
1. **Soft illustrated wood:** retain plank structure and warm desk materials, but simplify texture and soften realism.
2. **Paper-and-ink tabletop:** retain the desk framing while using more visible drawn contours and watercolor texture to echo the battlefield and fighters.

Keep the current desk as the baseline. Do not replace it without a separate approval decision.

### Acceptance checks
- [ ] Two clearly distinct alternatives are shown beside the current desk.
- [ ] Both alternatives preserve the “map on a desk” framing.
- [ ] Both feel compatible with the map and fighter rendering.
- [ ] Neither alternative reduces contrast or readability of the battlefield.
- [ ] The review explicitly records which style-cohesion benefits and drawbacks each option introduces.

**Non-goals:** Selecting a final art direction without review, changing game UI, or rebuilding the battlefield assets.

---

## Triage notes — Unity AI pen-simulation findings

The pasted review also lists code and simulation observations. They are preserved here so they are not mistaken for Easel art tickets:

| Unity AI item | Classification | Easel disposition |
|---|---|---|
| B1 — clearance metric subtracts radius inconsistently at map edges | Measurement/UI logic | Not an art ticket; runtime owner should verify and correct the calculation. |
| B2 — terrain scenario has no movement effect | Gameplay behavior decision | Not an Easel decision. Requires the game lead to decide whether terrain should affect movement or be labeled visual-only. |
| B3 — input-latency metric is misleading when redirecting a moving dot | Measurement logic | Not an art ticket; runtime owner should verify the measurement semantics. |
| B4 — leader trail can grow without limit and be redrawn in full | Runtime rendering/performance | Not an art ticket; runtime owner should inspect the implementation and decide a safe rendering limit. |
| B5 — repeated bounds and terrain-label coordinates | Code architecture / map configuration | Not an art ticket; runtime owner should assess shared configuration. |
| B6 — module exports for server readiness | Code modularity | Not an art ticket; runtime owner should assess independently. |

These items are based only on the pasted review's descriptions. Easel has not inspected the referenced code, reproduced the findings, or confirmed their severity. This document does not create implementation instructions or authorize runtime changes.

## Recommended visual review order

1. **EASEL-ART-02** — correct battlefield defects that compete with tactical spot readability.
2. **EASEL-ART-03** — improve plain fighter identification at phone scale.
3. **EASEL-ART-04** — clean and standardize the fighter sheet.
4. **EASEL-ART-01** — clean the desk prop patches.
5. **EASEL-ART-05** — explore optional style cohesion after the concrete defects are addressed.

## Ownership and validation

- Easel owns this visual review pack and may revise it only inside `Ink-Drafts/easel/`.
- Ship Claude owns any runtime or code changes and their tests.
- All issues are reported from the user-pasted Unity AI review; Easel has not independently inspected the underlying art files in this task.
- No source art, runtime code, or simulation files were changed.
- Next validation: review the original assets at 100% zoom and at representative phone display sizes, then compare before/after art studies against the acceptance checks above.
