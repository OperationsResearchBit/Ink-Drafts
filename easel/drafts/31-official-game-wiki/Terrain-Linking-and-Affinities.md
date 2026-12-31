# Terrain, Linking and Affinities

The map can introduce terrain that changes how a local fight works. A chosen affinity can add a small, conditional effect when your order uses matching ground.

## Hill and Forest terrain

Terrain appears according to the highest player XP in the match:
- Hill can appear once a player has at least 200 XP.
- Forest can appear once a player has at least 500 XP.
- The terrain locations rotate among the three objectives.

Hill and Forest are objective terrain. The painted roads are separate map features; Road is an affinity, not a third rotating terrain tile.

### Hill

A defender guarding a Hill objective has two blocking capacity instead of one. A player with Hill affinity can also receive a small arrival-speed benefit on an Attack at a matching Hill objective.

### Forest

A player with Forest affinity attacking a matching Forest objective has a small chance to receive a strong flag. Forest affinity also improves the team's ability to see or hear attacks through Forest concealment.

## Affinities

A player can choose one affinity:

| Affinity | Current conditional effect |
|---|---|
| Forest | On matching Forest ground, a 5% chance to add a strong flag to an Attack; helps reveal/hear through Forest concealment. |
| Hill | On matching Hill ground, adds a small 2% Attack haste effect. |
| Road | On a route that follows a painted road, increases the link-start reach. The benefit matters when the Attack is linked. |

Affinity does not give a universal bonus to every order. The order must satisfy the matching terrain or road condition.

**Important:** Road affinity currently widens the link reach; it does not grant a general combat-strength bonus for travelling along a road.

## Linking two Attack orders

Two friendly Attack orders can form a linked pair when:
1. They target the same objective.
2. The second arrow starts near the first arrow's path (or a bot's straight route from headquarters).
3. The starting point is away from headquarters.
4. Neither order has already been linked to another pair.

The normal start reach is 30 pixels. Road affinity can widen that reach when the road condition is met.

A linked pair arrives together using the faster partner's pace and can share veteran status. Linking does not change the target objective. Each squad can take part in one link.

## Cabins

Three optional woodland cabins sit near the routes. The first eligible Attack path to reach each cabin claims its XP reward for that match. Cabin rewards are optional and do not replace the objective-capture rules.
