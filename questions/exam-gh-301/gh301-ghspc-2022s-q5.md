---
id: "gh301-ghspc-2022s-q5"
exam: "Exam GH-301"
originally_exam: "Exam GHSPC"
topic: "Health Risk Adjustment"
learning_objective: "Healthcare Risk Adjustment"
difficulty: medium
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Health+Risk+Adjustment
  - Concepts/Medicaid
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:745a927483c71cb2390d8a0077b4b07d45b75f4d39af03de51b2870b479f7a27
  sources:
    - "SOA GH 301 Curated Past Exam Questions, pp. 88-90, sha256:61ea7f8d58290f2f280dbd96ab1e0d09425142593615e51b37aa6158fd6d54fc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-301-questions.pdf"
    - "SOA GH 301 Curated Past Exam Solutions, pp. 142-144, sha256:f8ed5ce5ff882414ca8abd0e350cf3509853d6a6dc9bea62818699d10e9d5ef1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-301-solutions.pdf"
    - "SOA GH 301 curated questions workbook, tabs LO3 Q7 and A7, sha256:55c73e42b342bbceb1f124e2d76bf657dd4a7129d30f169f037e0ee8b1cbcf3f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-301-excel.xlsx"
    - "SOA GH 301 Syllabus, Nov 2026/Mar 2027/Jul 2027, learning outcomes, sha256:2b82384993b1cb676fe74d312b7fcf5fd309d063ae2bd1366085014fe87dcdbd — https://www.soa.org/globalassets/assets/files/edu/2026/gh-301/2026-2027-gh-301-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-301/gh301-ghspc-2022s-q5.md
---

## Part a (2 points)

Identify notable changes in ACA Risk Adjustment over the life of the program.

### Explanation

- Annual Coefficient recalibrations to reflect more recent data
- Transition to a model assigning hierarchical condition categories (HCCs) through ICD10 codes (2015)
- Addition of duration factors reflecting the length of a member's enrollment with an issuer (2017)
- Addition of prescription drug classes (RxCs) to better account for claims costs for certain conditions (2018)
- Reduction of the statewide average premium by 14 percent to proxy issuer administrative costs and change transfers to a paid claims basis (2018)
- Addition of high-cost risk pool (HCRP) for members with annual paid claims over \$1M (2018)
- First adjustments from prior year risk adjustment data validation (RADV) audits (2018)
- Begin phase-in of External Data Gathering Environment (EDGE) data in coefficient calibration (2019)
- Update condition categories calibrated from data with ICD-10 codes

### Examiner Report

Most candidates were able to identify several notable changes in ACA Risk Adjustment over the life of the program. Candidates who were able to identify some of the changes, but not all, received partial credit.

## Part b (4 points)

You are an actuary for ABC Insurance Company, a Medicaid MCO in a single state. The state Medicaid agency has determined that it is going to retrospectively apply risk adjustment factors to the capitation payments from 10/01/2020 forward.

You are given the following:

| Temporary Assistance for Needy Families (TANF) | Cohort Weight | Condition (ERG) Factor | Age/Sex Factor | Imputed ERG Factor |
|---|---|---|---|---|
| ABC Insurance Company Long Cohort | 0.8200 | 0.3910 | 0.4000 | n/a |
| ABC Insurance Company Short Cohort | 0.1800 | n/a | 0.3500 | ? |
| All MCOs Long Cohort | 0.8069 | 0.4029 | 0.4029 | n/a |
| All MCOs Short Cohort | 0.1931 | n/a | 0.4022 | 0.4022 |

| ABC Insurance Company | TANF | SSI with Medicare | SSI without Medicare | Non-Medicaid |
|---|---|---|---|---|
| 10-01-20 Capitation Rate Per Member Per Month (PMPM) | \$100 | \$150 | \$700 | \$150 |
| Bid Risk Contingency PMPM | \$2 | \$3 | \$14 | \$10 |
| Bid Admin PMPM | \$8 | \$12 | \$56 | \$40 |
| Premium Tax PMPM | \$2 | \$3 | \$14 | \$10 |
| Risk Adjustment Factor | ? | 1.0134 | 1.0009 | 0.9974 |

