# Ink Skirmish — official player wiki content package

**Status:** Source-grounded content draft. Not yet published as the public game wiki.

This package turns the owner-supplied *Ink Skirmish Wiki* draft from Declutter Grok into player-facing pages suitable for the repository's GitHub Wiki. The aim is to create a dependable player reference, not developer documentation or a roadmap dump.

## Intended publishing destination

The Ink Skirmish repository currently has GitHub Wiki enabled. The separate Wiki is the preferred first public home because it can be populated without changing the deployed game files under docs/. The repository Pages site remains a future alternative if the project later wants a fully branded, custom wiki site.

The GitHub Wiki page editor or Wiki Git repository must be used to publish these pages. This draft package is committed to Ink-Drafts only; it does not create or publish a live Wiki page. The source files use normal repository links ending in .md; when transferring them into the native Wiki, convert those internal links to GitHub Wiki page links (for example, Getting-Started rather than Getting-Started.md).

## Contents

| Page | Purpose |
|---|---|
| [Home](Home.md) | Wiki landing page and navigation |
| [Getting Started](Getting-Started.md) | Start a Classic match or 5v5 room |
| [Battle Rules](Battle-Rules.md) | Orders, targeting, sides, clean strokes and capture resolution |
| [Fog and Information](Fog-and-Information.md) | What teammates and opponents can see |
| [Abilities and Progression](Abilities-and-Progression.md) | Commander abilities, dot records, XP and rewards |
| [Terrain, Linking and Affinities](Terrain-Linking-and-Affinities.md) | Conditional map and teamwork mechanics |
| [Multiplayer and Ladder](Multiplayer-and-Ladder.md) | Invite rooms, bots and rated matches |
| [FAQ](FAQ.md) | Common player questions |
| [Editorial Accuracy Notes](EDITORIAL-ACCURACY.md) | Private source checks and corrections; do not publish as a player article |

## Source baseline and editorial method

The draft was checked against Ink-Skirmish main at commit **9172c9792612d0da8e34a6c92eb0e80856ed7bd3**, including the current README and relevant match, rules, fog, ability, terrain, linking, rewards and ladder modules.

The uploaded wiki is the content seed, not the final authority for game mechanics. When a sentence conflicted with current code or the current design guardrails, the player pages use the narrower source-supported explanation and the editorial notes record the correction.

## Publishing guardrail

The current Ink-Skirmish release checklist still limits parallel changes to quality/ documentation and disconnected visual proposals while Ship owns Quick Play stabilization. Real-device and live-deployment evidence remains open in the current Ship report. For that reason:

- No files were added under Ink-Skirmish docs/.
- No runtime code, game README, deployment configuration or Pages content was changed.
- No runtime assignment was created for ChatGPT.
- The GitHub Wiki itself was not published from this draft pass.

When the release owner clears the stabilization restriction, the project can copy the player pages into the GitHub Wiki or explicitly assign a separate Pages implementation. The player text should be reviewed again against the then-current main branch before publication.

## Wiki conventions

- Keep the public pages focused on how to play and what the current rules do.
- Do not present proposed features, old roadmap bullets or design aspirations as live mechanics.
- Use the Editorial Accuracy Notes as an internal checklist, not as a player-facing article.
- Recheck source-sensitive values whenever the game rules, rewards, progression or match flow change.
