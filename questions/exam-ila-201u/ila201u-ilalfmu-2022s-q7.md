---
id: "ila201u-ilalfmu-2022s-q7"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "Commissioners Reserve Valuation Method"
learning_objective: "U.S. Financial Reporting Requirements"
difficulty: medium
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Commissioners+Reserve+Valuation+Method
  - Concepts/Deferred+Annuity
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:71c06421d9d1e75c1afb818f966b5c23f03252d8432b0682393440e442c4870c
  sources:
    - "ILA201U Questions, Spring 2022 LFMU Question 7, p.108-109, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf"
    - "ILA201U Solutions, Spring 2022 LFMU Question 7, p.159-161, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2022s-q7.md
---

You are given for a Single Premium Fixed Deferred Annuity:

| Item | Value and Units |
|---|---|
| Single Premium | 10,000 |
| Initial Guaranteed Interest Rate | 5% |
| Initial Guaranteed Rate Term | 4 years |
| Ultimate Guaranteed Minimum Interest Rate | 2% |
| Surrender Charge by policy year | 10%, 8%, 6%, 4%, 2% |
| Front-End Load (% of Premium) | 1.5% |
| Statutory Valuation Interest Rate | 3% |

Contract expires after 7th anniversary

## Part a (3 points)

Calculate the CARVM reserves, assuming the mortality rate is 0 and no partial withdrawals are available prior to contract maturity. Show your work.

### Explanation

**Account Value Rollforward:**

Front-End Load (% of Premium) is a one-time expense taken at time 0. The Account Value accumulate interest each year. The Initial Guaranteed Interest Rate is applied for the first 4 years. The Ultimate Guaranteed Minimum Interest Rate is applied afterwards.

**Cash Surrender Value:**

To calculate Cash Surrender Value, deduct Surrender Charge from Account Value. The Surrender charge deduction does not reduce the Account Value.

**CARVM Reserve:**

The Cash Surrender Value of each year is calculated until end of year 7. The Present Value is calculated with interest discounting and survivorship. Since mortality is assumed to be 0, the Statutory Valuation Interest Rate of 3% is used for discounting.

The final CARVM Reserve is the Max Present Value of Cash Surrender Value of all 7 years.

| Year | Premium | Load | Account Value | Interest | SC schedule | Cash Surrender Value | Stat Val Rate | Discounted Value | CARVM Reserve |
|---|---|---|---|---|---|---|---|---|---|
| 0 | 10000 | 1.5% | 9,850.00 | | | 9,850.00 | | 9,850.00 | 10,432.07 |
| 1 | | | 10,342.50 | 5% | 10% | 9,308.25 | 3% | 9,037.14 | |
| 2 | | | 10,859.63 | 5% | 8% | 9,990.86 | 3% | 9,417.34 | |
| 3 | | | 11,402.61 | 5% | 6% | 10,718.45 | 3% | 9,808.90 | |
| 4 | | | 11,972.74 | 5% | 4% | 11,493.83 | 3% | 10,212.12 | |
| 5 | | | 12,212.19 | 2% | 2% | 11,967.95 | 3% | 10,323.66 | |
| 6 | | | 12,456.44 | 2% | 0% | 12,456.44 | 3% | 10,432.07 | |
| 7 | | | 12,705.56 | 2% | 0% | 12,705.56 | 3% | 10,330.79 | |

### Examiner Report

This question tested the candidates' understanding of key components of CARVM reserve calculation.

Candidates generally did well on this part of the question. Common errors include using incorrect interest rate for interest accumulation in different periods; incorrect valuation interest rate for discounting of cash surrender value; and not adjusting for the front-end load.

## Part b (4 points)

The following additional features are being considered for the annuity product:

A. Policyholder can withdraw a certain portion of their account value each year without penalty

B. An annuitization option that can be exercised based on account value

C. A guaranteed death benefit that equals the account value

With respect to CARVM:

(i) Explain how each feature should be modeled.

(ii) Explain how incidence rates for each feature should be set.

### Explanation

All three rider benefits should be modelled for CARVM calculation. These benefit streams should be projected in each period and discounted by valuation interest rate and survivorship for the present value calculation.

**Benefit A:**

Partial withdrawal is an elective benefit. Since there is no penalty for withdrawal each year, the assumption that generates the most conservative CARVM reserve is 100%.

**Benefit B:**

Annuitization is an elective benefit. Incident rates of 0% and 100% should be tested. The incident rate chosen should generate the most conservative / highest CARVM reserve level.

**Benefit C:**

Guaranteed Death Benefit is a non-elective benefit. A prescribed mortality rate should be used.

### Examiner Report

Full credit was received by demonstrating an understanding of the characteristics of each benefit. Most candidates recognized that CARVM calculation looks for the most conservative assumption for incident rate for feature A and B, and assigns prescribed mortality rate for feature C. Candidates had to recognize that since there is no penalty for withdrawal, the most conservative assumption for benefit A is 100% incident rate. Candidates were expected to mention whether each benefit was elective or non-elective. Some candidates incorrectly referenced CSO, PBR, and VM-21 in their responses.

## Part c (3 points)

Critique the following statements about CARVM for fixed annuities:

A. The statutory valuation rate is set at the product level.

B. Non-elective benefits (other than mortality) where the contract holder may have a financial benefit not to report the claim should use an incidence rate of 0%.

C. Non-elective benefits are considered in a separate benefit stream.

D. For contracts where annuitization is guaranteed at current purchase rates, the basic reserve shall be no less than 93% of the amount used to purchase annuitization benefits at time of valuation.

### Explanation

**Statement A:**

False

The valuation rate is not only set at the product level; it is also set at the benefit level. Valuation rate varies based on product characteristics such as plan type and interest guaranteed period.

**Statement B:**

This statement is correct. CARVM assumes the most conservative reserve, and so should reflect the 0% interest rate.

**Statement C:**

False.

Non-elective benefits need to be considered in each integrated benefit stream.

**Statement D:**

This statement is correct.

> [!note] Editor's note
> In the answer to statement B, "0% interest rate" should be "0% incidence rate".

### Examiner Report

No credit was received for contradictory statements.
