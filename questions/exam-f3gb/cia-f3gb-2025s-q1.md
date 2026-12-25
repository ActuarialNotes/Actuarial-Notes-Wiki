---
id: "cia-f3gb-2025s-q1"
exam: "Exam F3GB"
topic: "Premium Allocation Approach"
learning_objective: "Insurance company financial reporting"
difficulty: hard
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Premium+Allocation+Approach
  - Concepts/General+Measurement+Model
  - Concepts/Disabled+Life+Reserve
  - Concepts/IFRS+17
  - Concepts/Asset-Liability+Management
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-6u-us2
  content_hash: sha256:1ebb30a3e58b7861488604f0eb84023d46730a1102dea78d1507c5b374b96801
  sources:
    - "CIA, Exam FCIA-3: Group benefits, April 2025, paper and sample solutions, sha256:4f1438f490f36b480c9c9d70dd74a18d7bfcc886d8ac1fcd0db20fd4c2d2a20d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=824425&fid=824427"
    - "CIA, sample solutions workbook, sha256:249be23c71c3e65bea97a6944793b93594b0312d54022ca28ee4040b66c81e8b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=824425&fid=824427#member=F3GB%20Sample%20solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3gb/cia-f3gb-2025s-q1.md
---

You are the director of group valuation for Alpha Insurance (Alpha), a multiline Canadian life and health insurance company that specializes in group life, health and dental insurance. At the end of 2023, Alpha's board approved the key strategic initiative to launch a disability insurance product with a launch date of January 1, 2025.

You expect that the disability insurance contracts will be measured under the premium allocation approach (PAA) to be consistent with the rest of Alpha's group products, but you receive two emails that make you reconsider your stance.

- From the group underwriting team:
  - "Initially, contracts will be offered with a three-year rate guarantee to try to entice new clients. After the three-year guarantee, the coverage period will be one year."

From a member of your team:

  - "Given that disability claims can last several years, the contract boundary for disability insurance should be longer than 12 months; therefore, these contracts may not even be eligible for PAA."

|  | Males |  | Females |  |
|---|---|---|---|---|
|  | Below 40 | Above 40 | Below 40 | Above 40 |
| Monthly decrement rate (/1,000) | 0.75 | 0.68 | 0.62 | 0.52 |

| Expenses |  |  |
|---|---|---|
| Initial expense | \$20 per claim | At date of first payment |
| Variable expenses | 5% of Medical Information Bureau |  |

## Part a (3 points)

In the Brightspace textbox, draft a memo (approximately 200 words) to your leader, the vice-president of group financial management, containing the following:

**(i)** Your response to the comments from group underwriting and your teammate

**(ii)** An outline of the next steps you would take to determine the disability insurance contracts' eligibility for measurement under PAA

**(iii)** An identification of any outstanding data or information that would help you resolve this question

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)**

The PAA measurement approach is a simplification of the GMA approach. The PAA approachmay be used to simplify the measurement in the event that either:

  - the entity expects the measurement to not materially differ from the one calculated under the GMA approach
  - the coverage period one year or less

For more complex contracts, the PAA approach may not be a suitable approach.

In this situation, it is recommended that additional testing is conducted to ensure the that the PAA is a suitable approximation to the PAA given that there exists a three year rate guarantee period.

As long as the approximation is in line with the GMA approach results, it is acceptable to use the PAA approach even in situation where the contract boundary is greater than 12 months.

**(ii)**

The next steps to ensure that the contracts are eligible for measurement is to demonstrate mathematical equivalence in this scenario between the PAA and GMA approach. In addition, sample calculations on both bases can be performed to confirm that the results are similar. In the application of these approaches, we will ensure that the testing is not unduly laborious and is reasonable in terms of our timing and resource constraints.

**(iii)**

The historical and current data regarding the plan can be leveraged in the calculation of the contracts under both the PAA and GMA approach. We can review industry data and calculations from similar products to compare to our results under the PAA and GMA approach.

## Part b (6 points)

January 1, 2025, has arrived, and disability contracts have started to be issued. At Q1 reporting (March 31, 2025), you are responsible for performing the valuation of this group of contracts. You receive the following information from Alpha's accounting and claims department:

| Premium information for in-force groups Policy ID | Premium paid | Start date | Payment frequency |
|---|---|---|---|
| 1234 | 10,000 | 01-Jan-25 | Monthly, on the first of the month |
| 2468 | 20,000 | 15-Jan-25 | Quarterly, on the 15th of every third month |
| 3579 | 25,000 | 01-Feb-25 | Monthly, on the first of the month |
| 5678 | 15,000 | 15-Feb-25 | Monthly, on the 15th of the month |

| Claims data | | | | | | | |
|---|---|---|---|---|---|---|---|
| Claimant | Date of birth | Sex | Policy ID | Date of disability | Cause of disability | Date of first payment | Monthly benefit |
| 1 | 15-Mar-80 | F | 1234 | 15-Jan-25 | Cancer | 14-Feb-25 | \$2,000 |
| 2 | 22-Jul-95 | M | 3579 | 04-Mar-25 | Musculoskeletal | 03-Apr-25 | \$1,500 |

