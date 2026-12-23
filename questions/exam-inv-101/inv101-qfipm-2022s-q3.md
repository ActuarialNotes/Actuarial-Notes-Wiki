---
id: "inv101-qfipm-2022s-q3"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Performance Attribution"
learning_objective: "Portfolio Construction, Management, and Assessment"
difficulty: medium
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Performance+Attribution
  - Concepts/Performance+Measurement
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:236eacdf5204880ab3fb59db950b99446f3d4dccccd4ec86b9839d7c3b9fe21f
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 14, pp. 93-95, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 14, pp. 154-158, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2022s-q3.md
---

You are an investment actuary at XYZ insurance company responsible for performance and attribution calculations for XYZ's annuity surplus portfolio.

You are provided with the following information regarding XYZ's annuity surplus portfolio:

- On January 1, the market value of the surplus portfolio is \$115M.
- On February 1, the reserve strengthened and \$10M of cash is transferred from the surplus portfolio to the liability-backing portfolio. The market value of the surplus portfolio is \$110M after the cash transfer.
- On April 1, dividends and coupons totaling \$5M is paid from investments in the surplus portfolio.
- On May 1, \$10M of cash in the surplus portfolio is invested back into fixed income assets already in the portfolio. The total market value of the portfolio after the reinvestment is \$120M.

Assuming an equal number of days in each month.

## Part a

Calculate the time-weighted rate of return of the surplus portfolio from January 1 to May 1.

### Explanation

Time-weighted rate of return should take into consideration the impact of external cash flows on the market value of the portfolio. The only external cash flow between January 1 and May 1 is the \$10M cash transfer from the surplus portfolio to the liability-backing portfolio.

$$\text{time-weighted return} = \frac{110+10}{115} \cdot \frac{120}{110} - 1 = 13.8\%$$

### Examiner Report

Candidates performed below average on this section. While most candidates were able to identify the surplus to liability-backing portfolio transfer as an external cash flow, many also incorrectly classified dividends, coupons and cash reinvestment as external cash flows as well.

## Part b (2 points)

You are provided with the following information on the surplus portfolio as of December 31.

| Asset Class | Benchmark | Portfolio Weight | Target Weight | Asset Class Performance | Benchmark Performance |
|---|---|---|---|---|---|
| Fixed Income | Barclays U.S. Bond Index | 50% | 45% | 7.5% | 4.5% |
| Equity | S&P 500 Index | 30% | 40% | 10.0% | 9.0% |
| Real Estate | MSCI U.S. REIT Index | 20% | 15% | 5.0% | 6.0% |

(i) (0.5 points) Calculate the overall portfolio return and overall benchmark return.

(ii) (1.5 points) Calculate the active asset class allocation return and active security selection return, assuming interaction returns are folded within security selection.

### Explanation

(i)

$$\text{portfolio performance} = \sum w_{p,i}r_{p,i} = 50\% \cdot 7.5\% + 30\% \cdot 10.0\% + 20\% \cdot 5.0\% = 7.75\%$$

$$\text{benchmark performance} = \sum w_{b,i}r_{b,i} = 45\% \cdot 4.5\% + 40\% \cdot 9.0\% + 15\% \cdot 6.0\% = 6.53\%$$

(ii)

$$\text{active sector allocation return} = \sum_{i=1}^{S}(w_{p,i} - w_{b,i})(r_{b,i} - r_b)$$

$$= (50\% - 45\%) \cdot (4.5\% - 6.53\%) + (30\% - 40\%) \cdot (9.0\% - 6.53\%) + (20\% - 15\%) \cdot (6.0\% - 6.53\%) = -0.375\%$$

$$\text{active security selection return} = \sum_{i=1}^{S} w_{b,i}(r_{p,i} - r_{b,i})$$

$$= 45\% \cdot (7.5\% - 4.5\%) + 40\% \cdot (10.0\% - 9.0\%) + 15\% \cdot (5.0\% - 6.0\%) = 1.60\%$$

$$\text{interaction return} = \sum_{i=1}^{S}(w_{p,i} - w_{b,i})(r_{p,i} - r_{b,i})$$

