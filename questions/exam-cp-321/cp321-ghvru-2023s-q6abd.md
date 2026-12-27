---
id: "cp321-ghvru-2023s-q6abd"
exam: "Exam CP-321"
originally_exam: "Exam GHVRU"
topic: "Retiree Group Benefits"
learning_objective: "Retiree Group Benefits"
difficulty: hard
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Retiree+Group+Benefits
  - Concepts/Financial+Reporting
  - Concepts/GAAP
  - Concepts/Financial+Statements
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:b1d6509963f50a907d4cd6d81d5cf2d60b02c2bd10a20a450e0bf675b162ab9b
  sources:
    - "SOA, Course CP 321 Curated Past Exam Questions, p. 103-104, sha256:7ee53cdf85208eb00605fa557fb595b54568aa557f8d4e873acbd0be2ca728e6 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-cp-321-questions.pdf"
    - "SOA, Course CP 321 Curated Past Exam Solutions, p. 164-166, sha256:80e32dcce088e8308ac3b467aaa16431bcdebfd63bf121d446856ac30f0e8698 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-solutions.pdf"
    - "SOA, Course CP 321 curated questions workbook, tabs LO6 Q4 and LO6 A4, sha256:3b5381668184b138c5594695ceb99aadf45e930767c8eb13049db8928f297b86 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-cp-321/cp321-ghvru-2023s-q6abd.md
---

As of January 1, 20X1, Oculus Inc. has decided to terminate its self-funded retiree medical plan. While active employees will receive a lump-sum payout, current retirees will continue to receive coverage until December 31, 20X3. You are evaluating the impact of these changes and assisting the accounting department with the financial reporting.

In the Excel spreadsheet, there are assumptions and exhibits with cost and demographic information for this group:

**Exhibit 1 - Assumptions**

| | |
|---|---|
| Annual Discount Rate | 5.0% |
| Annual Trend Rate | 6.5% |
| Mortality | None for the next 3 years |

**Exhibit 2 - Monthly Paid Premium Rate**

Active & Retiree: \$525

**Exhibit 3 - Active Employee Data**

| Headcount | Age (years) | Service (years) |
|---|---|---|
| 417 | 30 | 8 |
| 258 | 40 | 14 |
| 91 | 50 | 22 |

**Exhibit 4 - Retiree Data**

| Headcount | Age (years) | Family Status | Spouse Age (years) |
|---|---|---|---|
| 45 | 70 | Married | 65 |
| 33 | 70 | Single | n/a |
| 76 | 80 | Single | n/a |

**Exhibit 5 - Retiree Medical Data**

| Age (years) | 20X0 Annual Cost Per Person (\$) |
|---|---|
| 60-64 | 11,750 |
| 65-69 | 2,800 |
| 70-74 | 3,250 |
| 75-79 | 3,675 |
| 80 + | 4,250 |

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-321-excel.xlsx), tab *LO6 Q4*.

## Part a (2 points)

Describe the accounting treatment(s) applied to the recognition of the plan change for the Accumulated Postretirement Benefit Obligation (APBO) and Net Periodic Postretirement Benefit Cost (NPPBC).

(i) For active employees

(ii) For retired employees

### Explanation

(i) This plan change would be a settlement for the active employees because it's a transaction that eliminates all future obligation with respect to the benefit plan. This settlement will reduce the APBO. This will be measured at the date at which the event occurs. The maximum gain or loss recognized in the NPPBC is unrecognized net gain or loss plus any remaining transition asset. Maximum amount is recognized if entire APBO is settled.

(ii) The change for retired employees is considered a prior service cost because it is considered a change in plan amendments. The prior service cost is negative, so it reduces the APBO. This change will be recognized at the date the event occurs. The change will be recognized in NPPBC over future service of participants. In this case, since all participants are retired, recognized over remaining life expectancy. Since Plan terminates in three years, recognize over three years.

Note: this event is not a curtailment because this affects retirees, not active plan participants.

### Examiner Report

Candidates generally performed well on this part of the question. Not all of the parts in the answer were needed to receive full credit. If a candidate simply listed formulas for APBO or NPPBC, they did not receive credit.

