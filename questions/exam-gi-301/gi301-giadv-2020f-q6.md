---
id: "gi301-giadv-2020f-q6"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Risk Margin"
learning_objective: "Risk Margins for Unpaid Claims"
difficulty: medium
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Risk+Margin
  - Concepts/Internal+Systemic+Risk
  - Concepts/External+Systemic+Risk
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:148c31164af18a3f4776430603dcbd6baf4a0b906029e93210696212cc719f8b
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Fall 2020, Q6, p. 51, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Fall 2020, Q6, pp. 62-63, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab F20ADVQ6, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab F20ADVQ6, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2020f-q6.md
---

You are calculating a risk margin for outstanding claim liabilities as discussed in "A Framework for Assessing Risk Margins." There are two lines of business, motor and home.

There are two sources of systemic risk: internal risk and external risk.

## Part a (1 point)

Define each source.

### Explanation

Internal risk is the extent to which the adopted actuarial valuation approach is an imperfect representation of the real-life process. External risk is all risks that are outside the modeling process.

### Examiner Report

This question required the candidate to respond in Excel for parts (c) and (d). An example of a full credit solution for these parts is in the Excel solutions spreadsheet. The model solutions in this file for parts (c) and (d) are for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *F20ADVQ6*.

## Part b (1 point)

There are two sources of independent risk: parameter risk and process risk.

Define each source.

### Explanation

Parameter risk is the extent to which randomness prevents accurate selection of parameters. Process risk is the pure randomness associated with the insurance process.

## Part c (1.5 points)

You are provided the following information about the risks associated with these lines of business:

| | Motor | Home |
|---|---|---|
| Percentage of Liabilities | 60% | 40% |
| Independent Risk CoV | 8% | 5% |
| Internal Systemic Risk CoV | 4% | 7% |
| External Systemic Risk CoV | 4% | 3% |

The correlations between motor and home liabilities for each risk source are:

- Independent Risk: 0%
- Internal Systemic Risk: 50%
- External Systemic Risk: 30%

Calculate the coefficient of variation for each risk source for both lines combined.

### Explanation

The solution below uses the following abbreviations:

M = line of business Motor, H = line of business Home

CoV = coefficient of variation

$p_{x}$ = percentage of liabilities for line of business x

$\mathrm{IND}_{x}$ = independent risk CoV for line of business x

$\mathrm{ISR}_{x}$ = internal systemic risk CoV for line of business x

$\mathrm{ESR}_{x}$ = external systemic risk CoV for line of business x

$\rho _{IND(MH)}$ = correlation between motor and home liabilities for IND

$\rho _{ISR(MH)}$ = correlation between motor and home liabilities for ISR

$\rho _{ESR(MH)}$ = correlation between motor and home liabilities for ESR

IND CoV =

= [$p_{M}^{2}$ × $\mathrm{IND}_{M}^{2}$ + $p_{H}^{2}$ × $\mathrm{IND}_{H}^{2}$ + 2 × $p_{M}$ × $p_{H}$ × $\mathrm{IND}_{M}$ × $\mathrm{IND}_{H}$ × $\rho _{IND(MH)}$]${}^{0.5}$

= 5.200%

ISR CoV =

= [$p_{M}^{2}$ × $\mathrm{ISR}_{M}^{2}$ + $p_{H}^{2}$ × $\mathrm{ISR}_{H}^{2}$ + 2 × $p_{M}$ × $p_{H}$ × $\mathrm{ISR}_{M}$ × $\mathrm{ISR}_{H}$ × $\rho _{ISR(MH)}$]${}^{0.5}$

= 4.508%

ESR CoV =

= [$p_{M}^{2}$ × $\mathrm{ESR}_{M}^{2}$ + $p_{H}^{2}$ × $\mathrm{ESR}_{H}^{2}$ + 2 × $p_{M}$ × $p_{H}$ × $\mathrm{ESR}_{M}$ × $\mathrm{ESR}_{H}$ × $\rho _{ESR(MH)}$]${}^{0.5}$

= 2.988%

## Part d (0.5 points)

Calculate the consolidated coefficient of variation from the three sources of uncertainty. Assume independence between each of the sources of uncertainty.

### Explanation

Consolidated CoV = [IND $\mathrm{CoV}^{2}$ + ISR $\mathrm{CoV}^{2}$ + ESR $\mathrm{CoV}^{2}$]${}^{0.5}$ = 7.503%
