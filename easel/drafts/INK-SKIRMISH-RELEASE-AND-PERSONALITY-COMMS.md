# Ink Skirmish — release announcement and personality roadmap copy

**Prepared:** 2026-12-31  
**Source snapshot:** Ink Skirmish \`main\` at [\`6eda1f1\`](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/6eda1f1c34bfb1064af0a1d6016725a65e2cd107).  
**Status:** Facebook teaser / upcoming-release copy. Do not present this as a completed 1.0 launch until the release checks below are satisfied.

## What is actually in the current build

- **Classic Campaign:** four original missions; its \`inkCamp\` save is preserved.
- **Story Campaign:** eight chapters (I–VIII), selected through \`camp-sets.js\` and saved separately under \`inkCamp8\`. The menu exposes a switch between the two campaigns.
- **Campaign presentation:** chapter cards use separate paintings, and the Story Campaign has a folio view. The chapter records currently have empty \`art: []\` map-art arrays; the production asset inventory identifies this as an unfinished terrain-background gap. Do not claim all eight illustrated battle maps are complete.
- **Core battle loop:** players draw attack and defense orders, then follow the battle through results/radio updates. Quick Play and 5v5 are present in the game.
- **Army development:** the current game stores player-level Attacker and Guard strategy dots. They gain progression and record traits, labels, bonds and synergies. This is not a system of individually persistent personalities for every soldier.

## Personality School — what is and is not promised

The six-drill Personality School is a design proposal, not a live mode or a released campaign. Its first lesson is the requested cautious-versus-bold comparison at the Bridge; the other concepts cover timing, cooperation, pressure, initiative and experience.

The related GitHub issue #5 remains open/backlog. The source review says the current strategy model has two player-level strategy records (Attacker and Guard), not six individual soldier personalities. The isolated contact-geometry helper is not wired into combat. Ship Claude must first establish which behavioral differences are real and observable before implementing tutorial cues. Do not advertise autonomous soldier personalities, a new combat system or a dated Personality School launch.

## Facebook copy — recommended teaser

> 🎨⚔️ **INK SKIRMISH IS GROWING — EIGHT CHAPTERS, TWO CAMPAIGNS, ONE BATTLEFIELD.**
>
> The next chapter of Ink Skirmish is taking shape.
>
> The original **Classic Campaign** is staying right where it belongs. Alongside it, we're building out an **eight-chapter Story Campaign** with its own progress and unlock path — a separate journey through the Ink Wars.
>
> And the battlefield is only part of the story:
>
> ✍️ Draw your attack and defense orders.  
> ⚔️ Lead a 5v5 battle with friends, teammates and bot-filled ranks.  
> 📻 Follow the action as the battle resolves through field reports.  
> 🛡️ Develop your Attacker and Guard strategies as matches build XP, traits, bonds and synergies.
>
> We're working through the visual and mobile checks that make this feel right on a real phone, not just in a desktop preview.
>
> **What comes after the campaign? Personality School:** a planned set of short lessons showing how different command styles and strategy development affect play. We're grounding those lessons in real game behavior before we promise them as a feature.
>
> Follow the project and keep an eye out for the next public build:  
> **[PLAY / PROJECT LINK]**
>
> Which would you choose first: the Classic missions or the eight-chapter Story Campaign?

## Publish gate

Before turning this teaser into a “released today” announcement:

1. Confirm the exact tested commit SHA and that the same SHA is deployed to the public game.
2. Complete the release checklist's server suite and client-module guard on that SHA.
3. Complete a full Quick Play and two-client 5v5 match through results.
4. Verify the live build on a physical phone in portrait and landscape, including the Facebook in-app browser path and touch interaction.
5. Review Story Campaign map backgrounds and small-screen/landscape readability. The current source audit identifies empty chapter map-art arrays; this must not be hidden by chapter-card paintings or the folio art.
6. Replace \`[PLAY / PROJECT LINK]\` with the confirmed public URL only after deployment is checked.

## Source checks

- [Campaign menu](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/6eda1f1c34bfb1064af0a1d6016725a65e2cd107/docs/game/camp-menu.js)
- [Campaign set switch and separate saves](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/6eda1f1c34bfb1064af0a1d6016725a65e2cd107/docs/game/camp-sets.js)
- [Story chapters I–IV](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/6eda1f1c34bfb1064af0a1d6016725a65e2cd107/docs/game/camp-c.js)
- [Story chapters V–VIII](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/6eda1f1c34bfb1064af0a1d6016725a65e2cd107/docs/game/camp-d.js)
- [Campaign module loader](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/6eda1f1c34bfb1064af0a1d6016725a65e2cd107/docs/game/extra-files.js)
- [Production campaign-art inventory](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/6eda1f1c34bfb1064af0a1d6016725a65e2cd107/quality/easel/CAMPAIGN-PRODUCTION-ASSET-INVENTORY.md)
- [Personality School six-drill proposal](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/6eda1f1c34bfb1064af0a1d6016725a65e2cd107/quality/drafts/game/PERSONALITY-SCHOOL-SIX-DRILLS.md)
- [Cautious-vs-bold issue #5](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/5)
- [Personality engagement review](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/6eda1f1c34bfb1064af0a1d6016725a65e2cd107/quality/drafts/game/PERSONALITY-ENGAGEMENT-REVIEW.md)
- [Release checklist](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/6eda1f1c34bfb1064af0a1d6016725a65e2cd107/quality/RELEASE.md)

## Ownership

This is an Easel-owned communications draft. It changes no runtime code, campaign data, artwork, deployment, public Facebook content, root README or public Wiki. Ship Claude retains runtime integration and testing; the project owner approves release timing and public claims.
