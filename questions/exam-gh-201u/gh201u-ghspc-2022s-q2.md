---
id: "gh201u-ghspc-2022s-q2"
exam: "Exam GH-201U"
originally_exam: "Exam GHSPC"
topic: "Risk-Based Capital"
learning_objective: "Financial Statements"
difficulty: medium
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Risk-Based+Capital
  - Concepts/Regulatory+Capital
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:37017d8275efb4914b78b4f199eff76c9164d47a2bd2d41723a7b024978fee22
  sources:
    - "Exam GH 201-U curated past exam questions, pp. 106-107, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf"
    - "Exam GH 201-U curated past exam solutions, pp. 153-156, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf"
    - "Exam GH 201-U curated past exam workbook, tabs LO3 Q13 and A13, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-201u/gh201u-ghspc-2022s-q2.md
---

## Part a (3 points)

Describe business risk and its components as it relates to the Health Risk-Based Capital (RBC) formula.

### Explanation

The business risk category of the Health RBC formula includes several miscellaneous types of general business risks not included elsewhere:

- Administrative Expense Risk:
  - Administrative expenses for health insurance are subject to misestimation, just like claim expenses.
  - Assumptions regarding both claims and administrative expenses drive premium rates and thus impact plan performance, but the degree of misestimation for administrative expenses should be somewhat less.
  - Thus, the risk factors applied to administrative expenses are somewhat less than the factors applied to claims.
  - The weighted average risk factor varies between 4% and 7% of annual administrative expenses, dependent on premium volume.
  - ASC and ASO revenues, expenses, and commissions are excluded from the administrative expense risk and are discussed below.
- Risks from ASC/ASO Business:
  - Administrative services contract (ASC) and administrative services only (ASO) are both contracts where the health insurer agrees to provide administrative services for a third party, typically a large employer, that is at risk for medical expenses.
  - The NAIC defines the distinction between the two as follows: under an ASC contract, benefits are paid from the health insurer's bank account and the health insurer receives reimbursement from the third party, while under an ASO contract, benefits are paid from a bank account owned or funded by the third party.
  - Alternatively, benefits under an ASO contract could be paid from the health insurer's bank account, but only after the health insurer has received funds from the third party to cover the benefit payments.
  - Under both types of contracts, there is a risk that the insurer may misestimate the amount that it charges the customer for administrative services. For this reason, a risk factor of 2% is applied against the annual administrative expenses for ASC/ASO contracts.
  - Under an ASC contract only, there is some additional risk since the insurer is fronting the cash for the benefit payments. If the third party goes bankrupt, the health insurer might not be able to collect these amounts. Accordingly, there is a 1% additional risk factor applied to annual benefit payments administered under ASC contracts.
- Guaranty Fund Assessment Risk:
  - A 0.5% risk factor is applied against premiums that are subject to guaranty fund assessments, reflecting the risk that future assessments will be higher than expected.
- Excessive Growth Risk:
  - The RBC requirement for excessive growth only applies if a health insurer's underwriting RBC increases from one year to the next by more than the "safe harbor" level.
  - The safe harbor level is calculated as the current year underwriting revenue, divided by the prior year underwriting revenue, plus 10%. The excessive growth RBC requirement is 50% of growth in underwriting RBC beyond this safe harbor amount.
  - Since the safe harbor includes the growth in revenue, this is really not just an adjustment for excessive growth in the amount of business a health insurer has, as the adjustment would apply if a health insurer changes to a significantly more risky mix of business or provider reimbursement arrangements.

### Examiner Report

Most candidates performed well on parts (b) and (c) but struggled with parts (a) and (d).

Most candidates did not include enough detail to receive full points. Because the question asks the candidate to describe rather than only list the components of business risk, candidates needed to provide a description in order to receive full points.

## Part b (1 point)

(i) Define underwriting risk as it relates to the Health RBC formula.

(ii) Describe how underwriting risk is calculated.

(iii) State exceptions for why underwriting risk factors may differ across health insurance companies.

### Explanation

(i) Underwriting Risk reflects the risk of underestimating the cost of insurance or having inadequate premium rates in the future.

(ii) Underwriting risk is calculated separately for each health insurance product by applying a risk factor against some measure of the insurer's exposure. The exposure measure is usually either earned premium or incurred claims, measured on an annual basis and net of any ceded reinsurance.

