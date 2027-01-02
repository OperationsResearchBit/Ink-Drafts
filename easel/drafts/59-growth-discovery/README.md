# Ink-Skirmish growth and discovery pack

Seven GROW tickets converted into source-grounded audit and draft artifacts. This pack does not change the live game, GitHub repository settings, root README, public Wiki or external community accounts.

## Workstream index

| Ticket | Artifact | Outcome |
|---|---|---|
| [#59 GROW-01](https://github.com/OperationsResearchBit/Ink-Drafts/issues/59) | [Repository metadata audit](GROW-01-REPOSITORY-METADATA.md) | Verified vague description/no topics; owner-ready description and relevant topics drafted. |
| [#60 GROW-02](https://github.com/OperationsResearchBit/Ink-Drafts/issues/60) | [Social preview brief](GROW-02-SOCIAL-PREVIEW-BRIEF.md) | Existing 1200×630 OG asset and metadata found; replacement not justified until visual inspection. |
| [#61 GROW-03](https://github.com/OperationsResearchBit/Ink-Drafts/issues/61) | [First-match onboarding](GROW-03-FIRST-MATCH-ONBOARDING.md) | Four-panel tutorial copy and measurable usability plan drafted from README rules. |
| [#62 GROW-04](https://github.com/OperationsResearchBit/Ink-Drafts/issues/62) | [Bot variety audit](GROW-04-BOT-VARIETY-AUDIT.md) | Existing three personalities, two moods and seat styles documented; no hidden-information behavior proposed. |
| [#63 GROW-05](https://github.com/OperationsResearchBit/Ink-Drafts/issues/63) | [Shareable demo storyboard](GROW-05-SHAREABLE-DEMO-STORYBOARD.md) | 15-second authentic gameplay storyboard; no footage fabricated. |
| [#64 GROW-06](https://github.com/OperationsResearchBit/Ink-Drafts/issues/64) | [Community launch kit](GROW-06-COMMUNITY-LAUNCH-KIT.md) | Channel guidance and copy seeds prepared; no posts published. |
| [#65 GROW-07](https://github.com/OperationsResearchBit/Ink-Drafts/issues/65) | [README/Wiki/contributor audit](GROW-07-README-WIKI-CONTRIBUTOR-AUDIT.md) | README is already substantive; Wiki gaps and bounded contributor candidates drafted. |

## Recommended sequence

1. Owner updates description/topics (GROW-01).
2. Human smoke-tests both live play links and first match.
3. Inspect existing social preview before deciding whether to replace it (GROW-02).
4. Validate first-match comprehension and bot fairness (GROW-03/04).
5. Capture genuine footage (GROW-05).
6. Publish an itch.io draft and test the embedded build; then choose one community at a time (GROW-06).
7. Owner/Grok review Wiki and contributor drafts (GROW-07).

## Critical findings

- Current repository description is `agpl3 `; topics are empty; license is AGPL-3.0.
- The README already has two direct play links, a four-step tutorial, game rules, rewards, visual guide, 5v5 invite details, deployment docs and Wiki links.
- Both live entry pages already declare OG/Twitter large-image metadata and point to `docs/og-preview.png` (1200×630). The initial claim that no useful preview existed was not source-accurate; the binary image was not visually inspected in this audit.
- `server/bots.js` already implements generalist/aggressor/sentinel styles, sweep/guard moods and seat-level bold/careful weights. It explicitly says bots do not peek at enemy orders.
- The deployed Classic/5v5 URLs could not be fetched in the research environment. Do not claim live link or multiplayer reliability testing.
- The public Wiki content could not be fetched in this pass; existing Grok ownership is unchanged.

## Quality and scope

- Source-grounded findings are separated from proposals.
- No fake metrics, testimonials, gameplay footage or social proof.
- Hacker News Show HN copy must be rewritten in the submitter's own voice and posted only by someone personally involved and available to discuss the project.
- Community rules are time-sensitive; recheck immediately before posting.
- No production runtime, server, deployment, root README, public Wiki, GitHub settings or external account changes.
