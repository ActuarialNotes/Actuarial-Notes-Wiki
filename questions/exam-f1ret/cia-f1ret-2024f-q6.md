---
id: "cia-f1ret-2024f-q6"
exam: "Exam F1RET"
topic: "Normal Cost"
learning_objective: "Retirement benefits and pension mathematics"
difficulty: hard
type: multi-part
no_solution: true
year: 2024
session: Fall
wiki_link:
  - Concepts/Normal+Cost
  - Concepts/Actuarial+Gain+and+Loss
  - Concepts/Actuarial+Accrued+Liability
  - Concepts/Hybrid+Plan
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-26
  last_checked_by: agent:validate-v1
  content_hash: sha256:115e7314eba8874edcd2068ff4a4fa934eb90179bf60200ec6e5f598c7130996
  sources:
    - "CIA FCIA Exam 1-RET, September 2024, exam paper, Question 6, p.14-17, https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=616982&fid=616983, sha256 73019b8f6585fd683b7d4376813da9a523f93315032f237f0e99ac69f03c466f"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ret/cia-f1ret-2024f-q6.md
---

You are a consulting actuary. One of your clients is a Canadian-based pension fund that sponsors a contributory pension plan. You have gathered various information that would allow you to perform an actuarial valuation of the liabilities and a profit or loss assessment of the client's pension fund. You have gathered the following information:

The plan provisions:

**Table 1: Plan provisions**

| | |
|---|---|
| Normal retirement benefit (\$ amount per each month of service) | 15 |
| Actuarial cost method | Traditional unit credit |

The actuarial assumptions:

**Table 2: Actuarial assumptions**

| | |
|---|---|
| Valuation interest rate per year | 6% |
| Pre-retirement termination other than death | None |
| Retirement age | 65 |
| Initial valuation date | January 1, 2024 |
| Only decrement | Death |

The table for the mortality assumptions from age 60 to age 65, and the monthly annuity due:

**Table 3: Mortality and monthly annuity due**

| Age (x) | l(x) | Monthly annuity due (x; 6%) |
|---|---|---|
| 60 | 10,000 | 9.94 |
| 61 | 9,794 | 9.71 |
| 62 | 9,576 | 9.49 |
| 63 | 9,347 | 9.26 |
| 64 | 9,107 | 9.02 |
| 65 | 8,858 | 8.79 |

The participants data:

**Table 4: Participants data**

| | |
|---|---|
| Number of participants | 100 |
| Common current age (x) | 60 |
| Hire date | January 1, 2014 |

The pension fund holds an asset portfolio that has a market value of \$1 million on the initial valuation date (January 1, 2024).

## Part a (3 points)

Using the attached Excel file to submit your work, perform the following tasks:

**(i)** (1.00 point) Using the attached Excel file to provide your answer, calculate the per participant normal cost and the total normal cost for the pension fund as of the initial valuation date.

**(ii)** (1.00 point) Using the attached Excel file to provide your answer, calculate the per participant accrual liability and the total accrual liability for the pension fund as of the initial valuation date.

**(iii)** (0.50 point) Using the attached Excel file to provide your answer, calculate the total unfunded accrued liability as of the initial valuation date.

**(iv)** (0.50 point) Using the attached Excel file to provide your answer, calculate the expected per participant normal cost when a participant turns 61.

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part b (2.5 points)

It is one year later and the new valuation of the pension plan is due, with a valuation date of January 1, 2025. Only 90 participants have survived. The market value of the asset portfolio has dropped to \$900,000 and an additional contribution of \$75,000 has been made to the asset portfolio. As a result, the market value of the asset portfolio including this contribution is \$975,000.

Using the attached Excel file to submit your work, perform the following tasks:

**(i)** (0.75 point) Using the attached Excel file to provide your answer, calculate the total accrual liability as of valuation date January 1, 2025.

**(ii)** (0.75 point) Using the attached Excel file to provide your answer, calculate the unfunded accrued liability as of valuation date January 1, 2025.

**(iii)** (1.00 point) Using the attached Excel file to provide your answer, calculate the gain/loss for the fund.

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part c (1 point)

Your client would like to change the structure of the above contributory retirement benefit. He is considering the following plans:

1) Plan 1: A lump-sum payment to the employee at retirement

2) Plan 2: A hybrid plan

3) Plan 3: A combination plan

As a Canadian-based sponsor, your client expects that your recommendation will be aligned with Canadian best practices and regulation.

**(i)** (0.5 point) Explain the advantages of offering the lump-sum payment (Plan 1), from the perspective of each of the employer and member. Please use the BrightSpace textbox to provide your answer.

**(ii)** (0.5 point) Explain the reasons why you should not advise the client to offer either Plan 2 or Plan 3. Please use the BrightSpace textbox to provide your answer.

### Explanation

No answer yet. The CIA published this paper without solutions.

## Part d (2.5 points)

The client has been advising its retirees to participate in a special post-retirement savings program tailored to help retirees accumulate funds from retirement until age 70. Instead of investing directly into the stock market and suffer from economic losses, the retirees invest in the fund with the following characteristics:

- Initial fund value: The initial fund value is \$1.00.
- Annual minimum return: The fund credits a minimum guaranteed rate of 2%.
- Maturity of the fund: The fund matures in five years.
- Contribution to the fund: Every participant to the fund pays \$1,000.00 into the fund at the beginning of every year.
- No death benefit provision: The fund does not pay a benefit on death.
- Survival benefit provision: At maturity, the survivors share the proceeds of the fund equally.

The client has indicated that 100 retirees (all aged 65), are willing to participate in the above post-retirement savings program. However, John, who is aged 65, has indicated that he is not going to participate in the program. John has found a market portfolio that exactly replicates the fund strategy. Assume John also contributes \$1,000 per year to this portfolio. Assume the following mortality table for the 100 participants:

Table 5: Mortality assumption for the 100 participants to the post-retirement savings program

| x (Age) | l(x) |
|---|---|
| 65 | 100 |
| 66 | 98 |
| 67 | 94 |
| 68 | 88 |
| 69 | 82 |
| 70 | 76 |

You are interested in the per survivor account value of this fund. You run a Monte-Carlo Simulation (MCS) to project the fund values at the end of each year. Consider the following scenario:

**Table 6: MCS scenario evolution of the fund over the five-year period**

| Time (year) | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Fund value | 1.000 | 1.020 | 1.100 | 1.015 | 1.000 | 1.065 |

Using the attached Excel file to submit your work, perform the following tasks:

**(i)** (1.5 points) Using the attached Excel file to provide your answer, calculate the amount available to each surviving participant at the maturity of the program (t=5). Provide your answer per dollar of contribution to the fund.

**(ii)** (1.0 point) Using the attached Excel file to provide your answer, calculate the mortality gain/loss to John for not participating to the post-retirement program under the above economic scenario and mortality assumption (assume John is alive at time t=5). Provide your answer per dollar of contribution to the fund.

### Explanation

No answer yet. The CIA published this paper without solutions.
