---
id: "ila201i-ilalfmc-2022s-q9"
exam: "Exam ILA-201I"
originally_exam: "Exam ILALFMC"
topic: "Life Insurance Company Taxation"
learning_objective: "Advanced Product Management"
difficulty: medium
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Life+Insurance+Company+Taxation
  - Concepts/Policyholder+Taxation
  - Concepts/Policyholder+Dividend
points: 10
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:9071157eba9eb060db83389fd5623d6114db7bde97e7784390dfca5dc8f02869
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201i/ila201i-ilalfmc-2022s-q9.md
---

Maple Leaf Life is a Canadian life insurer that primarily sells participating life insurance.

For the participating insurance product, the following two events occurred during the year:

1. Cash dividends are paid out to the policyholders.

2. Some policyholders have taken out policy loans.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-excel.xlsx), tab *S22 Q9(b)(ii)(iii) Question*.

## Part a (2 points)

(i) Describe the impact of paying cash dividends with respect to Maple Leaf Life's income tax payable.

(ii) Describe the impact of taking out policy loans with respect to the policyholders' income tax payable.

### Explanation

Policyholder dividends on Par policies are deductible from an insurer's taxable income to the extent that the amount was not deducted in a previous year. Since the company's taxable income is lowered, tax payable will be reduced.

When a policyholder receives a policy loan, it is considered as a partial disposition of the policy for tax purpose. The proceeds of the partial disposition is the lesser of: the amount of the loan (less insurance premium paid) and the remaining cash value of the policy (after subtract the balance of any prior policy loans). If the proceeds are less than the Adjusted Cost Basis (ACB) of the policy, then no income will be included in taxable income. In this case the ACB will be reduced by the amount of the proceeds. Although there are no immediate tax consequences, the lower ACB will result in higher taxable gains from future dispositions of the policy. If the proceeds are greater than the ACB of the policy, then the excess will be included in taxable income of the policyholder.

The excess amount would then be added to the policy's ACB so that it will not be subject to tax again in the future.

### Examiner Report

This question tested the candidates' knowledge of taxation rules.

Candidates generally did well on part (i), identifying that Maple Leaf Life's income tax would decrease due to decrease in taxable earnings. In part (ii) most candidates did not identify the full effect of taking out policy loans on policyholder taxation.

## Part b (8 points)

Maple Leaf Life is exploring a new product to be launched in 2022 where the death benefit in any given year is indexed to the company's stock price. For a policy issued to a 50-year-old, you are given the following in the Excel file:

- The expected stock price over the projection period, which is projected to increase every five years
- The Exemption Test Policy accumulating fund rate issued at age n: ETP AF(n)
- The policy cash value rate: Pol CV
- The policy net premium reserve rate: Pol NPR

The ETP AF(n), Pol CV, and Pol NPR are expressed as rates per thousand of coverage. In addition, for tax-testing purposes, death benefit growth should be assigned to the ETP with the earliest issue date, where possible.

(i) (1 point) Describe the difference in tax treatment of an exempt policy verses a non-exempt policy.

(ii) (4 points) Demonstrate that the policy is projected to pass tax exempt testing in year 15, but not in year 19.

(iii) (2 points) Determine a new Pol CV pattern to ensure the policy passes tax exempt testing in year 19.

(iv) (1 point) Critique the product design of indexing the death benefit to the company's stock price, and the potential impact on the tax-exempt test.

### Explanation

Part (i)

For exempt life insurance policies, they are allowed to build tax-deferred cash values. Income earned on life insurance policies was not taxable until it was received. For non-exempt life insurance policies, the accumulating income within the policy will generally be subjected to taxation on a full accrual basis. The determination of whether and how much of the accrued income is taxable depends on the date of issue of the policy and the type of policyholder.

Part (ii)

This is for a new product, so it would follow the New Exempt Policy Rules (apply to policies issued after 2017).

The basic principle is that a policy will qualify as an exempt policy if its accumulating fund does not exceed the accumulating fund of a hypothetical "Exemption Test Policy" (ETP). The anti-avoidance rules limit the allowable increase in death benefit (DB) to 8% each year. If the death benefit increases by more than 8%, a separate ETP is deemed to be issued at that date for the coverage in excess of 8%. In this question, the DB increased by 10% and 10.9% in year 5 and year 10 corresponding. Thus, the coverage in excess of 8% is deemed to be issued as a new ETP at those years. Another anti-avoidance rule applied if 3/20 of the total accumulating fund of ETP issued for a coverage under the policy exceeds the accumulating fund of the policy, on the 10th or any subsequent policy anniversary of the policy. The policy becomes non-exempt if the accumulating fund of the policy exceeds 250% of the accumulating fund of the policy on its third preceding policy anniversary.

