---
id: "ret201-retfrc-2021s-q2"
exam: "Exam RET-201"
originally_exam: "Exam RETFRC"
topic: "Actuarial Cost Method"
learning_objective: "Methods"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Actuarial+Cost+Method
  - Concepts/Normal+Cost
  - Concepts/Actuarial+Accrued+Liability
points: 11
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:e4cf459c11266dbd4e5d64cb6ac4fbbef93d5e68693c1e2b0a49d76e12b479c7
  sources:
    - "Exam RET 201 curated past exam questions, pp. 6-7, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf"
    - "Exam RET 201 curated past exam solutions, pp. 10-15, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-ret-201/ret201-retfrc-2021s-q2.md
---

Your client sponsors a non-contributory defined benefit pension plan. You are given:

**Plan Provisions:**

| | |
|---|---|
| Normal retirement benefit: | 2% of final year's earnings times years of service |
| Normal form of payment: | Life only, payable monthly in advance |
| Optional forms of payment: | Actuarially-equivalent to normal form |
| Normal retirement age: | Age 65 |
| Early retirement benefit: | 5% reduction for each year prior to age 65 |
| Termination benefit: | Deferred pension payable at age 65 or lump sum commuted value transfer from the plan Retirement from age 55 possible on an actuarially equivalent basis |

**Actuarial Assumptions and Methods:**

| | | |
|---|---|---|
| Interest rate: | 5% per year | |
| Salary increase rate: | 3% per year | |
| Retirement rates: | Age | Rate |
| | 60 | 25% |
| | 63 | 50% |
| | 65 | 100% |
| | All other ages | 0% |
| Termination rates: | Age | Rate |
| | 40 | 3% |
| | 45 | 2% |
| | All other ages | 0% |
| Pre-retirement mortality: | None | |
| Timing of decrements: | Beginning of year | |
| Actuarial cost method: | Aggregate | |
| Asset valuation method: | Market Value | |

**Participant Data at December 31, 2020:**

| | Member A | Member B | Member C |
|---|---|---|---|
| Age | 40 | 55 | 64 |
| 2020 Salary: | \$55,000 | \$65,000 | \$80,000 |
| Service: | 10 | 10 | 13 |

**Annuity Factors:**

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2021s-q2-1.png)

**Additional Information:**

Market value of assets as at December 31, 2020: \$450,000

## Part a (5 points)

Calculate the accrued liability and estimated normal cost of the plan, in dollars, as at December 31, 2020.

### Explanation

ALt = Ft (Aggregate Method)

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2021s-q2-2.png)

| i | 5% | v | =1/(1+i) | 0.9524 |
|---|---|---|---|---|
| ss | 3% | j | = (1+i)/(1+ss) | 1.94% |

Benefit at Retirement = 2% x salary x service

Member A:

| Age | Year | Salary | Benefit @ Ret | Svc | Red | Annuity | Deferral v (65 to | tpx | v | qt | qr | PVFB | PVFS |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 40 | 0 | \$55,000 | \$1,100 | 10 | 0.0% | 13.3 | 0.2953 | 100.0% | 1.00 | 3% | 0% | \$1,296 | |
| 45 | 5 | \$63,760 | \$1,275 | 15 | 0.0% | 13.3 | 0.2953 | 97.0% | 0.78 | 2% | 0% | \$1,457 | \$48,459 |
| 60 | 20 | \$99,336 | \$1,987 | 30 | 25.0% | 14.8 | | 95.1% | 0.38 | 0% | 25% | \$59,256 | \$35,589 |
| 63 | 23 | \$108,547 | \$2,171 | 33 | 10.0% | 14.1 | | 71.3% | 0.33 | 0% | 50% | \$105,511 | \$25,196 |
| 65 | 25 | \$115,158 | \$2,303 | 35 | 0.0% | 13.3 | | 35.6% | 0.30 | 0% | 100% | \$112,860 | \$12,122 |
| | | | | | | | | | | | | \$280,381 | \$989,964 |

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2021s-q2-3.png)

Member B:

