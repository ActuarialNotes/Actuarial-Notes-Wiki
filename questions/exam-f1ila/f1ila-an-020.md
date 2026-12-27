---
id: "f1ila-an-020"
exam: "Exam F1ILA"
topic: "Stochastic Reserving"
learning_objective: "Principles of valuation – advanced topics"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Stochastic+Reserving
  - Concepts/Guaranteed+Minimum+Accumulation+Benefit
  - Concepts/Valuation
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:2fd4d6f689b974a267519b4f489842e66de3d7da171990810eb0a01d3d90df15
  sources:
    - "CIA, IFRS 17 Market Consistent Valuation of Financial Guarantees for Life and Health Insurance Contracts (2024), section 2, sha256:bdbfd3275f7c71d424425d8325a6708c11bc1d43a5f75e0b65d0df2baa87cf86 — https://www.cia-ica.ca/publications/224128e/"
    - "CIA, Standards of Practice (April 1, 2026), subsection 1470, paragraphs .07 and .10, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005"
    - "IFRS 17 Insurance Contracts, as adopted in Commission Regulation (EU) 2021/2036, paragraphs 33 and 36 — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ila/f1ila-an-020.md
---

An insurer projects the guaranteed minimum accumulation benefits on its segregated funds under ten equally likely scenarios. The present values of the payments, in \$ millions, are:

0, 0, 0, 0, 2, 5, 9, 14, 22, 38

The present value of the charges collected for the guarantee is \$6 million in every scenario.

## Part a (2 points)

Calculate the net cost of the guarantee (payments less charges) as an average over all the scenarios, and as an average over the worst two. Give the second figure, in \$ millions, as your answer.

### Answer
24

### Explanation

- Over all scenarios, the average payment is ${}90/10 = 9$, so the net cost is ${}9 - 6 = \$3$ million.
- Over the worst two, the average payment is ${}(22 + 38)/2 = 30$, so the net cost is ${}30 - 6 =$ **\$24 million**. This is the conditional tail expectation at the 80% level.

## Part b (2 points)

A colleague suggests one projection at the best-estimate fund return, which shows no payment at all. Explain why a stochastic model suits this guarantee better.

### Explanation

**Sample answer**

The payment is one-sided. When funds do well the insurer pays nothing, and when they do badly it pays a lot. The gains in good scenarios don't offset the losses in bad ones, so the cost at the average return is far below the average cost. One projection shows a net gain of \$6 million, but the scenarios average a net cost of \$3 million. The single projection also says nothing about how large the loss could be, which the insurer needs for capital and hedging.

## Part c (4 points)

The scenarios were generated from past Canadian equity returns, with no adjustment. Evaluate whether part (a)'s average can be used for the guarantee in the IFRS 17 estimates of future cash flows. Recommend improvements to the model.

### Explanation

A full answer raises market consistency, the number of scenarios, and at least one check of the model or its assumptions.

**Sample answer**

It can't be used as it stands.

- **It isn't market consistent.** The payments vary with financial risk, so their estimate must agree with observable market prices. An average of real-world scenarios, discounted at a chosen rate, doesn't reproduce the prices of traded options. I would use risk-neutral scenarios calibrated to market prices, or real-world scenarios with deflators.
- **Ten scenarios are too few.** One scenario supplies 38 of the total of 90. A slightly different draw would move the average a lot. I would use many more, check that the result has settled, and report the sampling error.
- **The past may not cover the risk.** Historical data from one period may leave out severe falls that last ten years. I would test the fit of the tail and try other volatility assumptions.
- **Policyholder behaviour matters.** Holders with a valuable guarantee are less likely to lapse. Lapses should depend on how far the fund is below the guarantee.

I would also test that known option prices are reproduced, and compare the result with a simpler closed-form value.

Source: CIA, [*IFRS 17 Market Consistent Valuation of Financial Guarantees for Life and Health Insurance Contracts*](https://www.cia-ica.ca/publications/224128e/) (2024), section 2. CIA, [*Standards of Practice*](https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005) (April 1, 2026), subsection 1470, paragraphs .07 and .10. The figures are the solution's own.
