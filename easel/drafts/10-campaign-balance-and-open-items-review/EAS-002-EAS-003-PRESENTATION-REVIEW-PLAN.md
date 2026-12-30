# EAS-002 / EAS-003 — remaining campaign presentation review plan

**Owner:** Easel — visual design review and specifications  
**Runtime implementation owner:** Ship Claude  
**Status:** Review plan and concept brief; no visual direction or implementation approved  
**Source:** User-pasted Unity AI review and the existing Easel campaign follow-up register  
**Scope:** Unreviewed Chapter 1–7 result screens (EAS-002) and undecided chapter map backgrounds (EAS-003)  
**File boundary:** Design-only. No runtime files, assets, map data, or tests are changed.

## EAS-002 — Chapter 1–7 result-screen review

### Known status

The supplied Unity AI review reports that campaign presentation was accepted at 320px and in landscape, but Chapter 1–7 result screens were not reviewed. This plan does not assume those screens share identical layouts or identical available result states.

### Review objective

Make the end of a chapter immediately understandable: the player should be able to recognize which chapter just concluded, understand the displayed result, read any earned progress or star information, and identify the next available action.

The result screen should feel like part of the campaign's visual language, not an unrelated system dialog.

### Review checklist

For each of Chapters 1–7, inspect every result state that the game actually presents. Record the state and viewport alongside each observation.

| Area | Review question |
|---|---|
| Chapter identity | Is the chapter name or identity clear without competing with the result? |
| Outcome hierarchy | Can the player recognize the result before reading secondary details? |
| Stars and progress | Are earned stars, progress indicators, and any counts legible and unambiguous? |
| Next action | Is the primary available action visually obvious, with secondary actions clearly subordinate? |
| State distinction | If the game presents different result states, are they distinguishable without relying only on color? |
| Continuity | Does the screen retain enough campaign styling to feel connected to the chapter just played? |
| Layout resilience | Do text, icons, and controls remain separated and unclipped at narrow and landscape sizes? |

### Suggested evaluation matrix

Use only states that exist in the current game; do not invent a new outcome state as part of this review.

| Review dimension | Required coverage |
|---|---|
| Chapter coverage | Chapters 1 through 7 |
| Result coverage | Every result state currently available for each chapter |
| Narrow layout | 320px-wide presentation |
| Landscape layout | Existing supported landscape presentation |
| Evidence | Screenshot per distinct layout/state combination, with chapter and viewport noted |

### Design guidance

- Keep the outcome as the first-read element.
- Preserve a stable hierarchy across chapters even when chapter-specific art or wording differs.
- Keep stars and progress visually grouped; do not let decorative art interrupt their reading order.
- Make the primary available action easy to locate, but do not invent or rename actions during the review.
- Treat missing, truncated, crowded, or ambiguous content as a presentation finding; send logic or state-data defects to the runtime owner separately.

### Acceptance checklist

- [ ] Chapters 1–7 have each been reviewed.
- [ ] All result states that actually exist have been covered.
- [ ] The outcome is immediately recognizable.
- [ ] Star and progress information is legible and correctly associated with the result.
- [ ] Available next actions have clear visual hierarchy.
- [ ] No text or controls are clipped, overlapping, or obscured at the required viewports.
- [ ] Findings distinguish visual problems from runtime/data problems.
- [ ] Screenshots and viewport labels are retained with the review record.

### Evidence boundary

No Chapter 1–7 result screenshots were included in the supplied review. This is an evaluation plan, not a claim that those screens have been inspected or accepted.

---

## EAS-003 — chapter map background concept exploration

### Known status

The supplied review reports that card art is accepted and chapter map backgrounds remain undecided. No map screenshot or source artwork was included with the review, so the options below are design directions to compare—not final artwork or approved assets.

### Design objective

Give chapter maps a coherent campaign identity while keeping objectives, labels, paths, terrain distinctions, and interactive spots readable at mobile sizes. Backgrounds should support map reading rather than compete with it.

### Three directions to compare

| Direction | Visual treatment | Strength | Trade-off |
|---|---|---|---|
| A. Restrained field map | Low-contrast paper, subtle ink wash, sparse cartographic marks | Strong readability and a natural tabletop-map feeling | May feel less distinctive between chapters |
| B. Regional illustration | A lightly rendered local landscape or landmark silhouette behind the playable map | Strong chapter identity and memorable sense of place | More risk of competing with paths, objective marks, and labels |
| C. Chapter atmosphere wash | A restrained color/texture treatment that changes by chapter while keeping map geometry visually consistent | Communicates chapter mood and progression with a reusable system | Color alone may not communicate place; contrast must be controlled carefully |

### Recommendation for exploration

Compare all three directions using the same representative map composition before selecting one. Prefer the restrained field-map treatment as the readability baseline; allow regional illustration or atmosphere to appear only where it does not interfere with tactical information.

This is a starting recommendation for the concept review, not an owner-approved final direction.

### Comparison criteria

- **Tactical readability:** objective spots, names, counts, and paths remain the first-read information.
- **Layer separation:** terrain, background decoration, paths, and interactive markers remain visually distinct.
- **Card-art cohesion:** background treatment feels related to the accepted card art without copying or overpowering it.
- **Chapter identity:** the map feels recognizably specific to its chapter without requiring dense detail.
- **Small-screen performance:** texture and detail remain legible rather than turning into visual noise at 320px and 568×320.
- **Consistency:** a shared visual grammar can cover the campaign without making every chapter look identical.

### Concept-review method

1. Prepare one matched composition for each direction, using the same map content and viewport.
2. Compare the options first at 568×320, then at 320px-wide and the supported landscape presentation.
3. Review the background with all normal map labels, paths, and objective markers visible—not as an isolated piece of art.
4. Record the preferred direction, any chapter-specific exceptions, and the readability trade-off.
5. Treat the selection as a concept decision only; production asset creation and runtime integration remain separate work.

### Acceptance checklist

- [ ] Three directions are compared on the same representative map composition.
- [ ] Tactical labels, spots, counts, and paths remain legible at required narrow sizes.
- [ ] Background detail does not compete with interactive map information.
- [ ] The preferred direction is coherent with accepted card art.
- [ ] Any chapter-specific variation is documented.
- [ ] The owner selects or rejects a direction before it is described as approved art.

### Evidence boundary

No current chapter map screenshots or background assets were included in the supplied review. The directions are verbal concept briefs, not finished visual mockups and not evidence of an approved art direction.

---

## Coordination and non-goals

- Easel owns the review framework, visual comparison criteria, and design recommendations in this document.
- Ship Claude owns runtime implementation, campaign result-state behavior, map rendering, and runtime tests.
- This document does not create new EAS ticket IDs or expand the existing ticket count.
- It does not change campaign balance, chapter data, result-state logic, map coordinates, or production art.
- Any runtime defect discovered during review should be described separately for Ship Claude; Easel does not patch or test runtime code.
