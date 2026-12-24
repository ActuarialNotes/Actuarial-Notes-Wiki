---
id: "ret301-retfrc-2021f-q2"
exam: "Exam RET-301"
originally_exam: "Exam RETFRC"
topic: "Actuarial Equivalence"
learning_objective: "Methods"
difficulty: hard
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Actuarial+Equivalence
  - Concepts/Commuted+Value
  - Concepts/Plan+Termination
  - Concepts/Plan+Member+Rights
points: 11
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:57ec7070221eefc47195d683a70f2d08d9e3d59bcba6c1adca69d414e5e1eb43
  sources:
    - "Exam RET 301 curated past exam questions, pp. 26-28, sha256:a4fd5994940b2841206e1678e4356d7de831812ae138a31a79b1b39ad516bd4a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-301-questions.pdf"
    - "Exam RET 301 curated past exam solutions, pp. 50-54, sha256:c5007e0bb0f2f3fbc314b39d0453accf352c1de7e3d58d6e89b2a037f0c1b26b — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-solutions.pdf"
    - "Exam RET 301 curated past exam workbook, tab FRC-Fall21-Q2, sha256:546d7f4bce6769d087c700752762ced7bb2c00306fc6c0fb83e1839603e8ece3 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ret-301/ret301-retfrc-2021f-q2.md
---

You are the actuary of a single-employer defined benefit pension plan registered in Ontario.

You are given the following as at January 1, 2022:

**Plan provisions:**

| | |
|---|---|
| Normal retirement benefit: | 1.25 % of final 3-year average salary multiplied by years of service |
| Bridge benefit: | \$800 annual pension multiplied by years of service payable from retirement on or after Age 62 to the earlier of Age 65 or death |
| Normal retirement age: | Age 65 |
| Earliest retirement age: | Age 55 |
| Unreduced early retirement age: | Age 60 |
| Early retirement reduction: | 3 % per year prior to Age 60 |
| Normal form of payment: | Life only, payable monthly in advance |
| Termination benefit: | Deferred pension payable at age 65 or actuarial equivalent if received earlier |
| Portability option: | Lump sum commuted value option permitted at all ages |

**Member data:**

| | Member 1 | Member 2 |
|---|---|---|
| Age | 35 | 45 |
| 2021 salary | \$85,000 | \$102,000 |
| 2020 salary | \$79,000 | \$100,000 |
| 2019 salary | \$75,000 | \$97,500 |
| Years of service | 9 | 11 |

**Commuted value annuity factors at January 1, 2022:**

| Member 1 | Lifetime factor | Bridge factor | Member 2 | Lifetime factor | Bridge factor |
|---|---|---|---|---|---|
| 20\|ä${}_{35}^{(12)}$ | 14.2 | | 10\|ä${}_{45}^{(12)}$ | 18.5 | |
| 21\|ä${}_{35}^{(12)}$ | 13.5 | | 11\|ä${}_{45}^{(12)}$ | 17.6 | |
| 22\|ä${}_{35}^{(12)}$ | 12.9 | | 12\|ä${}_{45}^{(12)}$ | 16.9 | |
| 23\|ä${}_{35}^{(12)}$ | 12.4 | | 13\|ä${}_{45}^{(12)}$ | 16.1 | |
| 24\|ä${}_{35}^{(12)}$ | 11.8 | | 14\|ä${}_{45}^{(12)}$ | 15.3 | |
| 25\|ä${}_{35}^{(12)}$ | 11.2 | | 15\|ä${}_{45}^{(12)}$ | 14.6 | |
| 26\|ä${}_{35}^{(12)}$ | 10.7 | | 16\|ä${}_{45}^{(12)}$ | 13.9 | |
| 27\|ä${}_{35}^{(12)}$ | 10.2 | 1.6 | 17\|ä${}_{45}^{(12)}$ | 13.3 | 2.1 |
| 28\|ä${}_{35}^{(12)}$ | 9.7 | 1.1 | 18\|ä${}_{45}^{(12)}$ | 12.6 | 1.4 |
| 29\|ä${}_{35}^{(12)}$ | 9.2 | 0.5 | 19\|ä${}_{45}^{(12)}$ | 12.0 | 0.7 |
| 30\|ä${}_{35}^{(12)}$ | 8.7 | 0 | 20\|ä${}_{45}^{(12)}$ | 11.3 | 0 |

