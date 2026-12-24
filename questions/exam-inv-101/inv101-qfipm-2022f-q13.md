---
id: "inv101-qfipm-2022f-q13"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Active Management"
learning_objective: "Portfolio Construction, Management, and Assessment"
difficulty: hard
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Active+Management
  - Concepts/Portfolio+Construction
  - Concepts/Investment+Benchmark
  - Concepts/Public+Equity
points: 1.5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:a06cdbaf0238419ee27c137684204810b3594939c9fedee85db57332fa789a87
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 21, pp. 105-107, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 21, pp. 173-176, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2022f-q13.md
---

You are given the task of selecting and monitoring asset managers for an equity portfolio investing in stocks listed on the XYZ stock exchange. You are given six different fund managers to allocate shares of the portfolio to with the following statistics:

| Style | mean return | active risk |
|---|---|---|
| A: Invest in stocks with low P/E ratios | 9% | 3% |
| B: Looks for stocks with high P/E ratios | 7% | 1% |
| C: Looks for opportunity among stocks whose price recently went down | 10% | 5% |
| D: Buy companies with market capitalization below \$50 million | 12% | 4% |
| E: Specialized in non-fossil energy | 7% | 2% |
| F: Specialized in agrochemical and agricultural companies | 10% | 2.5% |

The active risk measure is calculated based on the XYZ broad market index, whose mean annual return is 8%. Manager B and manager C are 12.5% correlated.

(part d is no longer covered by the syllabus)

## Part a

Construct a portfolio with manager B and manager C that has an expected return above 8%, an active risk below 2% and an information ratio above 4.2, you can't "short" a manager.

### Explanation

Information Ratio (IR) = mean active return / active risk

The feasible solution does not exist using the parameters given.

### Examiner Report

This question tested the candidates' understanding of investment strategies and manager contribution to portfolio return, along with characteristics of different asset types and knowledge of ESG criteria in asset selection.

The candidates performed above average on this section. Candidates who attempted this problem or recognized that no feasible solution exists were awarded full or close-to full credit. A very small number of points were deducted from candidates that used an incorrect active risk formula or showed no work. Formulas within Excel did not need to be separately identified for full credit. If the formula could be determined by clicking on the cell and reading the formula bar, that was satisfactory.

## Part b

You are also given the following sub-indices that can be used as benchmark for the different managers:

| | mean return | standard deviation from XYZ index |
|---|---|---|
| 1. XYZ mining | 9% | 2% |
| 2. XYZ commodity | 8% | 2% |
| 3. XYZ energy | 9% | 1.5% |
| 4. XYZ small capitalization | 12% | 3% |
| 5. XYZ value | 9% | 2% |
| 6. XYZ growth | 6% | 0.5% |

Recommend an appropriate benchmark for each manager.

### Explanation

A: XYZ Value – Low P/E is a substyle of value investing style, implies stock is cheap.

B: XYZ Growth – High P/E is usually linked to the growth style.

C: XYZ Value – This is a contrarian style, which is a substyle of value investing.

D: XYZ Small Cap – Focuses on stocks with very low market capitalizations.

E: XYZ Energy – Energy market oriented, specialized in the energy sector.

F: XYZ: Commodity – Commodity market oriented, specialized in agriculture firms.

### Examiner Report

The candidates performed brilliantly on this section. Most candidates correctly identified all six appropriate benchmarks, although some candidates lost credit for not providing additional justification for their recommendation.

## Part c (1.5 points)

Analyze whether it is worth hiring manager C compared to index investing.

### Explanation

In order to solve this problem, we should calculate the true information ratio = (true active return)/(true active risk).

True Active Return = 10%-9%= 1%

Misfit Active Return = 9%-8% = 1%

Misfit Active Risk = 2%

True Active Risk = sqrt(5%^2 – 2%^2) = 4.58%

True Information Ratio = 1%/4.58% = .218

Because Manager C has a positive true active return and true information ratio, he is adding value and we should hire them.

### Examiner Report

The candidates performed poorly on this section. Very few candidates calculated true active risk, true active return, or the true information ratio. While correctly calculating the true information ratio should have led candidates to recommend hiring manager C, partial credit was awarded to candidates who provided any recommendation and justified their answer in the context of added return vs added risk. Additionally, candidates were not penalized for using an information ratio formula that was based on the formula used in part (a).
