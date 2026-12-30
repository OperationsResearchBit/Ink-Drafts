# Command School — skill, drawing and personality learning concept

**Status:** Easel visual/learning-design exploration only. Not an implementation plan, runtime balance patch, or approval of new mechanics.  
**Artifact:** `COMMAND-SCHOOL-EXPLORATION.html`  
**Purpose:** Bring the proposed competitive-skill lessons, Drawing Drills and Personality School into one coherent learning interface without confusing player mastery with account progression or unit power.

## Design problem

Three kinds of learning are being discussed, but they answer different questions:

1. **Command skills:** What decisions make a player more effective?
2. **Drawing drills:** Can the player express an intended order clearly?
3. **Personality school:** Can the player recognize different command-style trade-offs?

If these are presented as one undifferentiated list, players may confuse practice completion, accumulated XP and actual competitive advantage. The visual hierarchy should show three separate learning modes under one school identity.

## Recommended structure

### 1. Command skills — improve decisions

Seven proposed skill lessons:

- Positioning
- Chokepoint control
- Flanking
- Focus fire
- Interception
- Coordination
- Adaptation

The purpose is to teach decision quality, not to promise new combat modifiers. Each lesson uses the same Observe → Decide → Review rhythm. Review language focuses on useful positioning, clear objectives, timing, prediction and coordination.

### 2. Drawing drills — improve communication

An eight-part proposed sequence:

1. Attack stroke
2. Guard line
3. Route reading
4. Hold the crossing
5. Draw the flank
6. Pair the orders
7. Intercept the route
8. Revise the plan

This is a teaching sequence concept, not a claim that these titles match any current live drill labels. The interface deliberately makes drawing practice a separate tab from strategic decision lessons.

### 3. Personality School — understand trade-offs

Six scenario contrasts:

1. Cautious vs Bold — The Bridge
2. Aggressive vs Patient — The Opening
3. Independent vs Cooperative — Partnership
4. Steady vs Reactive — Under Pressure
5. Opportunistic vs Disciplined — The Flank
6. Experienced vs Unseasoned — The Test

These are lesson contrasts to help a player reason about command styles. They are **not confirmation that the game currently implements these six pairs as distinct AI behaviors**.

## Competitive fairness principle

The banner at the top uses the phrase **Skill, not grind**. The design separates:

- Practice and feedback: helps the player learn.
- Progress record: can remember which lessons were completed.
- Competitive power: must not be granted merely for lesson completion or accumulated XP.

The visual concept intentionally does not show permanent damage, speed, health or deployment buffs as school rewards. Any future rating or assessment should communicate decision quality transparently and avoid looking like a hidden army-strength upgrade.

## Shared lesson pattern

Each lesson detail uses three stages:

| Stage | Player question | Interface purpose |
|---|---|---|
| Observe | What matters in this situation? | Direct attention to relevant terrain, route or cue. |
| Decide | What would you do, and why? | Ask for a meaningful choice or drawn order. |
| Review | What made the decision useful or risky? | Explain the trade-off without simply declaring a winner. |

The preview card keeps the skill name and its teaching purpose visible. The detail panel explains the observation, decision and review prompts.

## Responsive visual direction

- **320px portrait:** one-column cards; selected lesson detail follows the card list; tabs stay compact.
- **390px portrait:** two-column lesson cards; detail panel below; clear separation between the three modes.
- **Landscape:** retain a two-column arrangement with the detail panel beside the lesson cards.
- **Wide screens:** maintain the same hierarchy without adding unrelated navigation or gamified reward widgets.

## Trade-offs

| Design choice | Benefit | Trade-off |
|---|---|---|
| Three separate tabs | Makes the learning goal explicit | Requires players to switch sections |
| One shared Observe → Decide → Review pattern | Consistency across different lesson types | Must be adapted carefully so lessons do not feel repetitive |
| No XP/buff rewards on lesson cards | Avoids pay-to-grind or grind-to-win interpretation | Completion may feel less immediately rewarding |
| Scenario contrasts for personalities | Teaches nuance rather than “best” personality | Requires clear examples before players can judge the trade-off |
| Compact lesson cards | Fast scanning on a phone | More detailed teaching stays in the selected panel |

## Review checklist

- [ ] At 320px, tabs and lesson cards remain readable without horizontal scrolling.
- [ ] At 390px, the lesson list and detail panel have a clear reading order.
- [ ] In landscape, the detail panel remains visible beside the selected lesson.
- [ ] Changing tabs resets to the first lesson and marks the active tab clearly.
- [ ] Selecting a lesson updates the Observe, Decide and Review prompts.
- [ ] The “Skill, not grind” distinction remains visible without dominating the page.
- [ ] Personality lessons read as comparisons, not as promises about live AI behavior.
- [ ] No permanent stat boosts or implied combat buffs are shown as training rewards.

## Recommendation

Keep the three modes together under **Command School**, but preserve their distinct identities. Command skills teach strategic judgment; Drawing Drills teach order expression; Personality School teaches interpretation of command-style trade-offs. This gives the game one learning destination without pretending all three are the same kind of progression.

## Scope boundary

This is Easel design material only. It does not set game balance, alter combat rules, specify hidden rating formulas, modify current drills, or request runtime implementation. Each proposed lesson needs separate design and game-owner review before it can be treated as a real in-game exercise.