**Additional information:**

| Month | V122542 (7 year) | V122544 (long) | V122553 (real) |
|---|---|---|---|
| Jan-22 | 0.52% | 1.45% | -0.08% |
| Dec-21 | 0.48% | 1.24% | -0.24% |
| Nov-21 | 0.51% | 1.22% | -0.26% |

| Month | Mid-Term Provincial Bond Index | Long-Term Provincial Bond Index | Mid-Term Corporate Bond Index | Long-Term Corporate Bond Index | Mid-Term Federal Non-Agency Bond Index | Long-Term Federal Non-Agency Bond Index |
|---|---|---|---|---|---|---|
| Jan-22 | 1.15% | 2.17% | 1.80% | 2.99% | 0.68% | 1.32% |
| Dec-21 | 1.10% | 2.01% | 1.84% | 2.88% | 0.61% | 1.12% |
| Nov-21 | 1.19% | 2.05% | 2.00% | 2.96% | 0.61% | 1.06% |

## Part a (3 points)

Calculate the discount rates applicable to commuted value calculations for terminations in January 2022.

Show all work.

### Explanation

Candidate is expected to show the following to get full points:

- Annualize published figures (from December rates): (1+i/2)^2-1

| $i_{7}$ (annualized) | 0.48058% |
|---|---|
| $i_{L}$ (annualized) | 1.24384% |
| Mid-Term Provincial Bond Index (annualized) | 1.10705% |
| Long-Term Provincial Bond Index (annualized) | 2.02010% |
| Mid-Term Corporate Bond Index (annualized) | 1.85149% |
| Long-Term Corporate Bond Index (annualized) | 2.89871% |
| Mid-Term Federal Non-Agency Bond Index (annualized) | 0.61494% |
| Long-Term Federal Non-Agency Bond Index (annualized) | 1.12716% |

- Calculate spread components:

$\mathrm{PS}_{1-10}$ = (FTSE Canada Mid-term Provincial bond index yield, annualized - FTSE Canada Mid-term Federal non-agency bond index yield, annualized) = 0.49210%

$\mathrm{CS}_{1-10}$ = (FTSE Canada Mid-term Corporate bond index yield, annualized - FTSE Canada Mid-term Federal non-agency bond index yield, annualized) = 1.23655%

$\mathrm{PS}_{10+}$ = (FTSE Canada Long-term Provincial bond index yield, annualized - FTSE Canada Long-term Federal non-agency bond index yield, annualized) = 0.89294%

$\mathrm{CS}_{10+}$ = (FTSE Canada Long-term Corporate bond index yield, annualized - FTSE Canada Long-term Federal non-agency bond index yield, annualized) = 1.77155%

- Calculate spreads:

$S_{1-10}$ = 0,667 \* $\mathrm{PS}_{1-10}$ + 0,333 \* $\mathrm{CS}_{1-10}$ = 0.74000%

$S_{10+}$ = 0,667 \* $\mathrm{PS}_{10+}$ + 0,333 \* $\mathrm{CS}_{10+}$ = 1.18552%

- Calculate the discount rates:

$i_{1-10}$ = $i_{7}$ + $S_{1-10}$ = 1.22058% (1.20% rounded)

= $i_{L}$ + 0,5 \* ($i_{L}$ - $i_{7}$) + S

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret301-retfrc-2021f-q2-1.png)

### Examiner Report

Commentary listed underneath question component.

Most candidates performed well on this question. Many candidates failed to receive full marks due to one or more of the following.

- Failing to annualize the semi-annual published rates
- Failing to recognize the one-month lag required by the standard
- Incorrectly calculating the spread on provincial and federal bonds – in many cases a spread was not calculated, and the candidate used one of the provincial or federal bond rates in place of the spread
- Final rates were not rounded

## Part b (3 points)

Calculate the commuted value for each active member assuming they voluntarily terminated employment on January 1, 2022.

Show all work.

### Explanation