Assume the following about the disability insurance coverage and its reserving practices:

- There is a 30-day waiting (elimination) period from the date of the claim.
- Payments are made over a two-year benefit period.
- Payments are monthly and paid "in advance" (at the beginning of the period).
- Alpha holds 100% of the calculated disabled life reserve as a pending claim reserve when a claim is in its elimination period.

You have developed the following (simplified) valuation assumptions to support your reserving calculation:

![Table, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f3gb-2025s-q1-1.png)

Also make the following simplifying assumptions:

- The premium is billed and received on the same day.
- Acquisition expenses are recognized as an expense.
- Terminations occur at the end of the benefit period.
- You can ignore adjustments to the benefit payments (e.g., offsets, cost-of-living adjustment).

Based on the information given above, use the attached Excel file to answer the following questions:

**(i)** (4 points) Develop a vector of monthly undiscounted cash flows (including benefit and expense cash flows for the entire benefit period) for the two claims given above.

**(ii)** (2 points) Using the information given in the question and results from (b) (i), calculate the liability for remaining coverage and the present value of estimates of future cash flows that make up the liability for incurred claims as of March 31, 2025. Clearly document any assumptions or decisions you make during your calculation.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

**(i)** The cash flows take into account that benefits begin to be paid after a 30-day elimination period (month 1 = after the 30-day elimination period)

They also take into account that benefits continue for up to 24 months, taking the termination rate into account

| The cash flows are not discounted. |  |  |  |  |  |  |
|---|---|---|---|---|---|---|
| Claim 1 |  |  | Claim 2 |  |  |  |
| Month | Termination rate | Undiscounted CFs (benefits and expenses) |  |  |  |  |
| 1 | 0.9995 | 2,119 | Month | Termination rate | Undiscounted CFs (benefits and expenses) | PV factors (for ii.) |
| 2 | 0.9990 | 2,098 | 1 | 0.9993 | 1,594 | 1.00 |
| 3 | 0.9984 | 2,097 | 2 | 0.9985 | 1,573 | 0.99 |
| 4 | 0.9979 | 2,096 | 3 | 0.9978 | 1,571 | 0.99 |
| 5 | 0.9974 | 2,095 | 4 | 0.9970 | 1,570 | 0.98 |
| 6 | 0.9969 | 2,093 | 5 | 0.9963 | 1,569 | 0.98 |
| 7 | 0.9964 | 2,092 | 6 | 0.9955 | 1,568 | 0.98 |
| 8 | 0.9958 | 2,091 | 7 | 0.9948 | 1,567 | 0.97 |
| 9 | 0.9953 | 2,090 | 8 | 0.9940 | 1,566 | 0.97 |
| 10 | 0.9948 | 2,089 | 9 | 0.9933 | 1,564 | 0.96 |
| 11 | 0.9943 | 2,088 | 10 | 0.9925 | 1,563 | 0.96 |
| 12 | 0.9938 | 2,087 | 11 | 0.9918 | 1,562 | 0.96 |
| 13 | 0.9933 | 2,086 | 12 | 0.9910 | 1,561 | 0.95 |
| 14 | 0.9927 | 2,085 | 13 | 0.9903 | 1,560 | 0.95 |
| 15 | 0.9922 | 2,084 | 14 | 0.9896 | 1,559 | 0.94 |
| 16 | 0.9917 | 2,083 | 15 | 0.9888 | 1,557 | 0.94 |
| 17 | 0.9912 | 2,082 | 16 | 0.9881 | 1,556 | 0.94 |
| 18 | 0.9907 | 2,080 | 17 | 0.9873 | 1,555 | 0.93 |
| 19 | 0.9902 | 2,079 | 18 | 0.9866 | 1,554 | 0.93 |
| 20 | 0.9897 | 2,078 | 19 | 0.9858 | 1,553 | 0.93 |
| 21 | 0.9891 | 2,077 | 20 | 0.9851 | 1,552 | 0.92 |
| 22 | 0.9886 | 2,076 | 21 | 0.9844 | 1,550 | 0.92 |
| 23 | 0.9881 | 2,075 | 22 | 0.9836 | 1,549 | 0.91 |
| 24 | 0.9876 | 2,074 | 23 | 0.9829 | 1,548 | 0.91 |
|  |  |  | 24 | 0.9822 | 1,547 | 0.91 |

**(ii)** Liability for remaining coverage

The contracts are measured under the PAA, so the liability for remaining coverage corresponds to the unearned premium.

The LRC at March 31, 2025 is:

\$10,833.33

Premiums paid on the first of the month do not give rise to an unearned premium at the 31 of the month.

Liability for incurred claims

This is the present value of the cash flows calculated in b.i. for the two incurred claims.

The present value factors are found in the previous sheet.

