---
id: "ila201i-ilalfmc-2020f-q10"
exam: "Exam ILA-201I"
originally_exam: "Exam ILALFMC"
topic: "Regulatory Capital"
learning_objective: "Capital Management"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Regulatory+Capital
  - Concepts/Mortality+Risk
points: 12
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:956a12db62e8362d07a70b4958fef8ba23add97fe6b1b178dc271a650876822d
  sources:
    - "SOA, ILA 201-I curated past exam questions, PDF pp. 22–24, sha256:e3392b55d90377e255acd1dbfcd57bdcae019935edf7a7499f66c87aee0684d4 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf"
    - "SOA, ILA 201-I curated past exam solutions, PDF pp. 41–44, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf"
    - "SOA, ILA 201-I curated past exam workbook, tabs F20 Q10 Question, sha256:0c39c5e6b5ebc8297c3e4ca8414d43f1d4df1a32cc141ce46104d51d58e6cce4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-excel.xlsx"
    - "OSFI, Life Insurance Capital Adequacy Test 2025, sections 1.1.5 (p. 6), 1.2 (p. 8) and 2.1, sha256:4953dacbdecc6e2b248447bfe65ebfef59788988c6cb02f905f12eabebd459f5 — https://www.osfi-bsif.gc.ca/sites/default/files/documents/2025-licat-guideline-ligne-directrice-tsav-en.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-ila-201i/ila201i-ilalfmc-2020f-q10.md
---

You are given the following for ABC Life:

| Net Tier 1 Capital | 22,000 |
|---|---|
| Net Tier 2 Capital | 8,000 |
| Surplus Allowance | 1,200 |
| Eligible Deposits | 700 |
| Credit Risk Component | 1,200 |
| Market Risk Component | 3,000 |
| Gross Written Premium in Past 12 Months | 5,000 |
| Business Volume Required Capital Factor for Direct Written Premiums | 2.50% |
| General Required Capital Factor for Credit, Insurance and Market Risk | 5.75% |
| Total Net Amount at Risk | 2,000,000 |
| Total Face Amount | 3,500,000 |
| Next Year's Expected Claims | 40,000 |
| Standard Deviation of Next Year's Projected Net Death Claims | 3,875 |
| Present Value (PV) of Best Estimate Cash Flows (CFs) | 20,000 |

| Change in PV of CFs for Each 10% Increase in Mortality Assumptions | 2,300 |
|---|---|
| Change in PV of CFs for Each 10% Reduction in Future Mortality Improvement Assumptions in the First 25 Years | 400 |
| PV of Shocked CFs with 1 per 1000 Increase in Deaths in the Year Following the Reporting Date | 22,500 |
| PV of Shocked CFs with +/-30% Change in Lapses in the First Year Following the Reporting Date | 20,500 |
| PV of Shocked CFs with +/-60% Change in Lapses in the First Year Following the Reporting Date | 21,300 |
| PV of Shocked CFs with Absolute 20% Increase in Lapses in the First Year Following the Reporting Date | 21,000 |

| Correlation Coefficient | Mortality Risk | Lapse Risk |
|---|---|---|
| Mortality Risk | 1 | 0.5 |
| Lapse Risk | 0.5 | 1 |

Assume:

- All business sold by ABC Life is non-par.
- There is no large increase in business volume.
- There is no reinsurance.
- The mortality risk component can be approximated by grossing up the shocked impact proportionally.

## Part a (10 points)

Calculate the following, with respect to LICAT:

(i) The total mortality risk capital requirement.

(ii) The lapse risk capital requirement.

(iii) The operational risk capital requirement.

(iv) The diversified risk capital requirement.

(v) The total insurance risk capital requirement.

Show all work, including writing out relevant formulas used in any calculations.

### Explanation

(i) Mortality Risk Requirement:

$$\sqrt{MVR^2+MCR^2}+MLR+MTR$$

$$\text{Mortality Volatility Risk (MVR)}=2.7\times A\times E/F$$

where A is the Deviation of the upcoming year's projected net death claims,

E is the Total net amount for risk for all policies,

F is the Total net face amount for all policies.

MVR = 2.7\*3,875\*2,000,000/3,500,000 = 5,979

Mortality Level Risk (MLR) is the difference between the present value of shocked cash flows and the present value of best estimate cash flows, determined separately for life and death supported business.

