---
id: "gh201u-ghspc-2021s-q6"
exam: "Exam GH-201U"
originally_exam: "Exam GHSPC"
topic: "Risk-Based Capital"
learning_objective: "Financial Statements"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Risk-Based+Capital
  - Concepts/Regulatory+Capital
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:18d6b4216fdaaf12c5958e3ae92b5cdd68a4a2e84c46678489836735d104de13
  sources:
    - "Exam GH 201-U curated past exam questions, p. 105, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf"
    - "Exam GH 201-U curated past exam solutions, pp. 151-152, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf"
    - "Exam GH 201-U curated past exam workbook, tabs LO3 Q12 and A12, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-201u/gh201u-ghspc-2021s-q6.md
---

Your company sells a critical illness insurance policy with these options:

- \$60,000 benefit for an eligible-diagnosed critical illness during the 20-year term period; or
- Return of premium at the end of the 20-year period, if no benefit has been paid.

You are given the following information:

- $(H_{1})^{2} = 3.2(H_{2})^{2}$
- Current RBC ratio is 325%
- Cash RBC Factor is 0.003
- Bonds RBC Factor is 0.01, aligning with subclass NAIC 2
- Equities RBC Factor is 0.20, aligning with common stock

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx), tab *LO3 Q12*.

## Part a (4 points)

Calculate the RBC ratio if the company changes its asset portfolio from 100% cash to

(i) 85% cash/15% equities

(ii) 85% cash/15% bonds

### Explanation

(i) Old $H_{1}$ = (1.00 \* 0.003) \* Amount Invested = 0.003\* Amount invested

New $H_{1}$ = ((0.85 \* 0.003) + (0.15 \* 0.20)) \* Amount Invested = 0.03255 \* Amount Invested

New $H_{1}$ / Old $H_{1}$ = 0.03255 / 0.003 = 10.85

Old ACL RBC = 0.5 \* $(3.2 \times (H_{2})^{2} + (H_{2})^{2})^{1/2}$ = 1.025 \* $H_{2}$

New ACL RBC = 0.5 \* $(3.2 \times (10.85 \times H_{2})^{2} + (H_{2})^{2})^{1/2}$ = 9.72 \* $H_{2}$

New RBC Ratio = 325% \* (1.025 $H_{2}$ / 9.72 $H_{2}$) = 34.3%

Simplified Method:

New RBC Ratio = 325% \* 0.003 / 0.03255 = 29.95%

(ii) 85% Cash/15% Bonds

Old $H_{1}$ = (1.00 \* 0.003) \* Amount Invested = 0.003\* Amount invested

New $H_{1}$ = ((0.85 \* 0.003) + (0.15 \* 0.01)) \* Amount Invested = 0.00405 \* Amount Invested

New $H_{1}$ / Old $H_{1}$ = 0.00405 / 0.003 = 1.35

Old ACL RBC = 0.5 \* $(3.2 \times (H_{2})^{2} + (H_{2})^{2})^{1/2}$ = 1.025 \* $H_{2}$

New ACL RBC = 0.5 \* $(3.2 \times (1.35 \times H_{2})^{2} + (H_{2})^{2})^{1/2}$ = 1.307 \* $H_{2}$

New RBC Ratio = 325% \* (1.025 $H_{2}$ / 1.307 $H_{2}$) = 254.8%

Simplified Method:

New RBC Ratio = 325% \* 0.003 / 0.00405 = 240.74%

### Examiner Report

This problem is similar to Example H of the Group Health Specialty Study Note containing RBC calculation examples. Candidates that followed the spirit of methodology outlined in Example H and arrived at the correct answer were given full credit. Several candidates opted for the Simplified Methodology and were awarded partial credit for the less rigorous approach.

The model solution approach will solve for H1 and substitute changes to H1. The same answer can be achieved if solving for H2 instead.

## Part b (2 points)

Assess whether either of the asset portfolio changes in part (a) require regulatory action and if so, propose an alternative asset allocation that requires no regulatory action. Assume no changes to the types of assets in each portfolio. Show your work.

### Explanation

The portfolio in part A(i) has an RBC ratio of 34.3%. This is below the 70% threshold that triggers the Mandatory Control Level, so Yes, regulatory action is required.

The portfolio in part A(ii) has an RBC ratio of 254.8%. This is above the 200% threshold that triggers regulatory action.

The exact ratio for part A(i) to get an RBC ratio of 200% is 98.82% cash, 1.18% equities. However, since the question merely asked for "an alternative asset allocation that requires no regulatory action," any proposed mix of cash and equities that uses the correct formulas, identifies the threshold as being above 200%, and does generate an RBC ratio over 200% was given full credit.

### Examiner Report

Candidates received full credit if they used an incorrect answer from Part A to answer Part B, but correctly answered Part B. No credit was given if a candidate did not justify their response in Part B.

No credit was given for suggesting a portfolio of 100% cash. Partial credit was given to candidates who used the simplified method to come up with a mix of 99.05% cash and 0.95% equities.
