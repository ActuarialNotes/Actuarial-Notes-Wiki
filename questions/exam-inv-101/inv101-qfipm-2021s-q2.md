---
id: "inv101-qfipm-2021s-q2"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Fixed Income Portfolio"
learning_objective: "Portfolio Construction, Management, and Assessment"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Fixed+Income+Portfolio
  - Concepts/Immunization
  - Concepts/Passive+Management
  - Concepts/Performance+Measurement
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:9d98a926359eaf42a32bf3eff571a9f6c303ce0fead35b109fb9046d4c93ad5a
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 6, pp. 75-77, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 6, pp. 125-128, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2021s-q2.md
---

You have recently joined XYZ Asset Management as a fixed income analyst to help support several portfolios. Each portfolio is managed to a well-defined benchmark. In addition, you help manage assets for several pension plans.

Your first task relates to the Long Corp Portfolio, which is mandated to track very closely a long duration, investment grade corporate bond index. Based on recent experience, you notice that the Long Corp Portfolio is consistently lagging behind the benchmark. Upon discussion with the fund manager, you learn that the Long Corp Portfolio is currently utilizing a full replication approach.

## Part a

(i) Describe one advantage and one disadvantage of the full replication approach investment strategy.

(ii) Describe an alternative fixed income investment strategy for the Long Corp Portfolio which could improve performance.

### Explanation

(i) Advantages to a full replication strategy include:

- Minimizing tracking risk relative to the benchmark

- Lower management fees

- Outperforming a broadly based market index on a consistent basis is difficult.

Disadvantages to a full replication strategy include:

- Full replication is difficult to set up and expensive to implement.

- Many issues in a typical bond index are quite illiquid and very infrequently traded.

(ii) Enhanced indexing would be a viable alternative to full replication for this portfolio. Enhanced indexing involves selecting a sample of assets within the benchmark such that the duration, sector, credit quality, etc. are not materially different from the benchmark. It reduces construction and maintenance cost of the portfolio, and enables managers to enhance portfolio's return by using bonds that are perceived undervalued.

### Examiner Report

Candidates performed brilliantly on this section. For part (i) many candidates identified low tracking risk and high transaction costs as the advantage and disadvantage of the strategy, respectively. One common mistake in part (i) is that candidates suggested that a fully-replicated portfolio is easy to implement – this may not be the case as certain investments within a benchmark may be illiquid.

For part (ii) many successful candidates described enhanced indexing or stratified sampling strategies to help improve fund performance. Candidates who suggested using active or semi-active strategies were not awarded points as the purpose of this fund is to closely track an index.

## Part b

Your next task relates to two additional portfolios – the Investment Grade Corp Portfolio and the Growth Portfolio. You have been given historical returns for both portfolios, as well as their respective indices.

| | Year 1 | Year 2 | Year 3 | Year 4 |
|---|---|---|---|---|
| Investment Grade Corp Portfolio | 5.0% | 2.5% | 4.0% | 3.5% |
| Investment Grade Corp Index | 4.5% | 3.0% | 4.0% | 4.0% |
| Growth Portfolio | 8.0% | -2.0% | 10.0% | 6.0% |
| Growth Fund Index | 6.0% | 4.0% | 5.0% | 3.0% |

Calculate the average active return and tracking risk for each of the portfolios.

### Explanation

Active return = $AR_i$ = portfolio's return – benchmark index's return

Average active return = Avg AR = $\dfrac{\sum_1^n (r_i - b_i)}{n}$

Tracking Risk = standard deviation of the active returns = $\sqrt{\dfrac{\sum_1^n (AR_i - Avg\,AR)^2}{n-1}}$

For the High Yield ETF, average active return = -0.13%

For the High Yield ETF, tracking risk = 0.48%

For the Growth ETF, average active return = 1.00%

For the Growth ETF, tracking risk = 4.83%

### Examiner Report

Candidates performed above average on this section. Candidates who performed well on this question included the formulas for active returns and tracking risk, and successfully computed their values. Two common mistakes that candidates made was that they used the incorrect denominator of the tracking risk calculation, or they calculated the variance of portfolio instead of the tracking risk.

## Part c

Your colleague is looking at ways to improve Investment Grade Corp Portfolio performance. Based on current market trends, they believe that interest rates are set to decline significantly at longer durations. As a result, your colleague wants to use leverage so that they can increase the fund's exposure to long duration assets. Your colleague plans on buying interest rate futures to capitalize on their forecasts.

Critique your colleague's strategy.

### Explanation

The purpose of leverage is to potentially magnify return. Leverage cuts both ways however. If markets do not play out as expected then the fund will underperform even more. While the statement about leverage is true at face value, there is a significant risk associated with using a large amount of leverage in a portfolio.

Interest rate futures are frequently used portfolio strategy to target a specific duration target. When interest rates decline, futures prices will increase; this means buying interest rate futures is appropriate. The statement is therefore true, your colleague is correct in their assessment.

### Examiner Report

Candidates performed below average on this section. Successful candidates were able to conclude that, based on your colleague's analysis, the proposed strategy would work. Successful candidates also noted that interest rate futures contain leverage, and as such this would be a risky approach. Many candidates wrote that a decline in interest rates would result in a decline in value of an interest rate future – this is not correct.

Note that the candidate did not need to include all remarks listed below in order to achieve full marks.

## Part d

Your pension client sends you projected liability cash flows from which you are expected to develop and implement asset strategies for a defined benefit plan. The client is very sensitive to interest rate risk and wishes to control their investment expenses. The plan is frozen and very mature with the majority of members having already retired. It is well funded.

Recommend an investment strategy to employ for this client.

### Explanation

I would recommend a cash flow matching strategy for this client. Cash flow matching minimizes interest rate risk exposure as assets and liabilities will move in the same direction based on changes in the interest rate. Cash flow matching also requires the least amount of rebalancing, so there will be lower transaction costs.

### Examiner Report

Candidates performed below average on this section. Successful candidates identified cash flow matching or cash flow matching for the initial period with duration matching thereafter as appropriate strategies to meet the pension plan's objectives. Candidates who wrote duration-matching or immunization did not receive full marks as these strategies only protect the plan against parallel shifts in the interest rate curve. Several candidates suggested specific asset classes to invest in – this was not accepted as an answer as the question specifically asked for an investment strategy. In order to receive full marks, a candidate must explain how their proposed strategy addressed both of the pension funds concerns.