(iii) In some cases the factors are tiered by size, implying that a large company achieves a lower average risk per exposure unit than a small company.

Some risk factors are adjusted in order to reflect the nature of the insurer's provider reimbursement contracts.

### Examiner Report

Most candidates performed well on this part of the question.

## Part c (2 points)

(i) Define the purpose of the Managed Care Risk Adjustment Factor.

(ii) Describe the categories used in the Managed Care Risk Adjustment Factor.

(iii) Describe how the Managed Care Risk Adjustment Factor is calculated.

### Explanation

(i) Reflect the fact that certain contractual reimbursement arrangements with providers lead to greater predictability of future claim levels, thus reducing the need for capital to support fluctuations in experience.

(ii) Category 0:

a. This is the default category and includes claims payments in the following categories:

- Fee-for-service
- Discounted fee for service
- Usual, customary, and reasonable (UCR) schedules
- Relative value scale (RVS)
- Stop loss payments by a health entity to its providers
- Retroactive payments to capitated providers or intermediaries whether by capitation or other payment method
- Capitation paid to providers or intermediaries that have retroactive payments for previous years

Category 1:

- This category includes payments made based on such contractual arrangements as provider fee schedules; hospital per diems or case rates; non-adjustable professional case and global rates; RVS where the payment base and RV factor are fixed contracts; and ambulatory payment classifications.
- The common element here is that there are contractual protections to the insurer regarding the level of allowed charges.

Category 2:

- This category includes payments that would normally fall under Category 0 or Category 1, but that also fall under the scope of a withhold or bonus arrangement with the provider.
- Category 2 is divided between providers reimbursed under a UCR schedule (Category 2a) and those reimbursed on a provider fee schedule (Category 2b).

Category 3:

- This category includes capitation payments, so long as those payments are contractually fixed (either as a percentage of premium or as a dollar amount per member) for a period of at least 12 months.
- Arrangements that include a provision for prospective revision within 12 months or for retroactive revisions do not qualify and are classified as Category 1 or 0, respectively.
- Also, capitated payments to intermediaries that are not subject to state regulation and do not file the Health RBC with the state are subject to special limitation: if payments by the intermediary exceed 5% of total payments, then the excess is reported as Category 0 instead of Category 3.

Category 4:

- This category applies primarily to a staff model HMO and includes non-contingent salaries to persons directly providing care and facility-related medical expenses generated within a health facility that is owned and operated by the health entity.
- Since staff model HMOs have the most alignment between the practicing provider and the risk-taking party, and also should benefit from a natural dampening of financial risk due to the providers' salary arrangements, Category 4 has the highest discount factor.

(iii) The insurer takes all of the claims paid over the previous twelve months and assigns those claims to one of five managed care categories.

The formula uses paid claims rather than incurred claims, in order to eliminate the risk of misestimated claim reserves, as well as due to the difficulty of estimating claim reserves by category.

### Examiner Report

Most candidates performed well on this part of the question.

## Part d (2 points)

You are given the following:

| Risk Category | Relative Risk (indexed to $H_{2}$ = 100) |
|---|---|
| $H_{1}$ | 40 |
| $H_{2}$ | 100 |
| $H_{3}$ | 25 |
| $H_{4}$ | 30 |

- There is no Insurance Affiliates and Miscellaneous Other Amounts

Calculate the required increase in risk to achieve an \$800 marginal impact of RBC after covariance to underwriting risk. Show your work.

### Explanation

RBC After Covariance Before Operational Risk = $H_{0} + \{H_{1}^{2} + H_{2}^{2} + H_{3}^{2} + H_{4}^{2}\}^{1/2}$

RBCAC Before Operational Risk = $0 + (40^{2} + 100^{2} + 25^{2} + 30^{2})^{1/2}$ = 115

The \$800 marginal impact is a multiplicative factor of 8 (800/100) on the RBC components added to the original component amount

H1: 40 + (40 \* 8) = \$360

H2: 100 + (100 \* 8) = \$900

H3: 25 + (25 \* 8) = \$225

H4: 30 + (30 \* 8) = \$270

RBCAC Before Operational Risk = $0 + (360^{2} + 900^{2} + 225^{2} + 270^{2})^{1/2}$ = \$1,031

Increase in RBC = \$1,031 – \$115 = \$916

### Examiner Report

Most candidates struggled on this part of the question. Credit was given whether candidates calculated the increase with or without operational risk.
