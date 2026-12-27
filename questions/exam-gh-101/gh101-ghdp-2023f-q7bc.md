---
id: "gh101-ghdp-2023f-q7bc"
exam: "Exam GH-101"
originally_exam: "Exam GHDP"
topic: "Health Risk Adjustment"
learning_objective: "Underwriting and Funding"
difficulty: medium
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Health+Risk+Adjustment
  - Concepts/Actuarial+Standards+of+Practice
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:21566dbe7a6090336fb89f338d56b87585ef3c79658eb889d5f8d3d76cf83c8a
  sources:
    - "SOA Exam GH 101 curated past questions, GHDP, Fall 2023, Q7bc, p. 89, sha256:b5769683e5b51910b80dc11b23586172f7f507685e3016632522ace4fa8e576d — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-101-questions.pdf"
    - "SOA Exam GH 101 curated past solutions, GHDP, Fall 2023, Q7bc, pp. 117-118, sha256:93bceb9a7eb1200c5237bcffeb38e279af049d1f48f2c31d6557cb861815edbc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-solutions.pdf"
    - "SOA Exam GH 101 curated workbook, tabs LO3 Q14 and LO3 A14, sha256:39b273826fe54460ffbe3c3a761d942e643cea38e3a9432d3991d254edb53db0 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-101-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-101/gh101-ghdp-2023f-q7bc.md
---

You are a government actuary working on health risk adjustment for ACA plans.

You are developing a new risk classification model to calculate ACA risk transfer payments.

## Part b (2 points)

Describe considerations under ASOP 12 for:

(i) Establishing risk classes

(ii) Testing the risk classification system

### Explanation

(i) Intended Use – The actuary should select a risk classification system that is appropriate for the intended use. Different sets of risk classes may be appropriate for different purposes. For example, when setting reserves for an insurance coverage, the actuary may choose to subdivide or combine some of the risk classes used as a basis for rates.

Actuarial Considerations – When establishing risk classes, the actuary should consider the following, which are often interrelated:

a. Adverse Selection

b. Credibility

c. Practicality

Other Considerations – When establishing risk classes, the actuary should (a) comply with applicable law; (b) consider industry practices for that type of financial or personal security system as known to the actuary; and (c) consider limitations created by business practices of the financial or personal security system as known to the actuary.

Reasonableness of Results – When establishing risk classes, the actuary should consider the reasonableness of the results that proceed from the intended use of the risk classes (for example, the consistency of the patterns of rates, values, or factors among risk classes).

(ii) Testing the Risk Classification System – Upon the establishment of the risk classification system and upon subsequent review, the actuary should, if appropriate, test the long-term viability of the financial or personal security system.

Effect of Adverse Selection – Adverse selection can potentially threaten the long-term viability of a financial or personal security system. The actuary should assess the potential effects of adverse selection that may result or have resulted from the design or implementation of the risk classification system.

Risk Classes Used for Testing – The actuary should consider using a different set of risk classes for testing long-term viability than was used as the basis for determining the assigned values if this is likely to improve the meaningfulness of the tests.

Reliance on Data or Other Information Supplied by Others – When relying on data or other information supplied by others, the actuary should refer to ASOP No. 23, Data Quality, for guidance.

Effect of Changes – If the risk classification system has changed, or if business or industry practices have changed, the actuary should consider testing the effects of such changes in accordance with the guidance of this standard.

Quantitative Analyses – Depending on the purpose, nature, and scope of the assignment, the actuary should consider performing quantitative analyses of the impact of the following to the extent they are generally known and reasonably available to the actuary.

Documentation – The actuary should document the assumptions and methodologies used in designing, reviewing, or changing a risk classification system in compliance with the requirements of ASOP No. 41, Actuarial Communications.

### Examiner Report

Many candidates were able to describe considerations for establishing risk classes, however few candidates adequately described considerations for testing the risk classification system.

## Part c (2 points)

Your new model produces the following average monthly claim costs:

- Low Risk members cost \$150
- Average Risk members cost \$300
- High Risk members cost \$600

You are given the number of enrollees in ACA-compliant plans by risk category and insurer for the 20X1 plan year:

| | Low Risk | Average Risk | High Risk |
|---|---|---|---|
| Insurer A | 500 | 700 | 50 |
| Insurer B | 100 | 300 | 150 |
| Insurer C | 700 | 200 | 400 |
| Insurer D | 800 | 100 | 400 |

Calculate each insurer's relative risk factor. Show your work.

### Explanation

| Insurer | Low Risk Members | Average Risk Members | High Risk Members | Weighted Average Claim Cost | Relative Risk Factor |
|---|---|---|---|---|---|
| Insurer A | 500 | 700 | 50 | \$252.00 | 0.850 |
| Insurer B | 100 | 300 | 150 | \$354.55 | 1.195 |
| Insurer C | 700 | 200 | 400 | \$311.54 | 1.050 |
| Insurer D | 800 | 100 | 400 | \$300.00 | 1.011 |
| Market | 2,100 | 1,300 | 1,000 | \$296.59 | 1.000 |

### Examiner Report

Many candidates received full credit. Candidates receiving partial credit tended to miscalculate the market average.

Weighted average claim cost = ([Low Risk Member Count] x \$150 + [Average Risk Member Count] x \$300 + [High Risk Member Count] x \$600) / ([Low Risk Member Count] + [Average Risk Member Count] + [High Risk Member Count])

Relative Risk Factor = Insurer weighted average claim cost / Market weighted average claim cost