| Age | Year | Salary | Benefit @ Ret | Svc | Red | Annuity | tpx | v | qt | qr | PVFB | PVFS |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 55 | 0 | \$65,000 | \$1,300 | 10 | 50.0% | 15.6 | 100.0% | 1.00 | 0% | 0% | \$0 |  |
| 56 | 1 | \$66,950 | \$1,339 | 11 | 45.0% |  | 100.0% | 0.95 | 0% | 0% | \$0 | \$63,762 |
| 57 | 2 | \$68,959 | \$1,379 | 12 | 40.0% |  | 100.0% | 0.91 | 0% | 0% | \$0 | \$62,547 |
| 58 | 3 | \$71,027 | \$1,421 | 13 | 35.0% |  | 100.0% | 0.86 | 0% | 0% | \$0 | \$61,356 |
| 59 | 4 | \$73,158 | \$1,463 | 14 | 30.0% |  | 100.0% | 0.82 | 0% | 0% | \$0 | \$60,187 |
| 60 | 5 | \$75,353 | \$1,507 | 15 | 25.0% | 14.8 | 100.0% | 0.78 | 0% | 25% | \$49,152 | \$59,041 |
| 61 | 6 | \$77,613 | \$1,552 | 16 | 20.0% |  | 75.0% | 0.75 | 0% | 0% | \$0 | \$57,916 |
| 62 | 7 | \$79,942 | \$1,599 | 17 | 15.0% |  | 75.0% | 0.71 | 0% | 0% | \$0 | \$42,610 |
| 63 | 8 | \$82,340 | \$1,647 | 18 | 10.0% | 14.1 | 75.0% | 0.68 | 0% | 50% | \$95,476 | \$41,798 |
| 64 | 9 | \$84,810 | \$1,696 | 19 | 5.0% | 13.6 | 37.5% | 0.64 | 0% | 0% | \$0 | \$41,002 |
| 65 | 10 | \$87,355 | \$1,747 | 20 | 0.0% | 13.3 | 37.5% | 0.61 | 0% | 100% | \$106,988 | \$20,111 |
|  |  |  |  |  |  |  |  |  |  |  | \$251,615 | \$510,331 |

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2021s-q2-4.png)

Member C:

| Age | Year | Salary | Benefit @ Ret | Svc | Red | Annuity | tpx | v | qt | qr | PVFB |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 65 | 1 | \$82,400 | \$1,648 | 14 | 0.0% | 13.3 | 100.0% | 0.95 | 0% | 100% | \$292,245 |

PVFS(C) = 1 x 80,000 x (1.03) x 0.9524 = \$78,476

| Total PVFB | \$824,242 | = sum of PVFB |
|---|---|---|
| Total PVFS | \$1,578,771 | = sum of PVFS |
| ALt = Ft | 450,000 | |
| NC (%) = | (PVFB - Ft)/PVFS = | 23.7% |
| NC (\$) = | NC (%) x sum of Sal 2021 | \$48,831 |

> [!note] Editor's note
> At ages 61 and 64 the present value of future salaries uses the survival rate of the year before (100% and 75%), not the 75% and 37.5% in the $_tp_x$ column. With the column's rates, Member A is 966,309, Member B is 475,350 and the total is 1,520,136. The normal cost is then 24.6% of pay, or about \$50,715, not 23.7% and \$48,831.

### Examiner Report

The candidate will be able to perform periodic valuations of ongoing plans, calculating normal cost and actuarial liability, using aggregate method. Further, candidate will be able to evaluate actual experience, including comparisons to assumptions (i.e., gain/loss analysis).

Candidate provided answer to this question in excel format, where the 'calculations' are done within the various cells. In order to get full points, candidate is still expected to show intermediate 'steps' to get to the final answers.

Candidate is expected to show the following steps to get full points:

- Correct formulas or methodology for aggregate method
- Calculation of PVFB
- Calculation of PVFS
- Calculation of AL
- Calculation of NC (% or \$ or both)

## Part b (6 points)

You are given:

| | |
|---|---|
| Fund rate of return during 2021: | 10% |
| Contribution made on December 31, 2021 | \$ 50,000 |
| Member A earned the following salary in 2021: | \$ 56,000 |
| Member B earned the following salary in 2021: | \$ 79,000 |
| Member C retired at January 1, 2021 and started collecting his monthly pension effective January 1, 2021 | |

Calculate the gains and losses by source for 2021.

### Explanation

**Member A:**

PVFB (2020) = 280,381 (from part (a))

