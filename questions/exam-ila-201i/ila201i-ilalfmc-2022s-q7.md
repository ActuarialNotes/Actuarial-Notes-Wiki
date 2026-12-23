---
id: "ila201i-ilalfmc-2022s-q7"
exam: "Exam ILA-201I"
originally_exam: "Exam ILALFMC"
topic: "IFRS 17"
learning_objective: "International Financial Reporting Requirements"
difficulty: hard
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/IFRS+17
  - Concepts/Life+Insurance
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:78a678e1ffed8c607ec457f0c6c7b69b342dc78f0a8e8dad12f16e3205dab8e2
  sources:
    - "SOA, ILA 201-I curated past exam questions, PDF pp. 70–72, sha256:e3392b55d90377e255acd1dbfcd57bdcae019935edf7a7499f66c87aee0684d4 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf"
    - "SOA, ILA 201-I curated past exam solutions, PDF pp. 125–128, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf"
    - "SOA, ILA 201-I curated past exam workbook, tabs S22 Q7(b) Question, sha256:0c39c5e6b5ebc8297c3e4ca8414d43f1d4df1a32cc141ce46104d51d58e6cce4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201i/ila201i-ilalfmc-2022s-q7.md
---

Company DEF sells a mix of 10-year term (T10) and whole life (WL) products. The T10 products can be renewed at guaranteed premium rates at the option of the policyholder. You are the actuary in charge of converting the modeling of reserves under CALM to IFRS 17. All policies were issued on the same date, at the start of Year 1. After inputting the assumptions into the modeling system, the following output is produced by the valuation system.

| | T10 | Whole Life |
|---|---|---|
| PV of premiums | 13,000,000 | 14,000,000 |
| PV of benefits | 11,000,000 | 8,000,000 |
| PV of directly attributable maintenance expenses | 700,000 | 1,200,000 |
| Directly attributable acquisition expenses | 1,200,000 | 1,700,000 |
| Risk Adjustment | 1,000,000 | 1,600,000 |

| Year | T10 Coverage Units | Whole Life Coverage Units |
|---|---|---|
| 1 | 20,000,000 | 5,000,000 |
| 2 | 19,000,000 | 4,800,000 |
| 3 | 18,000,000 | 4,600,000 |
| 4 | 17,000,000 | 4,500,000 |
| 5 | 16,000,000 | 4,400,000 |
| Total over Coverage Period | 250,000,000 | 100,000,000 |

## Part a (2 points)

Explain how the following IFRS 4 items would change under IFRS 17 for the T10 product

(i) Classification of contracts

(ii) Term of the Liability

(iii) Determination of contract cashflows, including items included or excluded

### Explanation

(i) The classification of these term products are not expected to change. These products are still expected to be insurance contracts under IFRS17 as there is significant mortality risk.

(ii) The contract boundary for T10 under IFRS-17 would extend for the full term of the contract including renewal periods since the option to renew and the renewal premiums are guaranteed. Under IFRS17, there is no bias towards conservatism; so in this case the contract boundary would take into account the right of the policyholder to extend the contract.

Under IFRS4, the current CIA standards require the actuary to be conservative, so future renewals would only be included if the resulting liability is larger. So the term of the liability could only be 10 years, or could be more depending on whether the renewals increase the reserves or not.

(iii) Cashflows under IFRS17 should be estimated using the probability weighted mean of the full range of possible outcomes whereas IFRS4 uses best estimate cashflows

Under IFRS4, estimates of cashflows should consider all policy related tax cashflows including income taxes. Under IFRS17, IIT and premium taxes are included in the cashflows, while income taxes are excluded

Policy maintenance expenses are included in both IFRS4 and IFRS17, although IFRS17 restricts the expense to those "directly attributable" to the portfolio

Acquisition expenses that are directly attributable to the portfolio are required to be included in the initial insurance contract valuation for IFRS17.

### Examiner Report

This question tested the candidates' knowledge of IFRS 17.

Candidates had to distinguish the differences between classification, term of liability and setting assumptions for cashflows under IFRS4 vs IFRS17.

For part (i), candidates generally explained how the contracts are grouped instead of the classification.

Candidates generally did well on part (ii). Some candidates were able to explain the difference in general. However, they did not mention how the difference applied to the T10 product specifically.

For part (iii), candidates were generally able to point out IFRS17 restricts the expense to directly attributable portfolio, but not many candidates were able to point out the acquisition expense are required to be included. Some candidates were able to correctly list out whether IIT, premium taxes and income taxes need to be included. Few candidates mentioned that cashflows under IFRS17 should be estimated using probability weighted mean of the full range of possible outcomes whereas IFRS4 uses best estimate cashflows.

## Part b (4 points)

(i) (2 points) Calculate the total opening CSM for the portfolio containing both the T10 and whole life products.

(ii) (2 points) The insurance company updated the mortality assumption for years starting in year 2, which resulted in an increase in the best estimate liability of 1,000,000 for the T10 block, and a decrease in the best estimate liability of 1,100,000 for the whole life block.

Calculate the CSM at the end of years 1 and 2 assuming a 0% interest rate.

### Explanation

(i) CSM at initial recognition is the best estimate present value of all cashflows less risk adjustment, floored at 0.

CSM = MAX ( PV(premiums) - PV(benefits) - PV(maintenance) - acquisition expenses - risk adjustment, 0)

T10:

13,000,000 - 11,000,000 - 700,000 - 1,200,000 - 1,000,000 = (900,000) As the CSM cannot be negative, the CSM at inception for the T10 block is 0.

Whole Life:

14,000,000 - 8,000,000 - 1,200,000 - 1,700,000 - 1,600,000 = 1,500,000. The CSM at inception is 1,500,000

(ii) CSM Time 1 = MAX(CSM Time 0\* (1 - (Year 1 CU / Remaining Lifetime CU)),0)

CSM Time 2 = MAX((CSM Time 1 + chg in b.e. liab) \* (1 - (Year 2 CU / Remaining Lifetime CU)),0)

Term 10:

CSM Time 1 = -900,000\* (1 - (20,000/250,000))= (828,000), floor at 0, CSM Time 1 = 0

CSM Time 2 = (-828,000 – 1,000,000)\*(1 – 19,000/230,000) = -1,676,991, floor at 0,

CSM Time 2 = 0

Whole Life:

CSM Time 1 = 1,500,000\*(1 – (5,000/100,000)) = 1,425,000

CSM Time 2 = (1,425,000 + 1,100,000)\*(1 – (4,8000/95,000)) = 2,397,421

### Examiner Report

For part (i), candidates were generally able to calculate the CSM/LC for T10 and whole life separately. Some candidates calculated the CSM/LC by combining T10 and whole life, receiving partial credit.

For part (ii), partial credit was received if candidates calculated T10 and whole life in one combined group.
