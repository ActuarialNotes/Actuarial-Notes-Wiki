---
id: "f2ila-an-014"
exam: "Exam F2ILA"
topic: "Market-Consistent Pricing"
learning_objective: "Relationship between the product features, risks, assumptions, and modelling"
difficulty: hard
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Market-Consistent+Pricing
  - Concepts/Stochastic+Model
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f2ila
  content_hash: sha256:ba1f295bad382e2fe21e2945ecf87adbbaf3c606a6057bfc07bff7780b8a2df3
  sources:
    - "SOA, Report on Pricing Using Market Consistent Embedded Value (June 2012), pp. 5-9, sha256:2158d0f77bac13dd5ec95ce5f3227a5762d0d9689fe77ecc22a94e25cfe5b90a — https://www.soa.org/globalassets/assets/files/research/projects/research-report-pricing-report.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2ila/f2ila-an-014.md
---

An insurer prices a segregated fund product with a maturity guarantee on a market-consistent basis. All amounts are present values in \$ millions.

- On one scenario in which every asset earns the risk-free rate, the present value of future profits is 11.2. This is after a cost of 1.0 for the guarantee on that scenario.
- On five equally likely risk-neutral scenarios, the cost of the guarantee is 0, 0, 1.5, 6.0 and 12.5.
- The frictional cost of required capital is 1.4, and the cost of non-hedgeable risks is 2.1.

## Part a (2 points)

Calculate the time value of options and guarantees, in \$ millions to one decimal place.

### Answer

3.0

### Explanation

The average cost on the stochastic scenarios is ${}(0 + 0 + 1.5 + 6.0 + 12.5)/5 = 4.0$. The profit of 11.2 already allows for 1.0, so the extra cost from markets varying is ${}4.0 - 1.0 = 3.0$.

## Part b (1 point)

Calculate the market-consistent value of new business, in \$ millions to one decimal place.

### Answer

4.7

### Explanation

$$\text{MCVNB} = 11.2 - 3.0 - 1.4 - 2.1 = 4.7$$

Deducting 4.0 for the guarantee counts 1.0 of its cost twice and gives 3.7.

## Part c (2 points)

Explain why one scenario isn't enough to price this guarantee, and one way to improve the model above.

### Explanation

Points to make:

- The guarantee pays when the fund falls and doesn't gain when the fund rises, so its average cost is more than its cost on an average scenario.
- Five scenarios are too few for a stable average, particularly in the tail.

**Sample answer.** The insurer pays out when the fund ends below the guarantee, and gets nothing extra when it ends above. The cost on the average scenario is 1.0, but the average of the costs is 4.0, because the bad scenarios aren't offset by good ones. A single scenario would leave out three quarters of the cost. The model should use far more scenarios, such as several thousand, tested to show that they reproduce market prices. With five, one more scenario like the last would change the answer a great deal.

Source: Society of Actuaries, *Report on Pricing Using Market Consistent Embedded Value (MCEV)*, June 2012, https://www.soa.org/globalassets/assets/files/research/projects/research-report-pricing-report.pdf
