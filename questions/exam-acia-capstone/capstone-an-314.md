---
id: "capstone-an-314"
exam: "Exam ACIA-CAPSTONE"
topic: "Efficient Market Hypothesis"
learning_objective: "A3. Business, economics, and finance"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Efficient+Market+Hypothesis
  - Concepts/Capital+Asset+Pricing+Model
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c4b
  content_hash: sha256:8ba9c2b81dfc6708a7e76d25eae5e88353339b4379d05b4fd3a82d05d4e25152
  sources:
    - "Reserve Bank of Australia, Research Discussion Paper 2000-01, section 3, sha256:23157d39441ec5a25ac820231d1aa2773fc9b3ddce316a77d335390f2967c366 — https://www.rba.gov.au/publications/rdp/2000/2000-01/predictions-of-the-efficient-market-hypothesis.html"
    - "Franzoni, Efficient Markets Hypothesis slides (USI, 2026), sha256:8dee259eedc8af298c8ca75261033d10be5b02a36604f3b11b5c4b8f0cd6c628 — https://people.lu.usi.ch/franzonf/EMH%202026.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-314.md
---

A salesperson shows an insurer's investment committee a strategy of buying small companies with low prices relative to their book value. A test on past data shows an average return of 10.5% a year, with a beta of 1.25. Over the same period the risk-free rate averaged 2.0% and the market risk premium 6.0%.

## Part a (2 points)

Calculate the strategy's return in excess of what the capital asset pricing model requires.

### Answer
1.0% a year

### Explanation

- The required return is ${}2.0\% + 1.25(6.0\%) = 9.5\%$.
- The excess is ${}10.5\% - 9.5\% = 1.0\%$ a year.
- Comparing 10.5% with the market's 8.0% would overstate the skill by 1.5 points, because the strategy takes more market risk.

## Part b (2 points)

Name the two anomalies that the strategy relies on. Explain which form of the efficient market hypothesis they appear to contradict.

### Explanation

- They are the size effect (small companies) and the value effect (low price relative to book value).
- Both use public information, the company's market value and its published accounts. If they earn more than a fair return, they contradict the semi-strong form, and so the strong form as well.

## Part c (4 points)

Give four reasons why the committee should be careful about concluding that the market is inefficient and that the strategy will add value.

### Explanation

Any four of these:

- **Risk that beta misses.** Small companies and cheap companies may be closer to distress. The extra return may be payment for that. Every test of efficiency is also a test of the model for a fair return (the joint hypothesis problem).
- **Trading costs.** Small companies have wide bid-ask spreads. Costs of 1% a year would remove the whole excess.
- **Data mining.** If many strategies were tried on the same data, some would look good by chance. The test needs data that weren't used to find the strategy.
- **Failed companies.** If companies that failed were left out of the data, the past returns are too high.
- **The pattern may fade.** Once investors know about an anomaly, their buying raises the prices.
- **The incentive of the seller.** The test was chosen and shown by someone who earns a fee.
- **Estimation error.** An excess of 1.0% a year may not be statistically different from zero.

Source: Reserve Bank of Australia, *Research Discussion Paper 2000-01*, section 3 (https://www.rba.gov.au/publications/rdp/2000/2000-01/predictions-of-the-efficient-market-hypothesis.html); Franzoni, *Efficient Markets Hypothesis* lecture slides (USI, 2026) (https://people.lu.usi.ch/franzonf/EMH%202026.pdf).
