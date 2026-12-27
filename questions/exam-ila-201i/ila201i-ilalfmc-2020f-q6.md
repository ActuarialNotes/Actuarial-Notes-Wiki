---
id: "ila201i-ilalfmc-2020f-q6"
exam: "Exam ILA-201I"
originally_exam: "Exam ILALFMC"
topic: "IFRS 17"
learning_objective: "International Financial Reporting Requirements"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/IFRS+17
  - Concepts/Life+Insurance
points: 12
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:23a9aafc5c370bd0b444128e73c2346d247d24e5f6094a075cd3e6bd3b01ee65
  sources:
    - "SOA, ILA 201-I curated past exam questions, PDF pp. 13–14, sha256:e3392b55d90377e255acd1dbfcd57bdcae019935edf7a7499f66c87aee0684d4 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201i-questions.pdf"
    - "SOA, ILA 201-I curated past exam solutions, PDF pp. 21–25, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf"
    - "SOA, ILA 201-I curated past exam workbook, tabs F20 Q6 Question, sha256:0c39c5e6b5ebc8297c3e4ca8414d43f1d4df1a32cc141ce46104d51d58e6cce4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201i/ila201i-ilalfmc-2020f-q6.md
---

## Part a (7 points)

You are given the following information about groups of insurance contracts that were issued in prior years:

| | | Impact of Current Year Assumption Changes on the Fulfilment Cash Flows | | |
|---|---|---|---|---|
| IFRS 17 Group | CSM at beginning of current year | Mortality | Lapse | Discount Rates |
| A | 50,000 | 25,000 | (4,000) | 8,000 |
| B | 10,000 | 15,000 | (2,000) | 6,000 |

| | Interest Rate for Current Year | | | Coverage Units | |
|---|---|---|---|---|---|
| IFRS 17 Group | At Current Period Start | At Current Period End | At Initial Recognition | Current Service | Future Service |
| A | 4.2% | 4.0% | 5.0% | 5,000,000 | 60,000,000 |
| B | 4.2% | 4.0% | 4.5% | 3,000,000 | 50,000,000 |

The IFRS 17 general measurement approach is used for this block of business.

Calculate the CSM for each of Groups A and B at the end of the current year. Show all work, including writing out relevant formulas used in any calculations.

### Explanation

EOY CSM = BOY CSM + New contracts added to the group + Interest Accreted on the CSM +/- Changes to the FCF relating to future coverage due to Non-Financial Assumptions - Amortization of the CSM

The CSM must be calculated separately for each group.

There are no new contracts provided in the question, so this step is ignored in the CSM Reconciliation below.

| | IFRS17 Group A | IFRS17 Group B | Comments regarding the components |
|---|---|---|---|
| BOY CSM | 50,000 | 10,000 | |
| Interest Accreted = locked-in interest rate \* BOY CSM | 2500 | 450 | Assuming the General Model approach is used, interest is accreted based on the locked-in rate at initial recognition |
| Changes Related to Non- Financial Assumptions = - (impact of mortality + impact of lapse) | -21,000 | -13,000 | Discount rate change is a financial assumption, and does not affect the CSM. For the changes related to future FCF due to non-financial assumptions, since the net change in the liability is positive, it reduces the CSM |
| CSM Before Amortization (Sum of above 3 rows, floored at 0) | 31,500 | 0 | CSM cannot be negative, so is floored at 0. |
| CSM Amortization Rate = By Group: Current Service/(Current Service + Future Service) | 7.692% | 5.660% | This rate is based on coverage units, and is the ratio of current services/( the CSM before amortization was already 0, then there is no CSM to amortize for the period current + future services) |
| CSM Amortization = CSM Before Amortization \* CSM Amortization Rate by Group | 2423.08 | 0 | If CSM before amortization is already 0, then there is nothing to amortize for the period. |
| EOY CSM = CSM Before Amortization – CSM Amortization | 29,077 | 0 | Floored at 0, since CSM cannot be negative. |

### Examiner Report

This question tested the candidates' understanding of the contractual service margin in IFRS 17.

This part of the question tested the candidates' knowledge of calculating the CSM at subsequent measurement. Successful candidates demonstrated a clear understanding of the parts that make up CSM.

Candidates generally did well on this part of the question. Most candidates were able to identify all the components required in calculation of the CSM and recognize that CSM cannot be negative.

Common errors included (1) calculating the amortization rate incorrectly by taking only the current service coverage unit/future service coverage unit, and (2) calculating the CSM amortization amount prior to the interest accretion and changes in non-financial assumptions.

## Part b (5 points)

