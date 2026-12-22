---
id: "cp321-ghvru-2024s-q8"
exam: "Exam CP-321"
originally_exam: "Exam GHVRU"
topic: "Retiree Health Care"
learning_objective: "Retiree Group Benefits"
difficulty: hard
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Retiree+Health+Care
  - Concepts/Retiree+Group+Benefits
  - Concepts/Plan+Sponsor
points: 5
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:135745e4b3fcf4864cadea5848395bbd28a4f64f0ec5c5ef16396f173a03ca94
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-321/cp321-ghvru-2024s-q8.md
---

You are a consulting actuary advising Company XYZ on its retiree medical benefits program. XYZ currently offers its Medicare-eligible retirees a traditional plan with full coordination of benefits with Medicare, such that retirees generally have no out-of-pocket costs, other than a \$50 per month retiree premium contribution.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx), tab *LO6 Q6*, *LO6 Q6 Data*.

## Part a (1 point)

List the reasons why an employer would offer a retiree medical group benefits program.

### Explanation

1. Provides a tax effective way of providing financial security for retirees

2. Cash costs are nominal compared to overall spending on benefits.

3. Often top of the list of union demands.

4. It is the social responsibility of the employer to provide retirees with continued health coverage.

5. Creates a more competitive overall compensation package.

6. Helps with workforce planning and provides growth opportunities for employees.

7. It is a useful benefit for those retired or who are soon to retire.

### Examiner Report

All candidates did well on this section. Most had the list memorized.

## Part b (1 point)

XYZ is considering offering an account-based subsidy and access to a private exchange where retirees can select a Medicare Supplement (Medigap) or Medicare Advantage plan. You have been asked to review the impact of the change on the retiree population.

The private exchange has three plan options available to these retirees:

- Standard Medigap Plan F
- Standard Medigap Plan G
- Medicare Advantage Plan with the following design:
- \$500 copayment per inpatient admission
- \$30 copayment per PCP office visit
- \$60 copayment per specialist office visit

The current Medicare Part B deductible is \$226.

In the Excel spreadsheet, you are given Medigap plan design information.

Consider two newly eligible Medicare beneficiaries with the following assumed claims for the upcoming year:

Retiree A (unhealthy):

- 4 inpatient hospital admissions at a cost of \$20,000 per admission
- 12 specialist office visits at a cost of \$300 per visit

Retiree B (healthy):

- 2 primary care provider (PCP) office visits at a cost of \$100 per visit

Calculate the annual expected out-of-pocket costs for each of the two retirees under each of the three plan options. Show your work.

### Explanation

From the SOA's solutions workbook, tab *LO6 A6*:

|  | Plan F | Plan G | MA Plan |
|---|---|---|---|
| Retiree A | 0 | 226 | 2720 |
| Retiree B | 0 | 200 | 60 |

Plan F will cover all expenses with no Part B deductible, as this Part B deductible is paid by the MedSup plan

Plan G will only cover expenses after the Part B deductible is met, as this benefit is no longer allowed to be covered by MedSup plans so it is not a part of Plan G

| Current Plan: | No OOP cost sharing. | Monthly Premium | Annual Premium |
|---|---|---|---|
| Retirees pay a portion of the premium |  | \$50 | \$600 |

| Retiree | % of Total | Recommendation from Part C | Annual OOP Claims | Annual Premium Before Subsidy |
|---|---|---|---|---|
| Retiree A | 20% | Medigap Plan G | \$226 | \$4,020 |
| Retiree B | 80% | Medicare Advantage | \$60 | \$1,200 |

Subsidy must at least cover the premium of the cheapest plan option, which is the Medicare Advantage plan (\$100 per month), so Retiree B's total annual costs will only be the \$60 in OOP expenses.

Retiree A's total annual costs will equal the \$226 in OOP expenses, plus the \$4,020 in premiums, minus the full amount of the subsidy.

Formula is \$600 = 0.8 * \$60 + 0.2 * (\$226 + x) where x = annual retiree premium for Medigap Plan G.

Solve for x = \$2,534 or \$211 per month

Medigap Plan G premium is \$335 (given)

Subsidy amount = \$335 - \$211 = \$124 per month

Solution · Subsidy amount · \$124

### Examiner Report

There was a lot of confusion over what a Medigap policy covers and what Medicare Advantage covers. The deductible was applied incorrectly in many cases. There were some candidates that did understand and got full credit. On average candidates received about half the points available.

## Part c (1 point)

Recommend a plan option for each retiree based on the results of part (b).

### Explanation

For Retiree A, I'd recommend Medigap Plan G because it has rich benefits, and Retiree A is less healthy and will likely be needing those benefits. Although Plan F is even richer, the MACRA legislation makes it so Plan F can no longer be sold to people newly eligible for Medicare.

For Retiree B, I'd recommend the Medicare Advantage plan because its benefits are leaner, so its premium would be lower. Retiree B is healthy and can take advantage of those lower premiums while also having sufficient health care for their situation.

### Examiner Report

This was a tricky question. If the candidate managed to calculate the correct out of pocket expenses in Part B, it would reveal that Medigap Plan F had the lowest out of pocket expenses of zero because Plan F covers everything. However, due to the MACRA changes in 2020, Plan F is not available to newly eligible Medicare participants. If the candidate did not read or remember this and recommended Plan F for either member, they lost all points for that recommendation. Partial credit was given to candidates who made a correct recommendation using an incorrect calculation in Part

## Part d (2 points)

The monthly premiums per retiree for the three exchange plan options are as follows:

- Medigap Plan F: \$350
- Medigap Plan G: \$335
- Medicare Advantage Plan: \$100

XYZ intends to provide a monthly subsidy that will at least cover the premium of the cheapest plan option. Any subsidy that exceeds the premium of the plan chosen by a particular retiree will be forfeited.

You determine that 20% of the participants are in the "unhealthy" category and 80% are in the "healthy" category. For modeling purposes, you assume that retirees will choose the plan option recommended in part (c) based on their health category.

Calculate the monthly subsidy amount such that the total out-of-pocket cost (including premiums) to XYZ's retirees will be the same as under the current traditional plan. Show your work.

### Explanation

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx), tab *LO6 A6*.

### Examiner Report

Candidates struggled with this question. Partial credit was awarded for correctly calculating total out of pocket expenses, recognizing the current cost, mentioning the minimum subsidy amount and other factors. On average, only about 25% of the available points were awarded.
