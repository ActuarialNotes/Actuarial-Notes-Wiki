---
id: "inv101-qfipm-2023f-q13"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Investment Benchmark"
learning_objective: "Portfolio Construction, Management, and Assessment"
difficulty: hard
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Investment+Benchmark
  - Concepts/Performance+Attribution
  - Concepts/Performance+Measurement
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:d55514f3cee76ca59a7e24d85694412c7d202f052a1319654f5d9b60d914fec0
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 32, pp. 128-130, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 32, pp. 214-219, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2023f-q13.md
---

You oversee two portfolio managers:

- Manager 1 employs an analyst who does research and provides recommendations.
- Manager 2 looks for active gains to beat the market.

You wish to identify appropriate benchmarks and performance evaluation metrics for each of the managers.

## Part a

List four properties of a valid benchmark for performance evaluation.

### Explanation

The properties of a valid benchmark are:

- Unambiguous: The identities and weights of securities or factor exposures constituting the benchmark are clearly defined.
- Investable: It is possible to forgo active management and simply hold the benchmark.
- Measurable: The benchmark's return is readily calculable on a reasonably frequent basis.
- Appropriate: The benchmark is consistent with the manager's investment style or area of expertise.
- Reflective of current investment opinions: The manager has current investment knowledge of the securities or factor exposures within the benchmark.
- Specified in advance: The benchmark is specified prior to the start of an evaluation period and known to all interested parties.
- Owned: The investment manager should be aware of and accept accountability for the constituents and performance of the benchmark.

### Examiner Report

This question tests creating benchmarks and measuring performance against them. Candidates are also tested on the flaws of certain benchmarks.

The candidates performed brilliantly on this section. Most candidates named at least one property of a valid benchmark. Candidates who did not provide four were given partial credit.

## Part b

Describe how to construct a custom security-based benchmark.

### Explanation

Development of a custom benchmark involves the following:

- Analyze the manager's past portfolios to identify prominent aspects of the manager's investment process.
- Select benchmark portfolio securities using screening criteria consistent with the manager's investment process.
- Devise a weighting scheme for the benchmark securities, including a cash position, using the manager's investment process and client restrictions.
- Review the preliminary benchmark and make modifications.
- Rebalance the benchmark portfolio on a predetermined schedule to keep the benchmark portfolio current with the manager's investment process.

### Examiner Report

The candidates performed as expected on this section. Most candidates described at least one part of the process. Common issues included missing the final review and rebalance steps.

## Part c

You are given the following information for Manager 1's portfolio:

| Economic Sectors | Benchmark Weight | Benchmark Return | Portfolio Weight | Portfolio Return |
|---|---|---|---|---|
| Basic Materials | 60% | 10% | 40% | 11% |
| Energy | 40% | 12% | 60% | 12% |

Total Benchmark return = 10.80%

Assess the portfolio performance using the following attribution breakdowns:

(i) Pure selection allocation

(ii) Allocation/selection interaction

(iii) Within-sector selection

(iv) Total value added

### Explanation

(i) Pure sector allocation = Sum of [(Portfolio weight - Benchmark weight) x (Benchmark sector return - Total benchmark return)]

| | Weight | Return |
|---|---|---|
| Basic Materials | -20% | -0.80% |
| Energy | 20% | 1.20% |
| | Attribution | 0.40% |

Positive effects from active overweighting (underweighting) the Energy (Basic materials) sector since it performed better (worse) than the overall benchmark.

(ii) Allocation/Selection Interaction = Sum of [(Portfolio weight - Benchmark weight) x (Portfolio sector return - Benchmark sector return)]

| | Weight | Return |
|---|---|---|
| Basic Materials | -20% | 1.00% |
| Energy | 20% | 0.00% |
| | Attribution | -0.20% |

Negative effects from active underweighting the Basic materials sector due to the portfolio's positive performance in the Basic Materials sector relative to the benchmark's Basic Materials sector performance.

(iii) Within-Sector Selection = Sum of [Benchmark weight x (Portfolio sector return - Benchmark sector return)]

| | Weight | Return |
|---|---|---|
| Basic Materials | 60% | 1.00% |
| Energy | 40% | 0.00% |
| | Attribution | 0.60% |

Positive effects from active security selection decisions within sectors.

iv) Total value Added = 0.80% = Sum of (Portfolio weights x Portfolio returns) - Total benchmark return

OR = Pure sector allocation + Allocation/selection interaction + Within-sector selection

Overall positive effects from the active management of the portfolio.

### Examiner Report

The candidates performed as expected on this section. Most candidates were able to provide the correct calculations but lost points for not explaining what the results meant. Some candidates also switched items ii and iii.

## Part d

You are given the following information for Manager 2's portfolio:

| | Average over Evaluation Period |
|---|---|
| Portfolio return | 11% |
| Market index return | 10% |
| Risk-free rate | 2% |

Estimated portfolio beta relative to market index = 0.5

Calculate the following performance metrics for this portfolio:

(i) Jensen's alpha

(ii) Treynor ratio

### Explanation

(i) Jensen's Alpha = (portfolio return – Current risk-free rate) – Beta x (Current market index return – Current risk-free rate) = (0.11 – 0.02) – 0.5 x (0.10 – 0.02) = 0.05

(ii) Treynor Measure = (Average portfolio return – Average risk-free rate) / Beta = (0.11- 0.02) / 0.5 = 0.18

### Examiner Report

The candidates performed as expected on this section. Most candidates calculated the values correctly. Some candidates did not include the risk-free rate in the calculation for Jensen's alpha.

## Part e

You are considering the following performance evaluation options:

- Compare the manager's performance against the median manager return from a database of other account returns in similar institutions.
- Calculate a risk-adjusted performance metric to compare the manager's performance against the market using the CAPM model.

Assess these two performance evaluation options.

### Explanation

Possible critiques of the median manager metric:

- The median account cannot be specified in advance. The manager nor the fund sponsor has any knowledge of who the median manager will be.
- The benchmark is not investable and cannot serve as a passive alternative to holding the account that is under analysis. The identity of the median manager typically remains unknown, so the account cannot be replicated.
- The ambiguity of the median manager account makes it impossible to verify its appropriateness by examining whether the investment style it represents adequately corresponds to the account being evaluated.
- Because fund sponsors terminate underperforming managers, performance data are subject to survivor bias.
- The only advantage is that performance is measurable.

Possible critiques the risk-adjusted metric:

- Metric depends on the validity of the CAPM, such as its assumptions and single index nature.
- The metric relies on a surrogate for the true market portfolio (such as the S&P 500).
- If assets are valued according to other equilibrium pricing models, CAPM may be inaccurate.
- It is difficult to replicate the market index due to transaction costs and reinvestment costs. Therefore, the index overstates possible returns.
- Issues with parameter stability and estimation errors

### Examiner Report

The candidates performed as expected on this section. Most candidates were able to describe the issue of the median manager metric. However, many candidates did not fully explain the flaws of the CAPM metric.