Shock factor = Min(25%, 11% + 20% \* volatility RC/next year's expected claims) =

MIN(25%,11%+20%\*5,979/40,000) = 14%

MLR = shock factor \* Change in PV of CFs for each 10% increase in mortality

assumptions/10% = 14%\*2,300/10% = 3,218

Mortality Trend Risk (MTR): The candidates need to identify this is a life supported product. For life supported product, the trend risk shock for life supported business is a permanent 75% decrease to the Best Estimate Assumption for mortality improvement for 25 years, followed by no mortality improvement (i.e., a 100% decrease) thereafter.

PV of CFs for 10% reduction in Future Mortality Improvement in the first 25 years: 400 MTR = 400/10%\*75% = 3,000

Mortality Catastrophe Risk (MCR): Shock is an absolute increase of 1 death per 1000 (in Canada) in year following the report date.

MCR = PV shocked CFs (1/1000) - PV BEL CF = 22,500 – 20,000 = 2,500

$$\text{Total Mortality Risk Requirement}=\sqrt{MVR^2+MCR^2}+MLR+MTR=12{,}698$$

(ii) Lapse Risk Requirement:

$$\sqrt{VR^2+CR^2}+LR+TR$$

Lapse Level and Trend (LR+TR) is calculated for level and trend risk combined. The combined shock is a permanent ±30% change in Best Estimate Assumptions for lapse rate at each age and duration.

LR + TR = 20,500 – 20,000 = 500

Lapse volatility (VR) shock maybe quantified as: PV of cash flows (lapse shocked at +/- 60% in first year) – PV of cash flows (lapse Shocked at +/-30% in first year),

VR = 21,300 – 20,500 = 800

Lapse catastrophe (CR) is an absolute increase of 20 percentage points in the Best Estimate Assumption for lapse for the first year.

CR = 21,000 – 20,000 = 1,000

$$\text{Total Lapse Risk Requirement}=\sqrt{VR^2+CR^2}+LR+TR=1{,}781$$

(iii) Operational Risk Requirement = Business volume required capital + Large increase in business volume required capital + General required capital

- Business volume required capital = 2.5% \* Direct written premium =

2.5%\*5,000 = 125

- Large increase in business volume required capital = 0
- General required capital = 2.5% \* ceded premium + 5.75% \* (credit

risk + insurance risk + market risk) = 5.75% \* (1,200 +3,000+14,478)

= 1,074

where Total insurance risk = 12,698 + 1,781 = 14,478 from part (i) and (ii) above.

Operational Risk Requirement = Business volume required capital + Large increase in business volume required capital + General required capital = 125 + 0 +1,074 = 1,199

(iv) Diversified (within risk) Insurance risk requirement:

$$\sqrt{\sum_{i,j=1}^{7}\rho_{ij}\times(IR_i-0.5\times LT_i)\times(IR_j-0.5\times LT_j)}+PC$$

Mortality -0.5\*(MLR+MTR) = 9,589

Lapse -0.5\*(MLR+MTR) = 1,531

| $\rho_{ij}$ | Mort | Lapse |
|---|---|---|
| Mort | 1 | 0.5 |
| Lapse | 0.5 | 1 |

Diversified Insurance risk requirement (I) = MAX (Diversified (within risk) Insurance risk requirement, highest insurance risk requirement – 0.5\*LT) = 10,438

(v) Total Insurance risk requirement:

$$D=\sqrt{A^2+A\times I+I^2}$$

A = market risk requirement + credit risk requirement = 4,200

D = 13,055.72

### Examiner Report

This question tested the candidates' knowledge of capital requirements.

This part of the question tested the candidates' understanding on the key risk components of LICAT. The question requires the candidates to show all work including writing out relevant formulas. Partial credit was received if the definition/formula for the risk components were correctly written out.

## Part b (2 points)

(i) Calculate the Core LICAT ratio.

(ii) Calculate the Total LICAT ratio.

(iii) Comment on the capital standing of this company.

Show all work, including writing out relevant formulas used in any calculations.

### Explanation

Base Solvency Buffer = 1.05 \* Total Capital Requirement = 1.05\*(Diversified total risk

requirement + Operational risk requirement) = 14,967.46

Available Capital = Tier 1 + Tier 2 = 30,000

(i) Core LICAT Ratio = (Tier 1 capital + 70% x (Surpluse

Allowance+Eligible Deposit))/Base Solvency Buffer = 156%

(ii) Total LICAT Ratio = (Available Capital + Surpluse Allowance + Eligible

Deposit)/Base Solvency Buffer = 213%

(iii) Insurers are required, at minimum, to maintain a Total LICAT Ratio of 90% and a Core LICAT Ratio of 55%. The regulator also requires a supervisory target of Total LICAT Ratio of 100% and Core LICAT Ratio at 70%. This company is of good capital standing.

> [!note] Editor's note
> This answer multiplies by a scalar of 1.05. The scalar in OSFI's LICAT 2025 guideline is 1.0. With it, the base solvency buffer is 14,254.72, the Core Ratio is 163.7% and the Total Ratio is 223.8%. The conclusion doesn't change.

### Examiner Report

For part (iii) candidates were expected to comment on the regulator's supervisory target and minimum targets for full credit.
