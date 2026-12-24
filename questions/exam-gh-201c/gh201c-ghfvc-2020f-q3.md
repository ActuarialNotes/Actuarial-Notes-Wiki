---
id: "gh201c-ghfvc-2020f-q3"
exam: "Exam GH-201C"
originally_exam: "Exam GHFVC"
topic: "Group Health Insurance"
learning_objective: "Regulation & Taxation"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Group+Health+Insurance
  - Concepts/Trend
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:9bde6923b72f230f3ce91dbdaa132be3b94fd10f6a7be356503467aacf7e81e7
  sources:
    - "SOA Exam GH 201-C curated past questions, GH FVCC, Fall 2020, Q3, pp. 85-87, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf"
    - "SOA Exam GH 201-C curated past solutions, GH FVCC, Fall 2020, Q3, pp. 161-165, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-201c/gh201c-ghfvc-2020f-q3.md
---

You are the actuary for the multi-employer benefits plan of United Workers, an Ontario-based union where employers are parsed into two groups:

- Outdoor workers (12 employers)
- Indoor workers (6 employers)

Outdoor workers typically retire prior to age 65 and several years earlier than their indoor counterparts. To ensure there is no gap in health coverage, United Workers has demanded that the employers continue to provide prescription drug coverage for retirees until they reach age 65 and become eligible for the Ontario Drug Benefit (ODB). After several rounds of constructive negotiations, the outdoor employers have agreed to provide prescription drug benefits for all pre-65 retirees, with two significant caveats:

- The coverage will be provided for the retiree only (i.e. no other dependents)
- The employers are to fund the benefits through an independently run Employee Life & Health Trust (ELHT)

## Part a (1 point)

Describe the key features of ELHTs.

### Explanation

- The trust must be resident in Canada.
- The trust must be organized for the purpose of providing the limited forms of benefits and assistance – group sickness or accident insurance, a group term life insurance policy or a private health services plan.
- The trust has a legal right to enforce payment of contributions to the trust.
- Employer agents or representatives constitute only a minority of the trustees of the trust.

### Examiner Report

Successful candidates were able to understand the study note. Successful candidates were able to recall key features of ELHTs and then explain how they relate to different cohorts of employees. Ultimately successful students were able to translate the rules into calculations and results.

Successful candidates were able to not only list the key feature of Employee Life and Health Trusts, but to describe them as well.

## Part b (1 point)

Explain ELHT's requirements as it relates to "key employees".

### Explanation

- ELHT's have an anti-avoidance concept of a key employee.
- Defined as a high-income employee of one which holds significant shareholdings.
- Benefits cannot accrue more favorably to key employees.
- At least one class of beneficiaries must contain more than 25% of all employees, and at least 75% of this class must not be a key employee.

### Examiner Report

Successful candidates were able to explain ELHT requirements as they relate to key employees. It was important for candidates to make the distinction of a key employee to provide an accurate explanation.

## Part c (3 points)

The employers are required to make a one-time contribution on January 1, 2020 to the ELHT to cover expected expenses during the four-year period of the collective bargaining agreement from January 1, 2020 to December 31, 2023. The contribution will be invested in a mix of assets and liquidated to make benefit payments as needed. You have been asked to assist United Workers in developing appropriate contributions to present to the employers. To assist, you are provided with the following information:

- Discount rate: 2.5% per annum
- Trend rate: 6.5% per annum in 2020 grading down to 4.0% per annum over 20 years
- Aging/morbidity: 2.0% per year at ages 55 through 65
- Expected claim cost (per employee per year) including administrative expenses and taxes, measured in July 1, 2020 dollars:
  - Age 55 outdoor retiree: \$1,500
  - Age 55 indoor retiree: \$900
- Corporate tax rate: 40.0%
- Highest marginal tax rate: 50.0%
- Projected retiree demographics:

| Year | Pre-65 Outdoor Retirees Number | Average Age | Pre-65 Indoor Retirees Number | Average Age |
|---|---|---|---|---|
| 2020 | 527 | 59.1 | 105 | 63.1 |
| 2021 | 586 | 58.9 | 106 | 62.9 |
| 2022 | 592 | 59.3 | 112 | 62.8 |
| 2023 | 608 | 59.8 | 114 | 62.7 |

Calculate the contribution required from:

(i) Outdoor employers

(ii) Indoor employers

State any assumptions and show your work.

### Explanation

Successful candidates made the following assumption to calculate the contribution correctly for both the indoor and outdoor employers:

- Annual benefit payments occur mid-year (i.e. assume uniform distribution of claims). This assumption is critical to calculate the present value correctly.

Successful candidates were able to calculate the following correctly:

1. Trending

- Trending starts at 6.5% and then decreases by 0.125% each year thereafter, so as an example:
- Year 2022: 1.0000 x 1.0650 x 1.06375 = 1.1329

2. Aging

- Year 2020 (Indoor):

Aging $\mathrm{Factor}^{(AverageAge-55)}$ = $1.02^{(59.1-55)}$ = 1.0846

- Year 2020 (Outdoor):

Aging $\mathrm{Factor}^{(AverageAge-55)}$ = $1.02^{(63.1-55)}$ = 1.174

- This calculation is repeated for years 2021 – 2023 using the average age for each year.

3. Present value

- Successful candidates calculated the Total Costs prior to calculating the present value.
- Total Costs = Total Claims Cost x Count x Trend x Aging
- Then the present value was calculated as:

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gh201c-ghfvc-2020f-q3-1.png)

