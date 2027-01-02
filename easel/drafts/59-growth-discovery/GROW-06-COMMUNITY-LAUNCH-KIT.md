# GROW-06 — Community launch kit (drafts, not posts)

**Audit date:** 2027-01-02  
**Status:** Copy drafts prepared; nothing published. All community rules must be rechecked immediately before posting.

## Verified product facts to use

- Ink-Skirmish is a browser-playable 5v5 strategy game.
- Core interaction: draw an attack arrow and a defense line on a hand-inked battle map.
- Classic: https://operationsresearchbit.github.io/Ink-Skirmish/
- 5v5: https://operationsresearchbit.github.io/Ink-Skirmish/5v5/
- README says bots fill empty seats and friends can join a 5v5 room by invite link.
- README says no download and no account are needed. Treat that as a claim to re-test in a fresh browser before repeating.

## Channel guidance

### Hacker News — Show HN

Official Show HN guidance says the project should be something the submitter personally made, non-trivial, playable, easy to try without signup/email barriers, and that the submitter should be available to discuss it. It explicitly discourages asking friends to upvote/comment. The submitter should rewrite any draft in their own voice; do not paste AI-generated text as a finished HN post.

Official rules: https://news.ycombinator.com/showhn.html

**Human-authored title seed (rewrite before use):** `Show HN: Ink Skirmish – a browser strategy game where you draw the orders`

**Talking points for the owner, not publish-ready generated copy:**
- What inspired drawing orders instead of clicking a list of commands?
- What is the hardest design problem: making the strokes readable, simultaneous hidden orders, or multiplayer coordination?
- Link directly to the game, not a landing page.
- Be present to answer technical and design questions.

### r/WebGames

Archived rules currently say posts must link directly to a browser game, the game must not require signup, title must begin with the game's name, and reposts are disallowed for three months unless there is a substantial update. Check the live rules and search for prior Ink-Skirmish posts before posting.

Rule reference: https://www.reddit.com/r/WebGames/about/rules/

**Title seed:** `Ink Skirmish — draw attack and defense orders in a browser 5v5 strategy game`

**Post body seed:** `Play: https://operationsresearchbit.github.io/Ink-Skirmish/ — Ink Skirmish is a browser strategy game where you draw an attack arrow and a defense line, then watch the round resolve. No download. I'd especially value feedback on whether the two-line order mechanic is clear in a first match.`

Only use the no-signup line after fresh-session verification.

### r/IndieGaming / r/indiegames

Do not assume all similarly named communities have the same rules. Current search results indicate r/IndieGaming expects original content and account history; other community mirrors show specific rules about game footage, promotional framing and AI-generated content. Those mirrors may be stale or refer to different subreddits. Open the target subreddit’s live rules/wiki and follow them exactly. Do not use this generated draft in any community that prohibits AI-generated promotional text; write a fresh human-authored post instead.

Potential asset: a genuine 10–20 second gameplay clip, not a mockup.

### itch.io

Official docs support browser-playable HTML5 projects packaged as a ZIP containing `index.html` and all required assets. The docs also describe embed-in-page and click-to-launch fullscreen modes. Quality guidelines recommend accurate metadata, relevant tags, cover art and screenshots; avoid misleading tags or duplicate pages.

- HTML5 upload: https://itch.io/docs/creators/html5
- Creator quality guidelines: https://itch.io/docs/creators/quality-guidelines

**Draft page description:**  
`Ink Skirmish is a browser 5v5 strategy game built around drawn orders. Sketch an attack arrow, place a defense line, then watch the round resolve across a hand-inked map. Play Classic or invite friends to a 5v5 room.`

Before upload, test the exact packaged ZIP in itch's embed, including server connection, relative paths, touch input, recovery flow and fullscreen. README packaging instructions say zip the contents of `docs/` so `index.html` is at ZIP root; leave out `*.local.html` test copies. Confirm server configuration and persistent wallet storage before publishing.

## Launch sequencing

1. Confirm current build is stable and first-match flow is understandable.
2. Capture authentic gameplay footage.
3. Prepare itch.io draft/restricted page and test embedded build.
4. Publish to itch.io only after owner approval and a final QA pass.
5. Post to one suitable community at a time, following current rules; avoid identical cross-posts.
6. Monitor substantive feedback and fix onboarding/friction before asking another community.

## Metrics worth tracking

- Click-through to a real game session (if privacy-safe analytics exist).
- First valid order submitted.
- First match completed.
- Return session within 7 days.
- Useful bug reports / contributor interest.

Do not optimize for empty stars, vote requests or fabricated social proof.

**Publication status:** None. This file is an owner handoff and must be rewritten by the human submitter where community rules require original personal text.
