---
id: "gi201-gifreu-2021f-q15"
exam: "Exam GI-201"
originally_exam: "Exam GIFREU"
topic: "Solvency II"
learning_objective: "Financial Health Measurement"
difficulty: medium
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Solvency+II
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:1dc5cd6ae3b2800d78ba572a5879de6bd1e1f272cb2e0178d476aba398394099
  sources:
    - "SOA GI 201 curated questions, October 7, 2026, GIFREU, 2021f, Q15, p. 19, sha256:ca11d2cf229ed4fb18b45a69f2e565374f02b6ef4290c2c5ea6863c4243f9254 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-201-questions.pdf"
    - "SOA GI 201 curated solutions, GIFREU, 2021f, Q15, p. 33, sha256:7fb890ecb893518499afbbbebc9906413df9e812704f416680b03f37fb07944f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-201-solutions.pdf"
    - "Commission Delegated Regulation (EU) 2015/35, Article 204, as at 31 December 2020, sha256:61d39d8b2a44951b9945c92878208ab6cece5b880d5e5da425df8dc4563c4de3 — https://www.legislation.gov.uk/eur/2015/35/article/204/2020-12-31/data.xml"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-201/gi201-gifreu-2021f-q15.md
---

Solvency II permits the use of either an internal capital model or the Solvency II standard formula approach for calculating the solvency capital requirement (SCR).

The Solvency II standard formula is the sum of the following three components:

I. Basic solvency capital requirement (BSCR)

II. Adjustment (ADJ)

III. SCR for operational risk (SCR-OR)

## Part a (1.5 points)

Describe the calculation of the BSCR component. You may provide this formulaically or in words.

### Explanation

$\mathrm{BSCR} = \mathrm{SCR}_{\mathrm{INT}} + \left[\sum\sum_{ij} \rho_{i,j} \, \mathrm{SCR}_{i} \, \mathrm{SCR}_{j}\right]^{0.5}$, where

- $\mathrm{SCR}_{i}$ is the SCR for risk component i
- $\rho _{i,j}$ is the tail correlation between risks i and j
- $\mathrm{SCR}_{\mathrm{INT}}$ is the SCR for intangible asset risk

### Examiner Report

This question tests a candidate's knowledge of the E.U. Solvency II standard formula solvency capital requirement

The model solution provides the solution formulaically.

## Part b (1 point)

Describe the purpose of the ADJ component.

### Explanation

It represents adjustments for the risk-absorbing effect of technical provisions and deferred taxes.

## Part c (1.5 points)

Describe the calculation of the SCR-OR component. You may provide this formulaically or in words.

### Explanation

SCR-OR is calculated as the minimum of the following two amounts:

1. 30% of the BSCR

2. Maximum of gross earned premiums and technical provisions

> [!note] Editor's note
> The amount compared with 30% of the BSCR is the larger of 3% of non-life earned premiums and 3% of non-life technical provisions, not the full amounts. The premium charge adds 3% of any premiums above 120% of the prior year's (Delegated Regulation (EU) 2015/35, Article 204).

### Examiner Report

The model solution provides the solution in words.