PVFB (2021 – expected) = 280,381 x (1+i) = 294,400 where i = 5%

PVFB (2021 – expected sal) = 302,102 (see "expected salary" calculation below)

PVFB (2021 – actual sal) = 298,636 (see "actual" calculation below)

**Termination gain/loss PVFB = 302,102 – 294, 400 = 7,702 (loss)**

**Salary gain/loss PVFB = 298,636 – 302,102 = -3,466 (gain)**

Similarly,

| | 2020 | 2021 | 2021 | | |
|---|---|---|---|---|---|
| PFVS | Actual | Expected | Actual | | |
| Member A | 989,964 | 982,812 | 1,013,209 | 30,396 | Termination |
| | | 1,013,209 | 1,001,583 | -11,626 | Salary |

Where PVFS(2021) = 982,812 = 989,964 x (1+ss) – expected 2021 sal

ss = 3% and expected 2021 sal = 55,000 x (1.03)

Actual- Member A (expected salary)

| Age | Year | Salary | Benefit @ Ret | Svc | Red | Annuity | Deferral v (65 to current age) | tpx | v | qt | qr | PVFB | PVFS |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 41 | 0 | \$56,650 | \$1,133 | 11 | 0.0% | 13.3 | 0.31007 | 100.0% | 1.00 | 0% | 0% | \$0 | |
| 45 | 4 | \$63,760 | \$1,275 | 15 | 0.0% | 13.3 | 0.31007 | 100.0% | 0.82 | 2% | 0% | \$1,578 | \$52,456 |
| 60 | 19 | \$99,336 | \$1,987 | 30 | 25.0% | 14.8 | | 98.0% | 0.40 | 0% | 25% | \$64,143 | \$38,524 |
| 63 | 22 | \$108,547 | \$2,171 | 33 | 10.0% | 14.1 | | 73.5% | 0.34 | 0% | 50% | \$114,213 | \$27,274 |
| 65 | 24 | \$115,158 | \$2,303 | 35 | 0.0% | 13.3 | | 36.8% | 0.31 | 0% | 100% | \$122,168 | \$13,122 |
| | | | | | | | | | | | | \$302,102 | \$1,013,209 |

Member A (actual)

| Age | Year | Salary | Benefit @ Ret | Svc | Red | Annuity | Deferral v (65 to current age) | tpx | v | qt | qr | PVFB | PVFS |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 41 | 0 | \$56,000 | \$1,120 | 11 | 0.0% | 13.3 | 0.31007 | 100.0% | 1.00 | 0% | 0% | \$0 | |
| 45 | 4 | \$63,028 | \$1,261 | 15 | 0.0% | 13.3 | 0.31007 | 100.0% | 0.82 | 2% | 0% | \$1,560 | \$51,854 |
| 60 | 19 | \$98,196 | \$1,964 | 30 | 25.0% | 14.8 | | 98.0% | 0.40 | 0% | 25% | \$63,407 | \$38,082 |
| 63 | 22 | \$107,302 | \$2,146 | 33 | 10.0% | 14.1 | | 73.5% | 0.34 | 0% | 50% | \$112,903 | \$26,961 |
| 65 | 24 | \$113,836 | \$2,277 | 35 | 0.0% | 13.3 | | 36.8% | 0.31 | 0% | 100% | \$120,766 | \$12,972 |
| | | | | | | | | | | | | \$298,636 | \$1,001,583 |

**Member B:**

PVFB (2020) = 251,615 (from part (a))

PVFB (2021 – expected sal) = 251,615 x (1+i) = 264,195 where i = 5%

PVFB (2021 – actual sal) = 311,747 (see calculation below)

**Salary gain/loss PVFB = 311,747 – 264,195 = 47,552 (loss)**

No termination gain/loss because no termination decrement

| | 2020 | 2021 | 2021 | | |
|---|---|---|---|---|---|
| PFVS | Actual | Expected | Actual | | |
| Member B | 510,331 | 468,897 | 553,292 | 84,394 | Salary |

