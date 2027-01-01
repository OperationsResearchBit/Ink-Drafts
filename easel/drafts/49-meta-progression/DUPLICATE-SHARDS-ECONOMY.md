# META-09 — Duplicate-card conversion, shards and fair upgrades

**Status:** Design draft v1.0 — deliberately deferred / owner review required  
**Ticket:** [Ink-Drafts #55](https://github.com/OperationsResearchBit/Ink-Drafts/issues/55)  
**Priority:** P2. Depends on META-07 (#53), CHAR-02 (#43), CHAR-04 (#45), SKILL-06 (#34)

## Recommendation

Do not build a duplicate/shard economy until card ownership, starter access, ladder balance and card lifecycle are proven. The simplest safe initial rule is **prevent duplicate grants** and make every unowned card earnable through a guaranteed path. This avoids inventing a currency to solve a problem the first release may not have.

## Options compared

| Model | Player clarity | Risk | Recommendation |
|---|---|---|---|
| Duplicate copies | Low unless copies have a defined purpose | Inventory clutter and power stacking | Reject for initial design |
| Automatic shard conversion | Medium; requires visible rate and use | Hidden value loss and currency inflation | Possible later |
| Player-selected conversion | Higher agency, more UI and decision load | Accidental conversion and hoarding | Consider only with strong need |
| Collection-completion credit | Clear if reward is deterministic | May become a redundant currency | Consider for cosmetic/mastery rewards |
| No duplicates | Highest simplicity | Requires grant eligibility checks | **P0 fallback / preferred start** |

## If shards are later approved

- Every shard source and sink must be listed.
- Conversion rate, rounding, caps, overflow and refund rules must be explicit.
- Preview the exact resource change before confirmation.
- Never auto-convert without clear prior disclosure and a transaction record.
- No paid shard packs, paid conversion boosts or randomized competitive power.
- No mandatory duplicate grinding to remain competitive.
- Starter cards remain viable; upgrades cannot create an uncapped vertical power gap.
- The system must be deterministic and idempotent by reward/match ID.

## Upgrade policy

Prefer horizontal customization (alternate art, loadout slot cosmetics, mastery presentation) or tightly bounded sidegrades. If numeric improvements are proposed, require counterplay review and balance simulations across free progression cohorts before approval. Do not set costs or growth curves in this draft.

## Required economic evidence before implementation

Model casual, regular and high-frequency play patterns; measure time to each guaranteed card, shard inflation, unused inventory, cap overflow and impact on starter-vs-complete collections. Simulate no-purchase cohorts only; monetization is not authorized. Validate whether shards reduce frustration or simply add another currency.

## Open decisions

- Will the initial collection prevent duplicate grants?
- Is there any card copy mechanic in the approved rules?
- What is the purpose of shards if not raw card power?
- Which data source proves reward grant idempotency?
- Is there enough player evidence to justify a conversion screen?

## Acceptance checklist

- [x] Duplicate options compared and simplest initial policy recommended.
- [x] No paid competitive power or forced grind.
- [x] Required economy evidence and fairness conditions stated.
- [x] Values remain unset.
- [ ] Confirm no-duplicate initial policy.
- [ ] Revisit only after META-07 and ladder balance evidence.
