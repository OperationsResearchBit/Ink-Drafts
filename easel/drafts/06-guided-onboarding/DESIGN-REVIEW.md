# Guided onboarding — Learn to Play → Drawing Drills → Campaign

**Status:** Easel visual/learning-design exploration only. Not runtime behavior, a progression rule, or a Claude implementation request.  
**Artifact:** `GUIDED-ONBOARDING-EXPLORATION.html`  
**Purpose:** Present a simple recommended path for new players, based on tester feedback that the drills were not where they expected to find them.

## Player feedback informing the design

A new player reported reaching the main menu in the Facebook embedded browser but being unable to open Campaign. They also said they would have looked under **Learn to Play** for the drills and that a shortcut there would help.

This concept addresses the discoverability observation. It does not diagnose the Campaign launch failure; that remains a separate product investigation outside Easel's design scope.

## Recommended journey

1. **Learn to Play** — understand the board, objectives and basic Attack/Defend order language.
2. **Drawing Drills** — practice expressing orders. The current drill set is eight exercises.
3. **Campaign** — apply the concepts in the eight-chapter Story Campaign.

The sequence is deliberately short and visible. Each stage tells the player why it comes next.

## Preserve player freedom

The recommendation must not become a progression gate:

- Campaign remains directly accessible before drills are completed.
- Other modes remain reachable through an Explore all modes route.
- Returning players can open any stage and are not forced to repeat basics.
- Completion messages recommend the next step without making competitive play conditional on it.

The prototype's completion controls are a local visual simulation only. They do not represent real save state or an implemented progression system.

## Personality School placement

Personality School is shown as **Advanced · Optional**, after the core path. It contains six proposed scenarios:

1. Cautious vs Bold
2. Aggressive vs Patient
3. Independent vs Cooperative
4. Steady vs Reactive
5. Opportunistic vs Disciplined
6. Experienced vs Unseasoned

This preserves the distinction between:
- eight Drawing Drills (existing training set referenced in the design conversation), and
- six Personality School scenarios (proposed teaching contrasts).

The UI explicitly says these scenarios are not confirmation of six currently implemented AI behaviors and are not needed to unlock Campaign.

## Interface hierarchy

### Main area

A vertical three-step path occupies the primary column. Each card contains a numbered marker, stage role, short purpose and a direct action. Completion changes the marker treatment and recommended-next label.

### Recommended next step

A secondary panel repeats the immediate action and provides one prominent Continue button. The panel should reduce choice paralysis, not duplicate the full navigation.

### Advanced learning

Personality School is presented as an optional, visually quieter row beneath the core path. It should not compete with the next required learning action.

### Free exploration

A separate, clearly visible link keeps Campaign and other modes available. This is the visual safeguard against turning the onboarding path into a lock.

## Trade-offs

| Choice | Benefit | Trade-off |
|---|---|---|
| Three-step recommended path | Clear mental model for new players | Returning players may feel it is too basic unless free navigation is obvious |
| Continue action | Reduces choice paralysis | Must not hide the direct links to later modes |
| Drawing Drills after Learn to Play | Matches the tester's stated expectation | Adds one step before practice; keep it skippable |
| Campaign as the application stage | Gives practice a reason and destination | Campaign launch must work reliably, especially in embedded browsers |
| Personality School as optional advanced learning | Keeps the six contrasts from being confused with the eight drawing exercises | Advanced section may be overlooked; this is acceptable if it is not needed for basic play |

## Suggested completion language

After Learn to Play:

> You know the basics. Next, practice drawing your orders in the Drawing Drills.

After Drawing Drills:

> Your orders are taking shape. Put what you learned to the test in the Campaign.

After Campaign:

> You've completed the guided route. Explore multiplayer, or try the optional Personality School scenarios.

Use encouraging language and do not imply that every exercise must be completed to compete.

## Review checklist

- [ ] At 320px portrait, all three stages and the recommended Continue action are easy to scan.
- [ ] At 390px portrait, the stage list does not feel like a tall wall of text.
- [ ] At 844×390 landscape, the recommendation and stage list remain readable without a large dead area.
- [ ] The main Continue action advances from Learn to Play to Drawing Drills to Campaign in the demo.
- [ ] Campaign has a direct Explore Campaign action at every point; it is never shown as locked.
- [ ] Explore all modes makes the no-lock principle clear.
- [ ] Personality School reads as advanced and optional; its six scenarios are not confused with the eight Drawing Drills.
- [ ] Demo completion states are clearly marked as local prototype-only behavior.

## Recommendation

Use **Understand → Practice → Apply** as the onboarding message. Make the recommended next step prominent, but keep Campaign and free exploration visible. Place Personality School after the core sequence as an optional advanced lesson area.

## Scope boundary

This is a visual and instructional concept only. It does not diagnose the Campaign launch issue, change game navigation, write player progress, add completion gates or define runtime behavior. Any live implementation requires a separate request and the relevant game owner's approval.