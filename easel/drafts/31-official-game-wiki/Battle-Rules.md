# Battle Rules

Ink Skirmish uses simultaneous orders. Each player submits one Attack order and one Defense order for the match. Orders are drawn on the battlefield rather than selected from a list of destinations.

## The three objectives

| Objective | Position |
|---|---|
| Ridge | Left |
| Bridge | Centre |
| Village | Right |

The team that takes more objectives wins. If both teams take the same number, the result is a **Stalemate**.

## Attack and Defense target different parts of a stroke

**Attack arrow**
- The arrow tip selects the objective.
- The server traces the route from your headquarters toward the objective.
- The first part of the path that comes within range of the objective determines the approach side.
- The length of the route affects arrival order: shorter routes generally arrive before longer routes.

**Defense line**
- The middle point in the submitted point sequence selects the objective.
- The same middle point determines the side the line guards.
- A defender only contributes blocking capacity against attackers targeting the same objective from the same side.

The Defense middle point means the middle **sample in the drawn stroke**, not necessarily the point halfway along the line's total geometric length.

## The three approach sides

Each objective has three local sides:

- **Left:** the sampled approach point is more than 35 pixels to the left of the objective centre.
- **Centre:** the point is within 35 pixels either side of the centre.
- **Right:** the point is more than 35 pixels to the right.

For an Attack route, the server samples along the path from headquarters and uses the first point that comes within 90 pixels of the objective. For Defense, it uses the middle point of the submitted line.

## Attack arrival and defender capacity

Attackers are processed in arrival order. A shorter path normally arrives sooner; a linked pair uses the faster partner's pace for the pair.

Defenders protect only their own objective and side. Each defender starts with one unit of blocking capacity. Some conditions give a defender two capacity instead, including a clean Defense line, a boost/extra flag, or defending an objective on Hill terrain.

Each attacker has a blocking requirement:
- A normal attacker requires one capacity to stop.
- Rally raises the base requirement to two.
- A boost, strong flag or clean Attack adds another requirement.

The server checks the remaining local defender capacity when each attacker arrives. If enough capacity remains, the attacker is stopped and the defenders spend the required capacity. If not enough remains, the attacker breaks through. Used defender capacity does not reset between attackers at that objective and side.

This is why a simple “more attackers than defenders” description is incomplete: arrival order, side, remaining capacity and in-match modifiers all matter.

## Clean strokes

A clean stroke must be long enough, smooth enough and accurately placed.

- The sampled path length must reach at least 60 pixels.
- For Attack, the tip must be within 30 pixels of the objective centre.
- For Defense, the middle point must be within 60 pixels of the objective centre.
- The server also checks the smoothness of the sampled line.

A clean Attack raises the amount of blocking capacity needed to stop it. A clean Defense gives that defender two blocking capacity. “Clean counts double” is therefore shorthand, not a universal doubling of every part of combat.

## Attack drawing styles

The game can assign an Attack style from the drawn gesture:

| Style | Player-facing effect |
|---|---|
| Charge | A louder, more prominent enemy ink hint. A successful Charge can also advance Attack rank faster. It is not a generic direct-strength bonus. |
| Sneak | A quieter enemy hint; Sneak attacks are not heard through the normal march-hearing cue. |
| Loop | Reverses the calculated approach side. |

The style is determined by the submitted Attack gesture. It does not replace the objective or side rules above.

## Commander abilities in the fight

Abilities are carried by the Defense order:
- **Keep Guard** adds a glowing line. The first enemy attacker to cross that line is zapped and wounded; the line still participates in normal Defense blocking.
- **Rally** raises the base blocking requirement for your team's attackers at that objective from one to two.
- **Ink Splash** can remove one available opposing blocker for the first blocked attacker it answers.

See [Abilities and Progression](Abilities-and-Progression.md) for unlock levels and request rules.

## Match result

After orders lock, the server calculates the outcome across all three objectives. Field Radio then narrates Ridge, Bridge and Village one at a time; that sequence is presentation, not three separately timed combat resolutions. Taking more objectives gives a Victory; equal totals give a Stalemate; taking fewer gives a Defeat.
