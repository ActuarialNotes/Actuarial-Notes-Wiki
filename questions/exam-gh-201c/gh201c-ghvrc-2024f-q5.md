---
id: "gh201c-ghvrc-2024f-q5"
exam: "Exam GH-201C"
originally_exam: "Exam GHVRC"
topic: "Provincial Health Plan"
learning_objective: "Government Programs"
difficulty: hard
type: multi-part
year: 2024
session: Fall
wiki_link:
  - Concepts/Provincial+Health+Plan
  - Concepts/Pharmacy+Benefit
  - Concepts/Group+Health+Insurance
points: 3
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:2ddc25569aa618208bd493d7f5ce3748e78a3e9e11b722be959d2e449a142047
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-201c/gh201c-ghvrc-2024f-q5.md
---

The benefits department of Company XYZ, a Quebec-based employer, is aware of a brand name maintenance drug whose patent is set to expire next year. At least one generic drug is anticipated to be available once the patent expires.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx), tab *GH VRC Fall 24 #5*, *GH VRC Fall 24 #5 DATA*.

## Part a (1 point)

Describe how prices are set for brand name and generic drugs in Canada.

### Explanation

**Brand**

- Prices for brand drugs are set by the manufacturer but are regulated by the Patented Medicines Prices Review Board (PMPRB).
- The role of the PMPRB is to ensure that drug prices are not excessive.
- Prices are determined based on the median of seven OECD comparator countries.

**Generic**

- The PMPRB does not regulate generic prices.
- For the most part, generic prices are set as a percentage of the equivalent brand price, by provincial governments.
- As a result, generic prices can vary across provinces.

### Examiner Report

Commentary listed underneath question component.

Overall, candidates generally performed well on this part of the question. In order to receive full marks, details on methodology were necessary, as indicated below.

## Part b

XYZ has contacted you, a benefits consultant, to help determine its projected savings due to the patent expiry.

In the Excel spreadsheet, you are provided with the following:

- Pricing information regarding the brand name drug
- The current distribution of XYZ employees taking the brand name drug
- Other assumptions

LEARNING OBJECTIVE 3 AND 4 (1 point) Calculate XYZ's current year costs. State any assumptions and show your work.

### Explanation

From the SOA's solutions workbook, tab *GH VRC Fall 24 #5b SOLUTION*:

Assumption: All drugs filled at the same pharmacy chain.

Determine current year's costs

| Employees: |  |  |
|---|---|---|
|  | Age | Quebec |
|  | Under 60 | 0 |
|  | 61 | 1 |
|  | 62 | 1 |
|  | 63 | 0 |
|  | 64 | 1 |
|  | Age 65+ | 0 |

Other items to note: 12 dispensing cycles in a year, TLR of 90%, need to apply sales taxes

| The pricing is: |  |  |  |  |
|---|---|---|---|---|
|  |  | Ingredient | Dispensing | Total |
|  | Quebec | \$17,048 | \$392 | \$17,440 |

### Examiner Report

Candidates were generally able to calculate the claim cost assuming 12 scripts per year. However, in order to get full marks, candidates were required to demonstrate they were able to apply Target Loss Ratio and Retail Sales Tax in addition to the expected claim costs.

## Part c

LEARNING OBJECTIVE 3 AND 4 (6 points) Calculate XYZ's projected costs next year if:

(i) A physician prescribes the generic drug

(ii) A physician prescribes the brand name drug and indicates "no substitution"

State any assumptions and show your work.

### Explanation

From the SOA's solutions workbook, tab *GH VRC Fall 24 #5c SOLUTION*:

Assumption: All drugs filled at the same pharmacy chain.

Step 1: Determine next year's ingredient costs by applying trend.

|  | Quebec |
|---|---|
| Public | \$357 |
| Private | \$422 |

Step 2: Determine the generic's costs by applying generic pricing caps.

Assumption: Generic pricing will be at the capped levels.

Quebec: Capped at the lowest of the other provinces (18%)

| Generic costs: |  |
|---|---|
|  | Quebec |
| Public | \$64 |
| Private | \$76 |

Step 3: Solve if a physician prescribes the generic drug.

Employees (everyone one year older; no one retired)

| Age | Quebec |
|---|---|
| Under 60 | 0 |
| 61 | 0 |
| 62 | 1 |
| 63 | 1 |
| 64 | 0 |
| Age 65+ | 1 |

| For the pre-65 individuals, the costs are: |  |  |  |  |
|---|---|---|---|---|
|  |  | Ingredient | Dispensing | Total |
|  | Quebec | \$2,209 | \$581 | \$2,790 |

For the post-65 individual, consideration must be given to the public plans:

In Quebec, what the employer pays for depends on whether the employee opted out of RAMQ or not.

The writer will need to make an assumption and justify the assumption for full marks.

For example:

Assume that the employee opted out of RAMQ at 65 because the employer does not require premium contributions, or

Assume that the employee entered RAMQ at 65 because the employee wanted to minimize their taxable benefits burden. However, assume the plan will still pay for the deductible and coinsurance.

If the member entered RAMQ, the private plan would pick up the monthly deductible (\$22.90), plus 33% of the remainder.

| Therefore, the private plan's costs are: |  |  | Total |
|---|---|---|---|
|  | If employee opts out of RAMQ: | \$1,395 | \$4,186 |
|  | If employee does not: | \$627 | \$3,418 |

Step 5: Solve if a physician prescribes the brand name drug with no substitution.

Quebec: For the pre-65 individuals, the private plan pays for the brand-name.

|  | Ingredient | Dispensing | Total |
|---|---|---|---|
| Quebec | \$12,274 | \$261 | \$12,536 |

For the individual at 65, it depends again on whether they opted out of RAMQ or not.

|  |  | Total |
|---|---|---|
| If employee opts out of RAMQ: | \$6,268 | \$18,803 |
| If employee does not: | \$1,981 | \$14,516 |

### Examiner Report

Candidates were generally able to replicate the methodology from part b), which required properly applying the target loss ratio and the retail sales tax. In order to get full marks, candidates were required to consider impact to costs depending on whether the member turning age 65 opted in or out of RAMQ. Additional consideration on which ingredient cost and dispensing fees were also required as part of this analysis.

## Part d (2 points)

Recommend four changes to the plan design that XYZ can consider to reduce plan costs. Justify your answer.

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gh201c-ghvrc-2024f-q5-1.png)

Exam GH 201-C

### Explanation

- Require mandatory generic substitution to minimize costs.
- Reduce coinsurance to encourage employees to become better consumers.
- Require a surcharge and/or premium contributions at age 65 for Quebec that are well in excess of RAMQ's premium requirements in order to incentivize people to not opt-out of RAMQ.
- Review refill guidelines – e.g. maintenance drugs can be a standard 90-day refill – to keep dispensing fees as low as possible. As the drug in question is a maintenance drug, 90 days is reasonable.

### Examiner Report

Candidates generally performed well on this part, able to identify ways that a plan sponsor can reduce plan costs. Other reasonable answers and justifications were accepted, other than the four examples provided below.