**Calculations**

DB should be indexed to the stock price. The solution showed an initial DB of \$1,000 but any value would work as long as the DB is indexed correctly to the stock price. The DB Growth in any year must be assigned to an ETP(n) Growth up to 8%: assign to ETP(50) - as indicated in the question

Growth in excess of 8%: Assign to ETP(n) in year of the growth

The ETP AF in any year = SumProduct of all the ETP DBs and the ETP Rates provided.

The Pol AF in any year = Max(CV\*DB/1000, NPR\*DB/1000)

The tax-exempt test is passed at any given anniversary if the Policy AF &lt;= ETP AF for that anniversary, and the next. So for the test to pass at year 15, the Policy AF &lt;= ETP AF in years 15 and 16. Similarly, the test is passed at year 19 if the Policy AF &lt;= ETP AF in years 19 and 20.

The Pol AF &lt; ETP AF in years 15, 16, and 19. But in year 20, Pol AF>ETP AF. Therefore, the policy is projected to fail at the year 19 test.

For the 250% Test: The test is passed in all duration in this question, so no further action needed.

| Attained | | Policy | | Death | Percentage | Dollar | DB Growth for DB Growth for | | | DB Growth for | |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Age | | Year | | Benefit (DB) | Growth | Growth | ETP AF(50) | ETP AF(55) | | ETP AF(60) | |
| | 50 | | 0 | 1,000 | | 1,000 | 1,000 | | - | | - |
| | 51 | | 1 | 1,000 | 0.00% | - | 0 | | - | | - |
| | 52 | | 2 | 1,000 | 0.00% | - | 0 | | - | | - |
| | 53 | | 3 | 1,000 | 0.00% | - | 0 | | - | | - |
| | 54 | | 4 | 1,000 | 0.00% | - | 0 | | - | | - |
| | 55 | | 5 | 1,100 | 10.00% | 100 | 80 | | | | - |
| | | | | | | | | | 20 | | |
| | 56 | | 6 | 1,100 | 0.00% | - | 0 | | - | | - |
| | 57 | | 7 | 1,100 | 0.00% | - | 0 | | - | | - |
| | 58 | | 8 | 1,100 | 0.00% | - | 0 | | - | | - |
| | 59 | | 9 | 1,100 | 0.00% | - | 0 | | - | | - |
| | 60 | | 10 | 1,220 | 10.91% | 120 | 88 | | - | 32 | |
| | 61 | | 11 | 1,220 | 0.00% | - | 0 | | - | | - |
| | 62 | | 12 | 1,220 | 0.00% | - | 0 | | - | | - |
| | 63 | | 13 | 1,220 | 0.00% | - | 0 | | - | | - |
| | 64 | | 14 | 1,220 | 0.00% | - | 0 | | - | | - |
| | 65 | | 15 | 1,260 | 3.28% | 40 | 40 | | - | | - |
| | 66 | | 16 | 1,260 | 0.00% | - | 0 | | - | | - |
| | 67 | | 17 | 1,260 | 0.00% | - | 0 | | - | | - |
| | 68 | | 18 | 1,260 | 0.00% | - | 0 | | - | | - |
| | 69 | | 19 | 1,260 | 0.00% | - | 0 | | - | | - |
| | 70 | | 20 | 1,280 | 1.59% | 20 | 20 | | - | | - |

