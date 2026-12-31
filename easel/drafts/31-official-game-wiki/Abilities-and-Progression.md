# Abilities and Progression

Ink Skirmish combines commander abilities with persistent player progress. The server checks unlocks and applies the match effects.

## Commander level

Commander level is calculated from account XP:

**Level = 1 + floor(total XP ÷ 100)**

The current ability unlocks are:

| Commander level | Ability | What it does |
|---:|---|---|
| 1 | Keep Guard | The Defense order carries a glowing line. The first enemy attacker to cross it is zapped and wounded. The line still blocks normally. |
| 3 | Rally | Your team's attackers at that objective require two base blocking capacity to stop instead of one. |
| 5 | Ink Splash | The first blocked attacker it answers can have one available opposing blocker removed. |

Abilities ride on the Defense order. Draw a Defense line to carry the chosen ability into the match.

## Ability requests

Some dots can request an ability when they detect an attack at their objective. A request is not a free extra action and is not guaranteed.

The current request rules require:
- The relevant dot has at least 300 XP.
- Ability asking is enabled for that dot.
- The player has submitted a Defense line.
- The detected situation and commander level support an available ability.

Only one request can be made per dot per battle. A request may replace the player's selected ability for that match, except that a selected and unlocked Ink Splash is preserved. The server decides whether the request is eligible and what is granted.

## Dot rank and veteran status

Attack and Defense dot records track their own battle outcomes. Successful actions can raise rank; being stopped can lower rank and wound the dot. Being zapped wounds the attacker and removes its veteran edge, even if it still breaks through. Rank is capped.

A dot at rank 2 or higher and not wounded is marked as a veteran. Veteran status is a record and presentation cue; it does **not** add base capture strength. Do not confuse veteran markings with the in-match effects of Clean strokes, Rally, boosts or strong flags.

## Match rewards

Players who submit at least one order receive the normal match payout:

| Match result | Coins | XP |
|---|---:|---:|
| Victory | 50 | 40 |
| Draw | 25 | 20 |
| Defeat | 10 | 10 |

The first win of a UTC day adds a **25-coin bonus**. Optional cabin finds can add XP. If you submit no orders, the match does not pay the normal match rewards.

## Awards

The current achievement list includes:

| Award | Requirement | Coins |
|---|---|---:|
| First Splat | Finish your first match | 20 |
| Top Brush | Win a match | 30 |
| Fresh Paint | Buy a banner item | 15 |
| Studio Regular | Play 10 matches | 40 |
| Gallery Wall | Win 5 matches | 60 |
| Old Master | Reach 150 XP | 50 |

Awards are tracked in the player wallet and shown in the Options awards panel.

## Recovery code

You do not need an account to start playing. Use the recovery code in **Options → Account** to restore your saved player progress in another browser. Treat the code like a password: anyone who has it may be able to access your player wallet.