| | Member 1 | Member 2 |
|---|---|---|
| FAE | (\$85,000 + \$79,000 + \$75,000) / 3 = \$79,666.67 | (\$102,000 + \$100,000 + \$97,500) / 3 = \$99,833.33 |
| Benefit | 1.25% x FAS x Years of service = 1.25% x 79,666.67 x 9 years = \$8,962.50 | 1.25% x FAS x Years of service = 1.25% x 99,833.33 x 11 years = \$13,727.08 |
| Best Age | 65 | 65 |
| EURA | 65 | 65 |
| Factor | 8.7 | 11.3 |
| CV | (8.7 x \$8,962.50 x 1.0) = \$77,973.75 | (11.3 x \$13,727.08 x 1.0) = \$155,116.04 |

### Examiner Report

Most candidates performed well on this question, recognizing that members 1 and 2 are not eligible for grow-in (voluntary termination) or bridge benefits, and the result of the CV retirement assumption is age 65.

## Part c (3 points)

Calculate the commuted value for each active member assuming the plan was wound up on January 1, 2022.

Show all work.

### Explanation

Determining grow-in eligibility: Age + service greater than 55 points

- Member 1: 35 + 9 = 44 (not eligible for grow-in)
- Member 2: 45 + 11 = 56 (eligible for grow-in)

Member 1 CV is same as Part A.

Member 2:

| Age | Factor (pension) | Factor (bridge) | Reduction (pension) | Commuted value |
|---|---|---|---|---|
| 55 | 18.5 | 0 | 0.85 | 215,858.39 \$ |
| 56 | 17.6 | 0 | 0.88 | 212,605.07 \$ |
| 57 | 16.9 | 0 | 0.91 | 211,108.81 \$ |
| 58 | 16.1 | 0 | 0.94 | 207,745.68 \$ |
| 59 | 15.3 | 0 | 0.97 | 203,723.64 \$ |
| 60 | 14.6 | 0 | 1 | 200,415.42 \$ |
| 61 | 13.9 | 0 | 1 | 190,806.46 \$ |
| 62 | 13.3 | 2.1 | 1 | 201,050.21 \$ |
| 63 | 12.6 | 1.4 | 1 | 185,281.25 \$ |
| 64 | 12 | 0.7 | 1 | 170,885.00 \$ |
| 65 | 11.3 | 0 | 1 | 155,116.04 \$ |

Member 2 retirement assumption:

- 50% at age of highest commuted value (age 55) = \$215,858.39
- 50% at age of unreduced pension (age 60) = \$200,415.42

Member 2 CV = 0.5 x \$215,858.39 + 0.5 x \$200,415.42 = 208,136.90

> [!note] Editor's note
> For Member 1, the unchanged commuted value of \$77,973.75 is in part b, not part a.

### Examiner Report

Most candidates performed well on this question, recognizing that member 1 did not meet grow-in eligibility and member 2 did meet the 55 point grow-in eligibility requirement.

## Part d (2 points)

Describe how the calculation of the commuted value would differ if the plan were a target benefit plan in accordance with the Canadian Institute of Actuaries' Standards of Practice.

### Explanation

- CVs are calculated using the same going concern assumptions as used in the latest actuarial valuation report or cost certificate filed with applicable pension legislator.
- Going concern assumptions used for the CV calculations would not include any margins or provisions for adverse deviations unless required by applicable legislation or terms of the plan.
- Discount rate would be net of any adjustment for investment expenses.
- Discount rate would be net of any adjustment for non-investment expenses expected to be paid from plan's assets if required by applicable legislation or terms of the plan.
- Mortality assumption appropriate for overall plan membership and would not vary for different subsets of plan population (other than age and gender).
- When calculating the CV of a deferred pension, assumptions used would be assumptions that are appropriate for purposes of performing actuarial valuation only for deferred pensioners of the plan (e.g., assumed retirement age of deferreds).
- May be adjusted to reflect funded status of the pension plan only as required by applicable legislation or by the terms of the plan.

### Examiner Report

Candidates did not perform as well in this section of the question. In particular, many candidates could only identify some points related to CV calculations differences under a target benefit plan.