$$= (50\% - 45\%) \cdot (7.5\% - 4.5\%) + (30\% - 40\%) \cdot (10.0\% - 9.0\%) + (20\% - 10\%) \cdot (5.0\% - 6.0\%) = 0.00\%$$

### Examiner Report

Candidates performed above average on this section. Most candidates were able to correctly calculate the overall portfolio return and overall benchmark return. Some candidates only calculated active security selection returns without interaction returns. These candidates did not receive full credit.

## Part c

You are also provided with the following information on the liability-backing portfolio as of December 31.

Fixed income returns are attributed into the following factors:

- Carry: return arising from the passage of time
- Interest rates: return arising from changes in interest rates
- Credit spreads: return arising from changes in credit spreads

| Sector | Weight Portfolio | Benchmark | Portfolio Return Carry | Interest Rates | Credit Spreads | Benchmark Return Carry | Interest Rates | Credit Spreads |
|---|---|---|---|---|---|---|---|---|
| Government | 15% | 30% | 1.5% | -1.0% | - | 1.0% | -1.2% | - |
| Corporate | 85% | 70% | 3.0% | -1.5% | 2.5% | 2.5% | -1.5% | 2.7% |

The portfolio aims to meet the following objectives:

- The liability-backing portfolio has a focus on book yield and the portfolio yield should exceed that of the benchmark.
- The liability-backing portfolio should be less sensitive to credit spreads than the benchmark.

Assess the performance of the portfolio in meeting its objectives.

### Explanation

Carry return due to passage of time is an indicator of the portfolio's and benchmark's book yield.

$$\text{portfolio carry return} = 15\% \cdot 1.50\% + 85\% \cdot 3.0\% = 2.775\%$$

$$\text{benchmark carry return} = 30\% \cdot 1.0\% + 70\% \cdot 2.5\% = 2.050\%$$

$$\text{net carry return} = 2.775\% - 2.050\% = 0.725\%$$

Since the next carry return is positive, the portfolio is successful in meeting the first objective of exceeding the benchmark in book yield.

Return from credit spread is an indicator of the portfolio/benchmark sensitivity to changes in credit spreads.

$$\text{portfolio credit spread return} = 85\% \cdot 2.50\% = 2.125\%$$

$$\text{benchmark credit spread return} = 70\% \cdot 2.70\% = 1.890\%$$

$$\text{net credit spread return} = 2.125\% - 1.890\% = 0.235\%$$

The credit spread return of the portfolio is higher than that of the benchmark on an absolute basis, this indicates that the portfolio is more sensitive to credit spread than the benchmark (e.g. due to credit spread compression). Therefore, the portfolio is not meeting the second objective.

### Examiner Report

Candidates performed above average on this section. Most candidates were able to correctly calculate portfolio and benchmark return correctly. Most candidates also correctly identified the relationship between credit spread return and credit sensitivity but failed to associate carry return with book yield.

## Part d

XYZ is also looking to implement a framework for the liability-backing portfolio where the portfolio is not marked-to-market with respect to changes in the yield curve.

Assume that interaction returns are folded into security selection.

Calculate the active sector allocation return and active security selection return under the new framework.

### Explanation

Under the new accounting framework where bond prices are not marked-to-market, only carry return would impact portfolio and benchmark performance.

$$\text{active sector allocation return} = \sum_{i=1}^{S}(w_{p,i} - w_{b,i})(r_{b,i} - r_b) = (15\% - 30\%) \cdot (1.00\% - 2.05\%) + (85\% - 70\%) \cdot (2.50\% - 2.05\%) = 0.225\%$$

$$\text{active security selection return} = \sum_{i=1}^{S} w_{b,i}(r_{p,i} - r_{b,i}) = 30\% \cdot (1.50\% - 1.00\%) + 70\% \cdot (3.00\% - 2.50\%) = 0.500\%$$

$$\text{interaction return} = \sum_{i=1}^{S}(w_{p,i} - w_{b,i})(r_{p,i} - r_{b,i}) = (15\% - 30\%) \cdot (1.50\% - 1.00\%) + (85\% - 70\%) \cdot (3.00\% - 2.50\%) = 0.00\%$$

### Examiner Report

Candidates performed below average on this section. Many candidates failed to understand the implications on performance and attribution when bond prices are not marked-to-market.