- The long cohort consists of members with at least 6 months of eligibility during the experience period.
- The short cohort consists of members with less than 6 months of eligibility during the experience period.
- Members with less than six months of enrollment during the experience period are given a risk factor equal to 50% of their age/sex factor plus 50% of an adjusted plan factor, i.e. imputed ERG factor.
- The unadjusted capitation rate is 1.0.
- "Phase-in" weights the condition-based score and the unadjusted capitation rate 80%/20% for the year.
- Total average risk score for All MCOs is 0.4028.
- Budget neutrality adjustment is 1.0.

Calculate the risk adjusted capitation rates for ABC Insurance Company. Show your work.

### Explanation

Imputed ERG Factor for Short Cohort = 0.3910 ÷ 0.4000 × 0.3500 = 0.3421

Weighted Condition Factor = 0.5 × Age/Sex Factor + 0.5 × Imputed ERG = 0.5 × 0.35 + 0.5 × 0.3421 = 0.3461

Total Average Risk Score = 0.82 × 0.3910 + 0.18 × Short Cohort Weighted Condition Factor (0.3461) = 0.3829

Relative Risk Score = 0.3829 ÷ 0.4028 = 0.9506

Relative Risk Score with Phase-In: 0.8 × 0.9506 + 0.2 × 1.0000 = 0.9605

Risk Score Adjustment to Cap Rate = 0.9605 × 1.0 = 0.9605

Cap Rate to be risk-adjusted (TANF) = 100 – 2 – 8 – 2 = \$88

Cap Rate to be risk-adjusted (SSI w/ Medicare) = 150 – 3 – 12 – 3 = \$132

Cap Rate to be risk-adjusted (SSI w/out Medicare) = 700 – 14 – 56 – 14 = \$616

Cap Rate to be risk-adjusted (non-Medicaid) = 150 – 10 – 40 – 10 = \$90

Risk Adjusted Cap Rate (TANF) = 88 × 0.9605 = \$84.52

Risk Adjusted Cap Rate (SSI w/Medicare) = 132 × 1.0134 = \$133.77

Risk Adjusted Cap Rate (SSI w/out Medicare) = 616 × 1.0009 = \$616.55

Risk Adjusted Cap Rate (non-Medicaid) = 90 × 0.9974 = \$89.77

Risk Adjusted Premium Tax PMPM (TANF) = 2 × 0.9605 = \$1.92

Risk Adjusted Premium Tax PMPM (SSI w/Medicare) = 3 × 1.0134 = \$3.04

Risk Adjusted Premium Tax PMPM (SSI w/out Medicare) = 14 × 1.009 = \$14.01

Risk Adjusted Premium Tax PMPM (non-Medicaid) = 10 × 0.9974 = \$9.97

Risk Adjusted Capitation Rate (TANF) = 84.52 + 2 + 8 + 1.92 = \$96.45

Risk Adjusted Capitation Rate (SSI w/Medicare) = 133.77 + 3 + 12 + 3.04 = \$151.81

Risk Adjusted Capitation Rate (SSI w/out Medicare) = 616.55 + 14 + 56 + 14.01 = \$700.57

Risk Adjusted Capitation Rate (non-Medicaid) = 89.77 + 10 + 40 + 9.97 = \$149.74

> [!note] Editor's note
> The factor should read 1.0009, not 1.009. The result, $14 \times 1.0009 = \$14.01$, is right.

### Examiner Report

Most candidates were able to calculate the risk adjusted capitation rates. To receive full credit, candidates needed to calculate the risk adjusted capitation rates for TANF, SSI w/Medicare, SSI w/out Medicare, and non-Medicaid. Partial credit was given to candidates who were able to perform some of the following calculations, but were unable to correctly determine the final risk adjusted capitation rates.
