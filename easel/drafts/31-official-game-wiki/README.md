# Ink Skirmish — official player wiki content package

**Status:** Public GitHub Wiki is now live. This Easel folder remains the source-grounded editorial package for maintaining and reviewing its player articles.

This package turns the owner-supplied *Ink Skirmish Wiki* draft from Declutter Grok into player-facing pages suitable for the repository's GitHub Wiki. The aim is to create a dependable player reference, not developer documentation or a roadmap dump.

## Intended publishing destination

The public player wiki is the repository's [GitHub Wiki](https://github.com/OperationsResearchBit/Ink-Skirmish/wiki). The repository Pages site remains a separate option only if the project later wants a fully branded, custom wiki site.

This package is maintained separately in Ink-Drafts; it is not itself the live wiki. When changing public articles, compare the current Wiki page with the relevant source page here, update only what is needed, and convert internal source links ending in .md to native Wiki page links (for example, Getting-Started rather than Getting-Started.md). Keep the public Home page navigation aligned with the pages that actually exist.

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

The original player-page source review was checked against Ink-Skirmish main at commit **9172c9792612d0da8e34a6c92eb0e80856ed7bd3**. A targeted follow-up inspection on **6e2d578427e2dba380598660acc99d26b3144dc8** rechecked the current README and the authoritative order/capture path in `server/lib/orders.js`, `server/lib/resolve.js` and `server/lib/rules.js`. The follow-up confirms the README's concise capture summary: attackers resolve by arrival pace; defenders only block matching objective/side lanes; capacity and attack requirements can be modified; any attacker that gets through takes the objective. It was not a full re-audit of every wiki article or every source module.

The uploaded wiki is the content seed, not the final authority for game mechanics. When a sentence conflicted with current code or the current design guardrails, the player pages use the narrower source-supported explanation and the editorial notes record the correction.

## Publication and release guardrail

The public GitHub Wiki now exists, and the game README links to it from the opening play links and the capture-rules summary. The root README now also replaces its stale roadmap list with a direct player-guide section. The release checklist still limits runtime-folder changes while Ship owns Quick Play stabilization; the root README is explicitly within the permitted documentation scope. For this pass:

- No files under Ink-Skirmish docs/ or server/ were changed.
- No runtime code, deployment configuration or Pages content was changed.
- No Wiki article was edited by Easel in this pass; the existing public articles have not been independently diff-reviewed against this package here.
- The player-page drafts remain editorial source material, not proof of public-page synchronization. The live Wiki's actual page text still needs a page-by-page comparison before declaring the package fully mirrored.
- No runtime assignment was created for ChatGPT.

Before future article edits, compare the live page with the source package, refresh source-sensitive mechanics against current Ink-Skirmish main, and keep internal editorial notes out of the public Wiki.

## Wiki conventions

- Keep the public pages focused on how to play and what the current rules do.
- Do not present proposed features, old roadmap bullets or design aspirations as live mechanics.
- Use the Editorial Accuracy Notes as an internal checklist, not as a player-facing article.
- Recheck source-sensitive values whenever the game rules, rewards, progression or match flow change.
