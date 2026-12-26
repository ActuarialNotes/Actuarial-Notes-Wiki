---
id: "gh301-ghdpa-2021s-q2"
exam: "Exam GH-301"
originally_exam: "Exam GHDPA"
topic: "Provider Reimbursement"
learning_objective: "Provider Contracting and Reimbursement"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Provider+Reimbursement
  - Concepts/Diagnosis-Related+Group
  - Concepts/Provider+Contracting
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:8fedebc3d8c52e11dac09b125536b705005bfdddf0281f141c4d09f941327897
  sources:
    - "SOA GH 301 Curated Past Exam Questions, pp. 12-15, sha256:61ea7f8d58290f2f280dbd96ab1e0d09425142593615e51b37aa6158fd6d54fc — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-301-questions.pdf"
    - "SOA GH 301 Curated Past Exam Solutions, pp. 17-20, sha256:f8ed5ce5ff882414ca8abd0e350cf3509853d6a6dc9bea62818699d10e9d5ef1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-301-solutions.pdf"
    - "SOA GH 301 curated questions workbook, tabs LO1 Q5 and A5, sha256:55c73e42b342bbceb1f124e2d76bf657dd4a7129d30f169f037e0ee8b1cbcf3f — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-301-excel.xlsx"
    - "SOA GH 301 Syllabus, Nov 2026/Mar 2027/Jul 2027, learning outcomes, sha256:2b82384993b1cb676fe74d312b7fcf5fd309d063ae2bd1366085014fe87dcdbd — https://www.soa.org/globalassets/assets/files/edu/2026/gh-301/2026-2027-gh-301-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-301/gh301-ghdpa-2021s-q2.md
---

## Part a (2 points)

Describe the utilization, technical, insurance, and performance risks for each of the following provider payment models:

(i) Fee-for-service

(ii) Global capitation

(iii) Case rates

### Explanation

**Fee for service:**

1. Utilization - For most services, the provider's profit increases as utilization increases. (Exceptions do exist, e.g. low Medicare reimbursements).

2. Technical - FFS has low technical risk because it is easy to implement and monitor.

3. Insurance - Providers have very low insurance risk since they are not focused on population health.

4. Performance - Risk is possible if nonspecific codes are not properly monitored. May be quality of care risk for the patient and the insurer, but not the provider.

**Global Capitalization:**

1. Utilization - Generally the opposite of FFS. The provider's profit will increase as utilization decreases.

2. Technical - Very high risk due to the complex nature of reimbursement. An organization typically receives one fee for all services provided which then must be allocated to the individual providers.

3. Insurance - All of the insurance risk from FFS is transferred to the provider. Provider is at risk if patients need more care than expected when setting capitation rate.

4. Performance - Provider is at high risk since it takes on all financial responsibility for patient care and services.

**Case Rates:**

1. Utilization - For admission rates, similar to FFS. Provider has incentive to reduce length of stay since they don't receive additional reimbursement for longer admissions.

2. Technical - Risk is relatively low due to the number of available payment models/tools.

3. Insurance - Provider is at risk for longer lengths of stay and outlier patients, but not for number of admissions.

4. Performance - Discharging patients too early to save money may result in readmissions which carry penalties under Medicare.

### Examiner Report

Many candidates correctly described the payment models, but some misunderstood the performance risk component.

## Part b (2 points)

You are an actuary for GHI Insurance. You are given for 2020:

- GHI's provider network includes Hospital A and Hospital B
- GHI's enrollment is 5,000 members
- Hospital A receives a capitation payment of \$2 PMPM for each of GHI's members
- Hospital B is paid 65% of billed charges
- Claims for Hospital B:

| Claim | DRG | DRG Description | DRG Weight | Service | Days | Units | Billed Amount |
|---|---|---|---|---|---|---|---|
| 1 | 795 | Normal Newborn | 0.157 | Delivery Room | 2 | 1 | \$5,000 |
| 1 | 795 | Normal Newborn | 0.157 | Laboratory | 2 | 3 | \$200 |
| 1 | 795 | Normal Newborn | 0.157 | Pharmacy | 2 | 60 | \$1,500 |
| 2 | 787 | C Section | 1.053 | Delivery Room | 4 | 1 | \$6,000 |
| 2 | 787 | C Section | 1.053 | Pharmacy | 4 | 300 | \$3,000 |
| 3 | 794 | Neonate w/ complications | 1.164 | Cardiology | 11 | 4 | \$1,000 |
| 3 | 794 | Neonate w/ complications | 1.164 | Pharmacy | 11 | 350 | \$7,000 |
| 3 | 794 | Neonate w/ complications | 1.164 | X-Ray | 11 | 8 | \$800 |
| 3 | 794 | Neonate w/ complications | 1.164 | Delivery Room | 11 | 1 | \$5,000 |

