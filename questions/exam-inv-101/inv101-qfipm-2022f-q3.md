---
id: "inv101-qfipm-2022f-q3"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Performance Measurement"
learning_objective: "Portfolio Construction, Management, and Assessment"
difficulty: medium
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Performance+Measurement
  - Concepts/Active+Management
  - Concepts/Investment+Benchmark
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:f749f2aa699615f826e3fcf6623a24385d4cc80ec5eacdd243bdd750d5609786
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 19, pp. 102-104, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 19, pp. 168-169, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2022f-q3.md
---

Company ABC manages pension funds using a collection of several portfolios. Below is information about the equity portfolios under three different active managers. Index Y is a broad market index.

| Manager | Amount | Return | Total active risk with respect to Index Y | Misfit risk | Manager's orientation |
|---|---|---|---|---|---|
| A | 200 | 11% | 2% | 1% | Market |
| B | 100 | 14% | 3% | 2% | Value |
| C | 100 | 14% | 4% | 3% | Momentum |

In addition to the broad market index, there are two component indices associated with Y.

| Index | Return |
|---|---|
| Y | 10% |
| Y Value | 12% |
| Y Momentum | 13% |

Manager performance is evaluated based on the information ratio.

Recently, Company ABC has become concerned about the ability of its portfolios to meet future obligations in a shifting economic environment. Specifically, senior management has become concerned about the long-term performance of ABC's traditional equity-centric asset allocation approach as inflation and growth change.

## Part a

Assess the relative performance of the three managers A, B, and C.

### Explanation

Information Ratio = True Active Return / True Active Risk

Manager true active return = Manager return – Benchmark return

Benchmarks are based on manager orientation. Manager A uses Index Y. Manager B uses Index Y Value. Manager C uses Index Y Momentum.

Manager true active return calculations:

Manager A true active return = 11% - 10% = 1%

Manager B true active return = 14% - 12% = 2%

Manager C true active return = 14% - 13% = 1%

Total active risk = [(True active risk)^2 + (Misfit active risk)^2]^0.5

Solve the equation for true active risk.

True active risk = [(Total active risk)^2 - (Misfit active risk)^2]^0.5

True active risk calculations:

Manager A true active risk = [0.02^2 - (0.01)^2]^0.5 = 1.73%

Manager B true active risk = [0.03^2 - (0.02)^2]^0.5 = 2.24%

Manager C true active risk = [0.04^2 - (0.03)^2]^0.5 = 2.65%

Information ratio calculations:

Manager A Information Ratio = 1% / 1.73% = 0.58

Manager B Information Ratio = 2% / 2.24% = 0.89

Manager C Information Ratio = 1% / 2.65% = 0.38

Manager B is best performing due to highest information ratio, followed by a and c.

### Examiner Report

The question tests the evaluation and management of equity portfolios in a pension fund and asset allocation in a shifting economic environment.

The candidates performed above average on this section. Most candidates used the information ratio to evaluate manager performance. Most errors occurred in determining the correct return benchmark or the correct method to adjust for risk. To receive full credits, candidates needed to define the information ratio.
