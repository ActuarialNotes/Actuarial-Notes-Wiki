---
id: "inv101-qfipm-2022s-q15"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Credit Risk Modeling"
learning_objective: "Credit Risk Management"
difficulty: medium
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Credit+Risk+Modeling
  - Concepts/Credit+Risk
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:49a4536f7f1d0f511e16d3ff8b24f6d5aa3288a90cf7fd039cf301e4238e7210
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 9, pp. 177-178, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 9, pp. 311-313, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2022s-q15.md
---

You are reviewing the credit risk of a portfolio of 1,000 corporate bonds from various companies, with a total value of \$1,000,000.

## Part a

State a formula defining the default loss random variable in terms of the exposure at default and recovery rate of each bond, giving definitions for each term in the formula.

### Explanation

$$L = \sum_{n=1}^{N} EAD_n \times (1 - RR_n) \times I_n$$

$EAD_n$ is the exposure at default of the n-th bond. It is the maximum amount that could be lost at default.

$RR_n$ is the recovery ratio of the n-th bond. It is the ratio of the amount recovered on default over the exposure at default.

$I_n$ is the indicator variable of default for the n-th bond, equals 1 if the n-th bond defaults and 0 if the n-th bond does not default.

### Examiner Report

This question tests the candidate's understanding of basic concepts of credit risk, and considerations when constructing credit risk models.

The candidates performed as expected on this section. To receive full credit, candidates needed to describe or give definition for each term in the formula.

## Part b

To start, you make some simplifying assumptions:

- the credit risks of the bonds are independent,
- each bond has a homogenous exposure of \$1000 and default probability of 2%, and
- the recovery rate is zero.

Calculate the variance of the default loss defined in part (a).

### Explanation

Var (# of defaults) = # of bonds \* probability of default \* (1 – probability of default)

Var (# of defaults) = 1000 \* 0.02 \* (1 – 0.02) = 19.6

Since the risks are independent, EAD = \$1000, and RR = 0%

Var (L) = Var [ 1000\*(1-0%) \* # of defaults ]

Var (L) = 1000^2 \* Var (# of defaults) = 19,600,000

### Examiner Report

The candidates performed above average on this section. Most of the candidates were able to show full calculation of the variance. The most common mistake candidates made was to not include the total number of bonds in the portfolio.

## Part c

You decide to calculate a VaR using a normal approximation to the binomial distribution.

Calculate the approximate 95th percentile VaR of the default loss.

### Explanation

For large number of investments N and small probability of default p, the default loss distribution can be approximated using the normal distribution.

E(default loss) = E(# of defaults) \* \$1000 = N \* p \* \$1000

E(default loss) = 1000 \* 0.02 \* \$1000 = \$20,000

Stdev(default loss) = Stdev(# of defaults) \* \$1000 = sqrt [ N \* p \* (1-p) ] \* \$1000

Stdev(default loss) = sqrt [ 1000 \* 0.02 \* 0.98 ] \* \$1000 = \$4427

VaR\_0.95 (default loss) = mean + z\_0.95 \* stdev = \$20,000 + 1.64 \* \$4427 = \$27,282

### Examiner Report

The candidates performed above average on this section. Most candidates were able to show full calculation. The most common mistake candidates made was to not include the total number of bonds in the portfolio.