- For 2020 (Indoor):

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gh201c-ghfvc-2020f-q3-2.png)

4. The sum of the present value from 2020 through 2023 represented the total contribution for the employer.

| Year | Base Claims Cost | Count | Trend | Aging | Total Costs | Present Value |
|---|---|---|---|---|---|---|
| 2020 | \$1,500 | 527 | 1.0000 | 1.0846 | \$857,359 | \$846,839 |
| 2021 | \$1,500 | 586 | 1.0650 | 1.0803 | \$1,011,298 | \$974,526 |
| 2022 | \$1,500 | 592 | 1.1329 | 1.0889 | \$1,095,426 | \$1,029,848 |
| 2023 | \$1,500 | 608 | 1.2037 | 1.0997 | \$1,207,240 | \$1,107,287 |
| | | | | | | \$3,958,500 |

Each year --> discount to 1/1/2020

Part (ii): Calculate contribution for outdoor employers:

| Year | Base Claims Cost | Count | Trend | Aging | Total Costs | Present Value |
|---|---|---|---|---|---|---|
| 2020 | \$900 | 105 | 1.0000 | 1.1740 | \$110,941 | \$109,580 |
| 2021 | \$900 | 106 | 1.0650 | 1.1693 | \$118,806 | \$114,486 |
| 2022 | \$900 | 112 | 1.1329 | 1.1670 | \$133,270 | \$125,291 |
| 2023 | \$900 | 114 | 1.2037 | 1.1647 | \$143,842 | \$131,933 |
| | | | | | | \$481,291 |

Each year --> discount to 1/1/2020

> [!note] Editor's note
> The labels are swapped. Average age 59.1 and 527 retirees belong to the outdoor group, so \$846,839 is the outdoor cost and \$109,580 the indoor one.

### Examiner Report

Successful candidates were able to demonstrate that they could understand three key calculations and then repeat them for each of the 4 years. The three calculations were trending, aging and the present value. The calculations were similar for both the Outdoor and Indoor employers.

## Part d (1 point)

Calculate the 2020 tax return refund the employers would receive under the following scenarios:

(i) All employers participate in the ELHT

(ii) Only the outdoor employers participate in the ELHT

State any assumptions and show your work.

### Explanation

(i) Successful candidates were able to recognize that if all employers participate, then multi-employer rules apply (since min. 15 employers reached).

- Under multi-employer trusts, employers can deduct the full value of the contribution.
- Refund would be 40% of the total indoor and outdoor contributions calculated in part c in 2020.

= 40% x (846,839 + 109,580) = \$382,568

(ii) In this case, the multi-employer rules would NOT apply

- The employer deduction is limited to the benefits paid out that year.
- The refund would be 40% of the 2020 costs, calculated in c, for outdoor employers only.

= 40% x (109,580) = \$54,790

> [!note] Editor's note
> In (i), the whole contribution of \$4,439,790 is paid and deductible in 2020, so the refund is 40% of it, \$1,775,916, not \$382,568. In (ii), the outdoor cost is \$846,839, and 40% of it is \$338,735, not \$54,790.

### Examiner Report

Successful candidates were required to identify if the multi-employer trust rules applied or not. The ability to recognize the differences allowed the candidate to apply the correct percentage to the result in C.

## Part e (3 points)

A final decision was made to include both indoor and outdoor employers in the ELHT. The pandemic of 2020 significantly altered actual and expected experience as follows:

- In 2020:
  - The claims experience was 50% of the original projected amount
  - The assets had no return
- In 2021:
  - The claims experience is expected to rebound to 90% of the original projected amount
  - The annual return on assets is expected to be 45% due to a financial market boom

Calculate the expected asset balance at the end of 2021. State any assumptions and show your work.

### Explanation

| Line Item | Amount | Comments |
|---|---|---|
| Trust balance at 1/1/2020: | \$ 4,439,790 | --> from c (indoor & outdoor) employer contributions |
| 2020 claims costs: | \$ 484,150 | --> from c, multiplied by 50% |
| 2020 trust income: | \$ - | --> no income for trust |
| Amount subject to tax: | \$ - | --> Since there is no income for the trust it is not subject to tax |
| Taxes owed: | \$ - | --> taxes are owed are at the highest marginal tax rate per the study note, given as 50% in the stem |
| 2020 carry-forward deduction: | \$ (484,150) | --> candidate will need to recognize unused deductions can be carried forward |
| Trust balance at 1/1/2021: | \$ 3,955,640 | --> prior balance, less benefit costs, plus income, less taxes |
| 2021 claims costs: | \$ 1,017,094 | --> from c, multiplied by 90% |
| 2021 trust income: | \$ 1,551,192 | --> big return for trust, well in excess of costs |
| Amount subject to tax, net of any carry forwards: | \$ 49,948 | --> the net income is offset against the carry-forward from the prior year; if candidate gives no consideration to the carry-forward |
| Taxes owed: | \$ 24,974 | --> taxes are owed are at the highest marginal tax rate per the study note, given as 50% in the stem |
| Trust balance at 1/1/2022: | \$ 4,464,765 | --> prior balance, less benefit costs, plus income, less taxes |

### Examiner Report

Successful candidates understood that the starting point for the answer was the sum of the Indoor and Outdoor Employer contributions from C. Once a student understood where to start, they would apply the rules in the study note to the individual components to calculate the balances and carry forward amounts.