| Attained | Policy | | DB for ETP | DB for ETP | | DB for ETP | | ETP AF | Pol AF | Tax | 250% Test |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Age | Year | | AF(50) | AF(55) | | AF(60) | | | | Exempt? | |
| 50 | | 0 | 1,000 | | - | | - | | | | |
| 51 | | 1 | 1,000 | | - | | - | | | Yes | Does not Apply |
| | | | | | | | | 60.00 | 10.00 | | |
| 52 | | 2 | 1,000 | | 0 | | 0 | | | Yes | Does not Apply |
| | | | | | | | | 120.00 | 20.00 | | |
| 53 | | 3 | 1,000 | | 0 | | 0 | | | Yes | Does not Apply |
| | | | | | | | | 180.00 | 30.00 | | |
| 54 | | 4 | 1,000 | | 0 | | 0 | | | Yes | Does not Apply |
| | | | | | | | | 240.00 | 40.00 | | |
| 55 | | 5 | 1,080 | | | | 0 | | | Yes | Does not Apply |
| | | | | | | | | 324.00 | 55.00 | | |
| | | | | | 20 | | | | | | |
| 56 | | 6 | 1,080 | | | | 0 | | | Yes | Does not Apply |
| | | | | | | | | 390.20 | 82.50 | | |
| | | | | | 20 | | | | | | |
| 57 | | 7 | 1,080 | | | | 0 | | | Yes | Does not Apply |
| | | | | | | | | 456.40 | 110.00 | | |
| | | | | | 20 | | | | | | |
| 58 | | 8 | 1,080 | | | | 0 | | | Yes | Does not Apply |
| | | | | | | | | 522.60 | 137.50 | | |
| | | | | | 20 | | | | | | |
| 59 | | 9 | 1,080 | | | | 0 | | | Yes | Does not Apply |
| | | | | | | | | 540.20 | 165.00 | | |
| | | | | | 20 | | | | | | |
| 60 | | 10 | 1,168 | | | | | | | Yes | Does not Apply |
| | | | | | | | | 602.68 | 213.50 | | |
| | | | | | 20 | 32 | | | | | |
| 61 | | 11 | 1,168 | | | | | | | Yes | 177% |
| | | | | | | | | 624.00 | 244.00 | | |
| | | | | | 20 | 32 | | | | | |
| 62 | | 12 | 1,168 | | | | | | | Yes | 185% |
| | | | | | | | | 645.32 | 305.00 | | |
| | | | | | 20 | 32 | | | | | |
| 63 | | 13 | 1,168 | | | | | | | Yes | 171% |
| | | | | | | | | 666.64 | 366.00 | | |
| | | | | | 20 | 32 | | | | | |
| 64 | | 14 | 1,168 | | | | | | | Yes | 175% |
| | | | | | | | | 686.76 | 427.00 | | |
| | | | | | 20 | 32 | | | | | |
| 65 | | 15 | 1,208 | | | | | | | Yes | 165% |
| | | | | | | | | 730.28 | 504.00 | | |
| | | | | | 20 | 32 | | | | | |
| 66 | | 16 | 1,208 | | | | | | | Yes | 155% |
| | | | | | | | | 751.20 | 567.00 | | |
| | | | | | 20 | 32 | | | | | |
| 67 | | 17 | 1,208 | | | | | | | Yes | 148% |
| | | | | | | | | 772.02 | 630.00 | | |
| | | | | | 20 | 32 | | | | | |
| 68 | | 18 | 1,208 | | | | | | | Yes | 138% |
| | | | | | | | | 792.84 | 693.00 | | |
| | | | | | 20 | 32 | | | | | |
| 69 | | 19 | 1,208 | | | | | | | Yes | 139% |
| | | | | | | | | 812.54 | 787.50 | | |
| | | | | | 20 | 32 | | | | | |
| 70 | | 20 | 1,228 | | | | | | | No | 142% |
| | | | | | | | | 844.64 | 896.00 | | |
| | | | | | 20 | 32 | | | | | |

Part (iii)

Only the CV rate in year 20 needs to be lowered, since that was the only year where the Pol AF > ETP AF. We can solve for the CV rate that sets the Pol AF = ETP AF.

Pol AF = Max(CV\*DB/1000, NPR\*DB/1000) = 844.64

= Max(CV\*1280/1000, 500\*1280/1000) = Max(CV\*1.28, 640)

CV = 844.64/1.28 = 659.875

Therefore, lowering the Year 20 CV rate from 700 to 659.875 or less would be appropriate.

Part (iv)

An uncertain death benefit pattern could cause frequent and uncertain 8% and 250% test failures. While this wouldn't necessarily mean the policy would fail tax testing, if the stock price rises significantly, the policy would almost certainly fail.

### Examiner Report

For part (i) candidates generally did well in identifying the difference between exempt and non-exempt policies but failed to mention that the amount of accrued income that is taxable is based on year of issue.

For part (ii) candidates generally did not do well. Most candidates failed to realize that in year 5 and year 10 the policy DB increased by more than 8%, therefore a new ETP would be issued in those years. Most candidates also did not complete the 250% anti-avoidance rule. Partial credit was received for listing out correct formulas and describing anti-avoidance rules.

For part (iii) most candidates simply listed a lower DV rate that would result in Pol AF ≥ ETP AF but did not show calculations on how to achieve the DV rate.

For part (iv) candidates generally did well in identifying that death benefit would be volatile and might result in policy failing tax exempt tests.