## Part b (2 points)

Calculate the APBO as of January 1, 20X1 under the new plan. Show your work.

### Explanation

Actives are excluded due to the settlement therefore the APBO is only calculated for the retirees over the next 3 years.

**Annual cost per person, trended at 6.5% a year**

|  | Age | 20X0 | 20X1 | 20X2 | 20X3 |
|---|---|---|---|---|---|
| Retiree, married | 70 | 3,250 | 3,461 | 3,686 | 3,926 |
| Spouse | 65 | 2,800 | 2,982 | 3,176 | 3,382 |
| Retiree, single | 70 | 3,250 | 3,461 | 3,686 | 3,926 |
| Retiree, single | 80 | 4,250 | 4,526 | 4,820 | 5,134 |

**Discounted at 5% from the middle of each year**, with factors 0.9759, 0.9294 and 0.8852

|  | Age | 20X1 | 20X2 | 20X3 | Total per person | Headcount | APBO |
|---|---|---|---|---|---|---|---|
| Retiree, married | 70 | 3,378 | 3,426 | 3,475 | 10,279 | 45 | 462,553 |
| Spouse | 65 | 2,910 | 2,952 | 2,994 | 8,856 | 45 | 398,507 |
| Retiree, single | 70 | 3,378 | 3,426 | 3,475 | 10,279 | 33 | 339,206 |
| Retiree, single | 80 | 4,417 | 4,480 | 4,544 | 13,442 | 76 | 1,021,570 |
| **Total** | | | | | | | **2,221,836** |

APBO as of January 1, 20X1 = **\$2,221,836**

### Examiner Report

Candidates generally did well on this question. Claims were assumed to be paid out, and therefore trended and discounted at the mid-year; however, if a candidate stated they assumed either end of year or beginning of year claims payment and discounted accordingly, they would receive full credit. Common issues included forgetting to consider the spouses or incorrectly trending or discounting claims. Some candidates also calculated the APBO for active employees, which was not appropriate in this situation.

## Part d (3 points)

Oculus Inc. is headquartered in the United States, and it is being acquired by a company headquartered in the United Kingdom that will assume Oculus's contracts as a U.S. insurer. You are working with the accounting team preparing financial statements for the acquiring company, and the team is concerned about how to group and measure liabilities for the acquirer.

(i) Compare and contrast the various approaches the team could use to measure the liabilities under US GAAP.

(ii) Recommend an approach for preparing the financial statements. Justify your response.

### Explanation

(i)

a. General Model or Building Block Approach measures liabilities with fulfillment cash flows for a group of insurance contracts. Segmented contracts into portfolios of similar risks which are managed together. The building blocks of the fulfillment cash flows are based on the boundary of the contract, the impact of discounting, and explicit risk adjustment. Fourth block is the contractual service margin. Similar to US GAAP in use of current estimates, aggregation of contracts for valuation, market interest rates, and insurance liability instead of investment yields. Difference is the introduction of the CSM and explicit risk adjustment.

b. Premium Allocation Approach, resembles short-duration US GAAP, unearned premium reserve net of acquisition costs and premiums not yet received, separate liability for incurred claims. Can establish a PDR. Difference in liability reflection: must include risk adjustment to reflect compensation required for bearing uncertainty around timing and amount of cash flows. Liabilities are discounted (TVoM) unless receivable inside of 1 year from date of claims incurral.

c. Additional credit was awarded to candidates who mentioned the variable fee approach and that it is not applicable.

(ii)

a. Partial credit was awarded to candidate who recommended either approach and provided a thoughtful justification, even if it was not one of the approaches in part (i).

b. Full credit was awarded for recommending and justifying either of the approaches mentioned above.

### Examiner Report

Candidates did not realize they needed to consider different methods to measure liabilities for an international company instead of just a US GAAP approach, since Oculus was being acquired by a company based in a different country. For the 2nd part of the question, credit was given to candidates for providing a reasonable recommendation and justifying it, even if they did not receive all points for part (i) . Full credit was given for recommending either approach described in part (i) or IFRS.
