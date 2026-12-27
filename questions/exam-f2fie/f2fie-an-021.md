---
id: "f2fie-an-021"
exam: "Exam F2FIE"
topic: "Risk Diversification"
learning_objective: "Investment policy and governance"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Risk+Diversification
  - Concepts/Investment+Belief
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:59ddba5e905c1c7b7fa2f0586ea9fde310ab9d024cc3257162aa8ca585a79d7b
  sources:
    - "University of Victoria, investment beliefs for the Combination and Money Purchase Pension Plans (April 2020), section 4(d), sha256:40339419dabea9a9b51f55587203d7029f046609f2d3a2a37e4207e00ddf4de1 — https://www.uvic.ca/pensions/assets/docs/cp-mp-beliefs-apr-03-2020.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-021.md
---

A Canadian foundation holds all its equities in 120 Canadian companies. The portfolio has a volatility of 18%. A foreign equity index has a volatility of 17% measured in Canadian dollars, and its correlation with the portfolio is 0.55.

## Part a (2 points)

Calculate the volatility of a mix of 60% of the present portfolio and 40% of the foreign index, if the correlation is 0.55 and if it rises to 0.90 in a crisis.

### Answer

15.6% and 17.2%

### Explanation

$$
\sqrt{(0.6 \times 18)^2 + (0.4 \times 17)^2 + 2(0.55)(0.6 \times 18)(0.4 \times 17)} = 15.6\%
$$

With 0.90 in place of 0.55, the result is 17.2%.

## Part b (2 points)

A trustee says that 120 companies are already enough. Explain what holding more Canadian companies would do, and what it can't do.

### Explanation

**Sample answer**

With 120 companies, the risks that belong to a single firm have mostly averaged out, so more names would add little. They can't remove the risks that the companies share: the Canadian economy and interest rates, and the industries that are large in the Canadian market. If the 120 are concentrated in a few sectors, the portfolio is less diversified than the number suggests. Foreign equities bring in other economies and sectors, which is why volatility falls in Part a although the fund still holds only equities.

## Part c (2 points)

The board wants to write a belief about home bias. Draft one that could be used, and state the policy rule that would follow. Use the result for a correlation of 0.90.

### Explanation

**Sample answer**

**Belief:** "Investors are not paid extra for concentrating in their home market. Spreading equities across countries and sectors lowers risk over the long term, although it helps less in a crisis."

**Rule:** equities follow a global benchmark, with Canada capped at a stated share, such as 40%, and a limit for each sector.

With a correlation of 0.90 the volatility is still below 18%, but only just. The policy shouldn't rely on foreign equities for protection in a crisis. That has to come from bonds, cash or a lower share of equities.

**What earns credit:** a belief that can be disputed; a rule that it leads to; the limit that Part a shows.

Source: University of Victoria, [investment beliefs for the Combination and Money Purchase Pension Plans](https://www.uvic.ca/pensions/assets/docs/cp-mp-beliefs-apr-03-2020.pdf) (April 2020), section 4(d), on diversification across asset class, geography and industry. The figures are the solution's own.