You are given the following information for a Single Premium 3-Year Term Life insurance product:

| | |
|---|---|
| Face Amount: | 100,000 |
| Single Premium: | 1,000 |
| Annual Expected Mortality Rate | 0.1% |
| Annual Expected Lapse Rate | 5.0% |
| Risk Free Rate | 0.4% |
| Liquidity Adjustment | 0.1% |
| Asset Earned Rate | 1.5% |
| Risk Adjustment (as % of expected claims) | 20.0% |
| Annual Attributable Maintenance Expense | 75 |
| Attributable Acquisition Expense (excluding Commissions) | 200 |

Assume:

- The single premium is received at the start of year 1
- Acquisition expenses and commissions are incurred at the start of year 1
- Claims and maintenance expenses are incurred at the end of each year
- The IFRS 17 general measurement approach is used for this block of business.

Determine the maximum amount of commission that can be paid at time of issue without making this contract onerous at inception under the IFRS 17 standard. Show all work, including writing out relevant formulas used in any calculations.

### Explanation

Fulfillment cash flows = Best Estimate Liability + RA

= PV(Cash Outflows) - PV(Cash Inflows) + Risk Adjustment where the PV(Cash Outflows) will also include the time 0 commissions.

A contract that is onerous will have 0 CSM. Thus the maximum amount of commission that can be paid is the amount that will make the CSM = 0.

CSM = max(-(FCF + RA), 0), thus we need to make FCF + RA = 0.

| Coverage Units Reconciliation | Year 0 | Year 1 | Year 2 | Year 3 |
|---|---|---|---|---|
| BOY Coverage Units =BOY CU(t) = EOY CU(t-1) | | 100,000 | 94,900 | 90,060 |
| Deaths = 0.1% \* BOY CU(t) | | 100.00 | 94.90 | 90.06 |
| Lapses = 5% \* BOY CU(t) | | 5,000 | 4,745 | 4,503 |
| EOY Coverage Units = BOY CU – Deaths - Lapses | | 94,900 | 90,060 | 85,467 |
| Probability of Survival Pt = Pt-1\*(1-Q(death)t-Q(lapse)t) | 1 | 94.90% | 90.06% | 85.47% |
| E(Claims) = Deaths | | 100.00 | 94.90 | 90.06 |

| Maintenance Expenses\*\* =75\*BOY CU(t)/100,000 | | 75 | 71.175 | 67.545075 |
| Attributable Acqn Expenses (provided) | 200 | | | |
| Risk Adjustment (20% \* E(Claims) | | 20.00 | 18.98 | 18.01 |

\*\*Since the maintenance expenses are directly attributable, they should be weighted by the coverage units/probability of being alive at the end of each year.

Discount rate to use = risk free rate + liquidity adjustment = 0.4% + 0.1% = 0.5%. There is not enough information to use the top-down approach.

Calculating the present values of the above cash flows back to time 0, discounted at the 0.5% per year:

| | | |
|---|---|---|
| PV of Expected Claims | 282.18 | |
| (+) PV of Expenses | 411.64 | |
| (-) Premium | 1000 | |
| (=) PV (Cash Outflows - Cash Inflows) | (306.18) | |
| (+) PV (Risk Adjustment) | 56.44 | |
| CSM = max(0, - BEL + RA) | 249.74 | &lt;- The maximum amount that the commission can be is this amount, as anything larger would make the CSM negative |

Check (taking the components above to confirm that using the 249.74 commissions gets the CSM to \$0):

| PV of Expected Claims | 282.18 |
|---|---|
| (+) PV of Expenses | 411.64 |
| (+) Commissions (from above) | 249.74 |
| (-) Premium | 1,000.00 |
| (=) PV (Cash Outflows - Cash Inflows) | (56.44) |
| (+) PV (Risk Adjustment) | 56.44 |
| CSM = max(0, - BEL + RA) | 0.00 |

### Examiner Report

This part of the question tested the candidates' knowledge of the relationship between an onerous contract and its CSM. Successful candidates understood that CSM had to be non-negative, and that onerous contracts had no CSM. Candidates also had to calculate the best estimate liability and risk adjustment and when combined, know how they make up the CSM.

Common errors included the following:

- Not accounting for survivorship in the \$75 directly attributable maintenance expenses each year.
- Calculating the End of Year Coverage Units (survivorship) incorrectly.
- Applying the risk adjustment factor to the expenses instead of just the claims.
- Not including the directly attributable acquisition expense.
- Using the top down approach and calculating it as the asset earned rate less the liquidity adjustment.
- Only taking the first year's cash flows in calculating the CSM.
