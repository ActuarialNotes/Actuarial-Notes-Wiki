---
id: "inv101-qfipm-2023f-q2"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Hedge Fund"
learning_objective: "Asset Classes"
difficulty: medium
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Hedge+Fund
points: 0
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:45f53a47bc7295d6d1d6fdd9af1208225e503309d84451a01f47fecb99ccb606
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2023f-q2.md
---

You work at a global investment company and you are analyzing a short-selling hedge fund. An existing client invested in this short-selling fund as well as a traditional market index fund in the years 20XX and 20YY, respectively. Coincidentally, the client achieved the same return in both years.

You are given the following:

| Year of | Amount | Amount | Risk- | Market |
|---|---|---|---|---|
| | Investment Invested in | Invested in the | free | Return |
| | the Market | Short-selling | Interest | |

Rate

| | Index Fund (\$m) | Hedge Fund (\$m) | | |
|---|---|---|---|---|
| 20XX | \$3 | \$5 | 3.2% | 8% |
| 20YY | \$8 | \$12 | 4.0% | 10% |

You ignore any idiosyncratic risk associated with the returns of the fund in 20XX and 20YY. The market index fund has a beta of 1 and you assume the beta of the short-selling hedge fund is constant over time.

## Part a

Calculate the beta of the short-selling hedge fund,.

### Explanation

Under exam conditions, it was acceptable to use both the Greek subset symbols as well as the written form below.

For 20XX (subscript A below):

Beta(weightedA) = Beta-wA = 3/8 \* Beta-marketA + 5/8 \* Beta-HF = 3/8\*1 + (5/8\* Beta-HF)

r-A = rfa + Beta-wA \* (rma – rfa) = 3.2% + Beta-wA (8% - 3.2%) = 0.05 + 0.03\*Beta-HF

Similarly, for 20YY (subscript B below):

Beta(weightedB) = Beta-wB = 8/20 \* Beta-marketB + 12/20 \* Beta-HF = 0.4 + (0.6\* Beta-HF)

r-B = rfb + Beta-wB \* (rmb – rfb) = 4% + 6% \* (0.4 + (0.6\* Beta-HF)) = 0.064 + (0.036\* Beta-HF)

rA = rB implies:

0.05 + 0.03\*Beta-HF = 0.064 + 0.036\*Beta-HF

Beta-HF = -2.33

Note Excel goal-seek may have been used to solve for the final value as well for full credit.

### Examiner Report

This question tested candidates' understanding of hedge fund characteristics and strategies. Generally, candidates performed below average for this question, primarily due to not attempting the question and not providing sufficient details to earn full credit.

Candidates performed poorly on this section. Some candidates were able to correctly calculate the beta and earn full credit. Several candidates either left the question blank or provided the total return instead of the beta of the fund.

## Part b

Three investors are interested in investing in hedge funds.

Investor A:

- Believes there is currently a bull market
- Wants to minimize idiosyncratic risk
- Wants to minimize event risk
- Is comfortable with the use of leverage but not interested in seeking arbitrage opportunities for specific securities
- Wants international exposure but doesn't want to pay high fees

Investor B:

- Believes the current market is neither in a bull or bear state
- Has a strong view on the direction of one sector of the stock market due to his extensive research
- Also has a directional view on a few individual, healthy stocks within this sector
- Is not seeking exposure internationally

Investor C:

- Believes there is currently a bear market
- Wants to minimize credit risk
- Is comfortable with alpha risk but not beta risk
- Wants to rely on returns from fund manager skill
- Is not supportive of regression analysis

Recommend the most suitable hedge fund strategy for each investor.

### Explanation

Global macro HF strategy meets all goals

- Lower fees than, for example, fund of funds, within the opportunistic HF strategy group
- Avoids idiosyncratic risk as in corporate restructuring strategies, and avoid event risk, as in convergence trading strategies
- Minimal leverage and broad market investing good in bull market, vs. arbitrage strategies

Investor B:

Equity long/short (in market-directional) or Market neutral (in convergence) HF strategy would work

- Directed investing can avoid international exposure and limit market exposure
- Directional view on sectors vs. individual stocks is obtained, unlike in other arbitrage strategies, such as relative value
- Net long position, vs. strictly short-selling

Investor C:

Market neutral HF strategy meets all goals

- Limited to alpha but not beta risk (found in market-directional strategies) and relies on manager skill instead
- Optimal with the convergence trading strategies, as it removes reliance on regression which statistical arbitrage applies
- Limits credit risk found in fixed income strategies
- Avoids opportunistic strategies since in a bear market

### Examiner Report

Candidates performed below average on this section. Some candidates deduced the optimal strategy using the investor details provided. Many candidates did not attempt this question or ignored some of these details, and recommended strategies that were inappropriate and/or inconsistent.
