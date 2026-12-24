---
id: "inv101-qfipm-2022s-q6"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Performance Measurement"
learning_objective: "Portfolio Construction, Management, and Assessment"
difficulty: medium
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Performance+Measurement
  - Concepts/Alternative+Investment
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:4786b157f48177f5efea5bf1471206769a91e510530647f77f1af96c3c5474a2
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 15, pp. 95-97, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 15, pp. 158-161, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2022s-q6.md
---

You are reviewing the investment portfolio of XYZ life insurance company, whose liabilities consist primarily of defined benefit pension obligations and whole life insurance policies.

(part a is no longer covered by the syllabus)

## Part b

Describe three measures used to examine the performance of an investment taking its risk into account.

### Explanation

- Jensen's Alpha – measures difference between expected return of an investment and the investment's fair rate of return. Often used to evaluate fund manager performance and can be seen as measure of how much an investment beats the market.
- Treynor ratio – measures the excess return over the risk-free rate per unit of market risk.
- Sharpe ratio – used to compare different investment opportunities with different risk levels, since it measures expected excess return per unit of risk.
- Jensen's Alpha and Treynor ratio are built on systematic risk. Fund managers are expected to eliminate unsystematic risk in the portfolio by diversifying, thus leaving only systematic risk to manage.

### Examiner Report

The candidates performed as expected on this section. Most candidates received partial credit for listing and succinctly describing the Treynor and Sharpe Ratios. Most candidates did not discuss systematic vs. unsystematic risk.

## Part c

XYZ is planning to add a position in a new fund to its well-diversified equity portfolio for its pension plan. Two funds are being considered (A) and (B).

| | A | B |
|---|---|---|
| Risk-free Rate | 3% | |
| Fund Return | 10% | 12% |
| Std Dev of Fund Return | 5% | 7% |
| Systematic Risk | 1.25 | 1.75 |

(i) Calculate the Sharpe ratio and Treynor ratio for each fund.

(ii) Recommend which fund to invest in based on your results from part (c) i).

### Explanation

(i)

- Treynor Ratio = [expected return – risk free rate]/systematic risk
- Sharpe Ratio = [expected return – risk free rate]/standard deviation
- Manager A – Treynor Ratio = [10%-3%]/1.25 = 5.6%, Sharpe Ratio = [10%- 3%]/5% = 1.4%

- Manager B – Treynor Ratio = [12%-3%]/1.75 = 5.14%, Sharpe Ratio = [12% - 3%]/6% = 1.3%

(ii) Recommend manager A, since Treynor ratio is higher, which suggests that the amount of excess return per unit of systematic risk is greater. Treynor ratio should be used as the metric rather than Sharpe ratio, since it's a well-diversified portfolio.

> [!note] Editor's note
> Fund B's standard deviation is 7%, not 6%, so its Sharpe ratio is $9\%/7\% = 1.29$. Sharpe ratios are plain numbers, so Fund A's is 1.4. Fund A still ranks first.

### Examiner Report

The candidates performed brilliantly on this section. Many candidates received credit for correctly recommending Fund A, but did not recognize that the portfolio is well-diversified and, thus, should use Treynor ratio as the comparison basis.

## Part d

Your assistant has made the following suggestions to mitigate the negative effects of the low interest rate environment:

- We should reposition our portfolio such that 50% is allocated to infrastructure investments to increase returns.
- We should invest in emerging market sovereign debt, which is foreign risk-free debt, due to the high return relative to our Treasury yields.
- We can consider increasing our target allocation in equities to earn a higher return.

(i) Explain why a prolonged low interest rate environment poses additional risk.

(ii) Critique your assistant's suggestions.

### Explanation

(i)

- Low interest rates constrain profits by generating insufficient investment returns.
- Value of liabilities increases when applying a reduced rate for discounting.

(ii)

- Private equity and hedge fund investments provide attractive returns and are a good match for long duration liabilities, such as whole life and pension liabilities. However, the optionality and uncertainty in mortality introduces liquidity risk that is inappropriate to be matched with long-term, illiquid assets like private equity and hedge funds. Capital requirements are also substantially higher for infrastructure investments.
- Allocating to emerging market debt exposes the company to currency risk, and, thus, the interest earned is not risk-free. When investing in an asset denominated in a foreign currency, the currency risk should be hedged by purchasing exchange rate swaps, which translates into earning a rate close to Treasury rates anyway.
- Equities generally generate higher yields and also hedge against inflation and are tax-efficient. However, the capital charge is substantially higher than that for high quality bonds. Duration mismatch will produce additional regulatory challenges in terms of cash flow and stress testing.

### Examiner Report

The candidates performed as expected on this section. Most candidates received partial credit for describing the risks associated with the recommendations, but did not explain how the risks apply in this case.