Calculate:

(i) Hospital A's 2020 reimbursement

(ii) Hospital B's 2020 reimbursement under the discount arrangement

(iii) Hospital B's reimbursement under a proposed case rate equal to \$4,500 per birth

Show your work.

### Explanation

(i) 2020 Capitation = membership \* PMPM \* months

2020 Capitation = 5000 members \* \$2.00 PMPM \* 12 months = \$120,000

(ii) Allowed amount = Billed Amount \* % Billed Charges

| Billed Amount | % Billed | Allowed Amount |
|---|---|---|
| \$5,000 | 65% | \$3,250 |
| \$200 | 65% | \$130 |
| \$1,500 | 65% | \$975 |
| \$6,000 | 65% | \$3,900 |
| \$3,000 | 65% | \$1,950 |
| \$1,000 | 65% | \$650 |
| \$7,000 | 65% | \$4,550 |
| \$800 | 65% | \$520 |
| \$5,000 | 65% | \$3,250 |
| Total | | \$19,175 |

(iii) Allowed Amount = # cases \* cost per case

Allowed Amount = 3 cases \* \$4,500 per case = \$13,500

### Examiner Report

For part (i), some candidates failed to multiply the monthly capitation rate by 12. For part (ii), some candidates multiplied by 1 minus the % of billed charges rather than the % of billed charges. For part (iii), some candidates did not recognize the claim data represented three deliveries.

## Part c (2 points)

GHI and Hospital B agree to adopt a DRG-based reimbursement structure for 2021.

- Hospital B will be paid an amount equal to the DRG base rate times the DRG weight.
- GHI and Hospital B are negotiating the DRG base rate.

Calculate the DRG base rate such that GHI is reimbursed a total of \$20,000 for the above claims. Show your work.

### Explanation

Total Allowed = sum (DRG Base Rate \* DRG Weight) across all three claims

\$20,000 = (Base Rate \* 0.157) + (Base Rate \* 1.053) + (Base Rate \* 1.164)

\$20,000 = 2.374 \* Base Rate

Base Rate = \$8,425

### Examiner Report

Some candidates did not recognize the claim data represented three deliveries and incorrectly added all DRG weights within the table. Other candidates did not understand that the base rate multiplied by the DRG weight results in the payment to the provider.

## Part d (1 point)

Hospital B's final offer is a DRG base rate of \$9,000. GHI projects healthcare cost trend to be 5% per year over the next five years.

List questions GHI should consider before finalizing the contract with Hospital B.

### Explanation

What types of unintended behaviors may occur due to incentives created by the payment model, and how may they jeopardize anticipated savings?

What other factors would jeopardize achievement of the forecasted results?

How will results achieved during the model test be replicated?

Will the structure and the dimensions of the payment model change over time?

Will there be a phased-in approach?

How will the payment model promote continuous improvement of the service delivery model and adapt accordingly?

How will the proposal impact GHI's utilization, technical, insurance, and performance risks?

Does the proposal make financial sense for both parties?

Are there any other payment models that would be more appropriate to consider?

### Examiner Report

Most candidates performed well. The question was looking for the items below, but some candidates listed considerations in contracting bundled payments – credit was given for those as well. Credit was also given for relevant questions not listed in this model solution.

## Part e (2 points)

Propose a counter-offer to Hospital B. Justify your response.

### Explanation

I recommend a counter offer of \$8,481. Under DRG-based reimbursement, this would result in a total payment to Hospital B of \$20,134, which is 5% higher than Hospital B's current reimbursement of \$19,175. The base rate will continue to increase each year at 4%, beating GHI's projected healthcare cost trend and allows Hospital B to achieve efficiencies to profit. The offer will also include a stop loss threshold for catastrophic claims to make it more likely Hospital B will accept the lower base rate offer. The stop loss provision will offer Hospital B protection against insurance risk from longer, more intense patients.

### Examiner Report

Although GHI and Hospital B agreed to adopt a DRG-based reimbursement structure for 2021, some candidates proposed counter-offers with unrelated payment models or misunderstood the DRG-based reimbursement methodology. Several candidates provided a counter-offer from Hospital B's perspective instead of GHI – deductions were made in this scenario. Candidates receiving full credit provided multiple justifications for their proposal.
