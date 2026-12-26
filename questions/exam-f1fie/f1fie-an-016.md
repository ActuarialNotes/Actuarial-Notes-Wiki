---
id: "f1fie-an-016"
exam: "Exam F1FIE"
topic: "Global Financial Crisis"
learning_objective: "Introduction to credit and liquidity risk"
difficulty: hard
type: multi-part
bloom: create
wiki_link:
  - Concepts/Global+Financial+Crisis
  - Concepts/Rating+Agency
  - Concepts/Counterparty+Risk
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:4cfed0c6d54974053a2a1020e69e702a0260d4a5004dab5a60f68eed3172ff97
  sources:
    - "Financial Crisis Inquiry Commission, The Financial Crisis Inquiry Report (2011), Conclusions, pp.xvii-xxv, sha256:4ff588a66237fda69da2e08b162003716a08bce95be2e2fad0ee8c2d2825ae7c — https://www.govinfo.gov/content/pkg/GPO-FCIC/pdf/GPO-FCIC.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-016.md
---

A life insurer plans to put 15% of its assets into AAA-rated notes backed by pools of consumer and property loans. It would buy credit default swaps on the notes from one large dealer. The proposal to the board says:

> "The notes are rated AAA and the swaps remove whatever credit risk is left. We can therefore treat the holding as cash-like."

## Part a (4 points)

Identify three weaknesses in the proposal that the crisis of 2007 and 2008 exposed, and explain each.

### Explanation

Any three:

- **The rating is taken as a fact.** It is an opinion from a model. In the crisis, many AAA-rated mortgage securities were downgraded, because the models had understated how far the loans would fail together.
- **The swap moves the risk and doesn't remove it.** It is worth no more than the dealer's ability to pay. The dealer may be weakened by the same losses that the notes suffer.
- **The protection is concentrated in one dealer**, whose failure would leave the whole holding unprotected.
- **"Cash-like" ignores liquidity.** In a crisis buyers of complex notes disappear, and they could be sold only at a large loss, if at all. Their credit quality doesn't change this.
- **The insurer hasn't looked at the loans.** Those who make loans to sell them have less reason to check the borrowers.

## Part b (5 points)

Design a set of four controls under which the insurer could make a smaller investment of this kind. For each, say which weakness it deals with. State which one you would put in place first, and why.

### Explanation

A good answer gives four specific controls, ties each to a weakness, and defends the order. **Sample answer.**

1. **Own analysis of the loans before purchase.** The insurer models the pool itself, with a scenario in which all loan types worsen together. It buys only tranches that survive that scenario. This replaces reliance on the rating.
2. **A limit on size and concentration.** For example, 3% of assets in total, with a lower limit for any one issuer or type of loan. This caps the loss if the analysis is wrong.
3. **Counterparty terms.** Swaps are spread over several dealers, or cleared, with collateral exchanged daily. Dealers with large exposure to the same loans are avoided. This limits the loss if a dealer fails when the notes do.
4. **Liquidity treatment.** The notes count for nothing in the insurer's stressed liquid assets, and they back only liabilities that can't be surrendered. This stops a paper loss from becoming a forced sale.

**First: the limit on size.** It takes effect at once, it needs no model, and it protects the insurer even if the other three fail. The analysis of the loans comes second, because without it the insurer can't tell which notes to buy.

Another order can earn full marks if it is defended.

Source: Financial Crisis Inquiry Commission, *The Financial Crisis Inquiry Report* (January 2011) ([govinfo](https://www.govinfo.gov/content/pkg/GPO-FCIC/pdf/GPO-FCIC.pdf)), Conclusions, for the failures of ratings, risk management and derivative sellers. The controls are the solution's own.