\$83,250.25

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - In part (ii), the liability for incurred claims includes two payments of claim 1, on February 14 and March 14, 2025, that were already made by March 31, 2025. Without them, and on the answer's other assumptions, it is about \$79,400.
> - One line of the paper needs care. The English version gives the variable expense as 5% of "Medical Information Bureau", and the French version as 5% of the minimum insurance benefits. The answer adds 5% to each monthly benefit.

> [!quote]- Original answer (French)
>
> **(i)** Les flux monétaires tiennent compte que les prestations commencent à être versées après 30 jours de délai de carence (mois 1 = après le délai de carence de 30 jours)
>
> Ils tiennent aussi compte que les prestations se poursuivent jusqu'à 24 mois, en tenant compte du taux de cessation
>
> | Les flux monétaires ne sont pas actualisés. |  |  |  |  |  |  |
> |---|---|---|---|---|---|---|
> | Réclamation 1 |  |  | Réclamation 2 |  |  |  |
> | Mois | Taux de cessation | CF non actualisés (prestations et frais) |  |  |  |  |
> | 1 | 0.9995 | 2,119 | Mois | Taux de cessation | CF non actualisés (prestations et frais) | Facteurs VA (pour ii.) |
> | 2 | 0.9990 | 2,098 | 1 | 0.9993 | 1,594 | 1.00 |
> | 3 | 0.9984 | 2,097 | 2 | 0.9985 | 1,573 | 0.99 |
> | 4 | 0.9979 | 2,096 | 3 | 0.9978 | 1,571 | 0.99 |
> | 5 | 0.9974 | 2,095 | 4 | 0.9970 | 1,570 | 0.98 |
> | 6 | 0.9969 | 2,093 | 5 | 0.9963 | 1,569 | 0.98 |
> | 7 | 0.9964 | 2,092 | 6 | 0.9955 | 1,568 | 0.98 |
> | 8 | 0.9958 | 2,091 | 7 | 0.9948 | 1,567 | 0.97 |
> | 9 | 0.9953 | 2,090 | 8 | 0.9940 | 1,566 | 0.97 |
> | 10 | 0.9948 | 2,089 | 9 | 0.9933 | 1,564 | 0.96 |
> | 11 | 0.9943 | 2,088 | 10 | 0.9925 | 1,563 | 0.96 |
> | 12 | 0.9938 | 2,087 | 11 | 0.9918 | 1,562 | 0.96 |
> | 13 | 0.9933 | 2,086 | 12 | 0.9910 | 1,561 | 0.95 |
> | 14 | 0.9927 | 2,085 | 13 | 0.9903 | 1,560 | 0.95 |
> | 15 | 0.9922 | 2,084 | 14 | 0.9896 | 1,559 | 0.94 |
> | 16 | 0.9917 | 2,083 | 15 | 0.9888 | 1,557 | 0.94 |
> | 17 | 0.9912 | 2,082 | 16 | 0.9881 | 1,556 | 0.94 |
> | 18 | 0.9907 | 2,080 | 17 | 0.9873 | 1,555 | 0.93 |
> | 19 | 0.9902 | 2,079 | 18 | 0.9866 | 1,554 | 0.93 |
> | 20 | 0.9897 | 2,078 | 19 | 0.9858 | 1,553 | 0.93 |
> | 21 | 0.9891 | 2,077 | 20 | 0.9851 | 1,552 | 0.92 |
> | 22 | 0.9886 | 2,076 | 21 | 0.9844 | 1,550 | 0.92 |
> | 23 | 0.9881 | 2,075 | 22 | 0.9836 | 1,549 | 0.91 |
> | 24 | 0.9876 | 2,074 | 23 | 0.9829 | 1,548 | 0.91 |
> |  |  |  | 24 | 0.9822 | 1,547 | 0.91 |
>
> **(ii)** Passif au titre de la couverture restante
>
> Les contrats sont évalués sous la MRP, donc le passif au titre de la couverture restante correspond à la prime non gagnée.
>
> Le PCR au 31 mars 2025 est :
>
> \$10,833.33
>
> Les primes versées le premier du mois ne donnent pas lieu à une prime non gagnée au 31 du mois.
>
> Passif au titre des sinistres survenus
>
> Il s'agit de la valeur actualisée des flux monétaires calculés en b.i. pour les des deux sinistres survenus.
>
> Les facteurs de valeur actualisée se trouvent dans la feuille précédente.
>
> \$83,250.25

## Part c (1 point)

Suppose Alpha were to change its benefit period from two years to "to age 65."

In the Brightspace textbox, describe how extending the benefit period from two years to "to age 65" would impact the asset selection of Alpha's group division's investment strategy.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

If the benefit period were to be extended from 2 years to age 65, the investment strategy would have to be revised such that the value of the benefit liabilities would match the assets. Assets that have a longer duration would have to be selected to line up with the benefits that are offered through the plan. Duration matching (i.e., dollar duration, Mac Duration or Mod duration) or convexity could be used as strategies to ensure that the asset and liabilities cash flows are matched.