| Age | Year | Salary | Benefit @ Ret | Svc | Red | Annuity | tpx | v | qt | qr | PVFB | PVFS |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 56 | 0 | \$79,000 | \$1,580 | 11 | 45.0% | | 100.0% | 1.00 | 0% | 0% | \$0 | |
| 60 | 4 | \$88,915 | \$1,778 | 15 | 25.0% | 14.8 | 100.0% | 0.82 | 0% | 25% | \$60,898 | \$73,151 |
| 63 | 7 | \$97,160 | \$1,943 | 18 | 10.0% | 14.1 | 75.0% | 0.71 | 0% | 50% | \$118,293 | \$51,787 |
| 65 | 9 | \$103,077 | \$2,062 | 20 | 0.0% | 13.3 | 37.5% | 0.64 | 0% | 100% | \$132,557 | \$24,917 |
| | | | | | | | | | | | \$311,747 | \$553,292 |

**Member C:**

PVFB (2020) = 292,254 (from part (a))

PVFB (2021 – expected sal) = 292,254 x (1+i) = 306,858 where i = 5%

PVFB (2021 – actual) = 262,808 (see calculation below)

Retirement gain/loss = 262,808 – 306,858 = -44,050 (retirement gain)

| | 2020 | 2021 | 2021 |
|---|---|---|---|
| PFVS | Actual | Expected | Actual |
| Member C | 78,476 | - | - |

Member C (actual)

| Age | Year | Salary | Benefit @ Ret | Svc | Red | Annuity | tpx | v | qt | qr | PVFB |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 65 | 0 | \$80,000 | \$1,600 | 13 | 5.0% | 13.3 | 100.0% | 1.00 | 0% | 100% | \$262,808 |

Member C annual retirement benefit = \$80,000 x 13 x 2% x .95 = 19,760

Investment Gain/loss:

Fund (expected)

= Fund (2020) x (1 + i) + contribution (end of year) – payment x (1+i/2)

= 450,000 x (1+5%) +50,000 – 19,760 x(1+5%/2)

= \$502,246

Fund (actual)

= Fund (2020) x (1 + ROR) + contribution (end of year) – payment x (1+ROR/2)

= 450,000 x (1+10%) +50,000 – 19,760 x(1+10%/2)

= \$524,252

Investment Gain = 524,252 – 502,246 = \$22,006

In summary,

|  | 2020 Actual | 2021 Expected | 2021 Actual | Diff | Source |
|---|---|---|---|---|---|
| Ft | 450,000 | 502,246 | 524,252 | 22,006 | Investment |
| PFVB |  |  |  |  |  |
| Member A | 280,381 | 294,400 | 302,102 | 7,702 | Termination |
|  |  | 302,102 | 298,636 | -3,466 | Salary |
| Member B | 251,615 | 264,196 | 311,747 | 47,551 | Salary |
| Member C | 292,245 | 306,858 | 262,808 | -44,050 | Retirement |
| PFVS |  |  |  |  |  |
| Member A | 989,964 | 982,812 | 1,013,209 | 30,396 | Termination |
|  |  | 1,013,209 | 1,001,583 | -11,626 | Salary |
| Member B | 510,331 | 468,897 | 553,292 | 84,394 | Salary |
| Member C | 78,476 | - | - | - |  |
| NC(%) | 23.7% | 25.0% | 22.4% |  |  |
| NC(\$) | 48,831 | 31,852 | 31,205 |  |  |

Each of the NC% and NC(\$) calculated using the corresponding formula of

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret201-retfrc-2021s-q2-5.png)

| | NC(%) | NC (\$) | |
|---|---|---|---|
| 31-Dec-20 | 23.70% | 48,831 | |
| Contributions | 1.31% | - 16,980 | =25.0% - 23.7% |
| Investment | -1.52% | - 1,930 | |
| Termination | 0.04% | 48 | |
| Salary | 1.73% | 5,175 | |
| Retirement | -2.83% | - 3,939 | |
| 31-Dec-21 | 22.44% | 31,205 | |
| | TRUE | TRUE | |

> [!note] Editor's note
> The present values of future salaries here carry the same slip at ages 61 and 64 as part (a).

### Examiner Report

Candidate is expected to show the following steps to get full points:

- Calculation of investment gain (assets only)
- Calculation of termination gain (PVFB and PVFS)
- Calculation of salary loss (PVFB and PVFS)
- Calculation of GL on retirement
- Capture impacts on total PVFB and PVFS
- Impact of contributions
- Gain/loss on NC (% or \$ or both)
