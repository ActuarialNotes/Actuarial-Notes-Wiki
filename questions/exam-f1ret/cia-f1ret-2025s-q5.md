---
id: "cia-f1ret-2025s-q5"
exam: "Exam F1RET"
topic: "Plan Amendment"
learning_objective: "Retirement benefits and pension mathematics"
difficulty: hard
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Plan+Amendment
  - Concepts/Pension+Indexation
  - Concepts/Ancillary+Benefit
  - Concepts/Actuarial+Gain+and+Loss
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:6f17c224d08bf5a48d56c861d57c15a9248425e00f68b201d72d2f48b0dc3f49
  sources:
    - "CIA, Exam FCIA-1: Retirement benefits, June 2025, exam booklet, Q5, pp. 10-12, sha256:dcd42a5b3a9a579c1dfe8d0ea3d587de4a49f456f243a48b6f85abca0375666f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=June%202025%20F1RET%20Exam.pdf"
    - "CIA, F1RET June 2025 sample solutions (workbook), Q5a, sha256:ed77c186cc64f927cb7e4dad6990fbefe3b575db43d08686ea7184cc29b70587 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816605&fid=816608#member=F1RET%20Sample%20Solutions.xlsx"
    - "Society of Actuaries, Economic Scenario Generators: A Practical Guide (2016), pp. 19, 55-56 and 83-85, sha256:48299317cc405120ddcde6f3823eb2d290dd29ae94974b5e721b80581e4f95dd — https://www.soa.org/globalassets/assets/Files/Research/Projects/research-2016-economic-scenario-generators.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-f1ret/cia-f1ret-2025s-q5.md
---

Consider the following information regarding a retirement program:

| Table 1: Plan information Normal retirement benefits | \$10,000 per year, payable annually for life at age 65 at the beginning of each year |
|---|---|
| Assumed discount rate | 7% |
| Assumed retirement age | 65 |
| Pre-retirement decrements | Death |

Consider the following three active participants in the plan:

| Table 2: Participant data Participant | Age as of valuation date |
|---|---|
| Participant 1 | 50 |
| Participant 2 | 55 |
| Participant 3 | 60 |

The valuation date is December 31, 2024.

Effective on the valuation date, the plan is amended to provide automatic post-retirement adjustments that will increase each annual payment by 2.88% of the preceding payment. You are also given the following information:

| Annual discount rate | ä${}_{65}$ |
|---|---|
| 3.0% | 11.70 |
| 4.0% | 10.82 |
| 5.0% | 10.04 |
| 7.0% | 8.74 |

and

| Age x | $l_{x}$ |
|---|---|
| 50 | 8537.478 |
| 55 | 4607.234 |
| 60 | 2485.171 |
| 65 | 1337.091 |

## Part a (2 points)

Calculate the increase in the present value of future benefits (PVFB) pursuant to the plan amendment. Please use the "F1RET Q5a" tab in the Excel sheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

| Prior to Amendment |  |  |  |  |  | 51382.58757 |
|---|---|---|---|---|---|---|
| Member 1 | Age | Benefit (payable at 65) | v | l65/ lx | Annuity | PVFB |
| 2 | 50 | 10000 | 0.3624460196 | 0.1566142835 | 8.74 | 4961.19315 |
| 3 | 55 | 10000 | 0.5083492921 | 0.290215561 | 8.74 | 12894.19848 |
|  | 60 | 10000 | 0.7129861795 | 0.5380277655 | 8.74 | 33527.19595 |

Post Amendment

|  |  |  | using 7 as pre retirement no indexing |  | 0.0400466563 | 63610.93794 |
|---|---|---|---|---|---|---|
| Member 1 | Age | Benefit (payable at 65) | v | l65/ lx | Indexed Annuity | PVFB |
| 2 | 50 | 10000 | 0.3624460196 | 0.1566142835 | 10.82 | 6141.889002 |
| 3 | 55 | 10000 | 0.5083492921 | 0.290215561 | 10.82 | 15962.84068 |
|  | 60 | 10000 | 0.7129861795 | 0.5380277655 | 10.82 | 41506.20826 |

Increase due to Amendment: 12228.35036

## Part b (2 points)

You have gathered the relevant actuarial quantities to perform the valuation of an ancillary benefit for a retiree aged over 65, (x):

**Table 4: Relevant actuarial quantities**

| Variables | Actuarial notation | Value |
|---|---|---|
| Interest rate | i | 5.50% |
| Age of the retiree | x | x |
| Age of the spouse | y | y |
| Individual life annuity due | | 6.96 |

payable to the life aged (x)

Individual life annuity due 6.85 payable to the life aged (x+1)

Individual life annuity due 8.85 payable to the life aged (y)

Individual life annuity due 8.65 payable to the life aged (y+1)

Joint life annuity due payable 6.25 to the life aged (x) and (y)

The benefit provided by the plan is described below:

| Annual pension benefit | \$10,000 per year paid at the beginning of each year |
|---|---|
| Form of benefit | Life annuity for the retiree with 50% continuing for the life of the spouse |

Complete the table below by calculating values i., ii., iii. and iv. Please use the "F1RET Q5b" tab in the Excel sheet to provide your answer.

| Actuarial quantities | Actuarial notation | Values |
|---|---|---|
| Probability that life age (x) survives to age (x+1) | | i. |
| Probability that life age (y) survives to age (y+1) | | ii. |
| Joint life annuity due payable to the life aged (x+1) and (y+1) | | iii. |
| Present value of the future benefits (PVFB) at time t=0 | $\mathrm{PVFB}_{0}$ | iv. |

### Explanation

No solutions deemed sufficient were available.

*Solution by Actuarial Notes (not yet checked by a person). The CIA published no answer to this part. Its figures are computed from the question's own data, not typed.*

Each annuity-due pays 1 now and then the same annuity a year later if the life survives, for example

$$\ddot{a}_x = 1 + v\,p_x\,\ddot{a}_{x+1}$$

Solve each of these for the missing term, with a growth factor of 1.055.

- **i.** $p_x = (6.96 - 1)(1.055) / 6.85$, or **0.91793**
- **ii.** $p_y = (8.85 - 1)(1.055) / 8.65$, or **0.95743**
- **iii.** With independent lives, the joint annuity needs both to survive: $\ddot{a}_{x+1:y+1} = (6.25 - 1)(1.055) / (0.91793 \times 0.95743)$, or **6.3023**

The pension pays 10,000 while the retiree is alive. After the retiree's death it pays 50% of that while the spouse is alive, which is the spouse's annuity less the joint annuity.

- **iv.** $\mathrm{PVFB}_0 = 10{,}000\,[6.96 + 0.50(8.85 - 6.25)]$, or **\$82,600**

## Part c (1 point)

Assume that both lives, retiree (x) and their spouse (y), are still alive after a year (t=1).

Calculate the PVFB and the mortality gain or loss at time t=1. Please use the "F1RET Q5c" tab in the Excel sheet to provide your answer.

| Actuarial quantity | Actuarial notation | Values |
|---|---|---|
|  |  | i. |
|  |  | ii. |
|  |  | iii. |
|  | PVFB0 | iv. |

### Explanation

No solutions deemed sufficient were available.

*Solution by Actuarial Notes (not yet checked by a person). The CIA published no answer to this part. Its figures are computed from the question's own data, not typed.*

**PVFB at time 1.** Both lives have survived, so use the annuities one year on from part (b).

$$\mathrm{PVFB}_1 = 10{,}000\,[6.85 + 0.50(8.65 - 6.3023)] = \$80{,}239$$

**Expected value at time 1.** The plan pays 10,000 at time 0, and the rest earns 5.5%.

$$(82{,}600 - 10{,}000)(1.055) = \$76{,}593$$

**Mortality loss.** The actual liability is larger than the expected one, because the expected one allowed for one or both lives to die during the year.

$$80{,}239 - 76{,}593 = \$3{,}646$$

There is a **mortality loss of about \$3,646**. It assumes that interest is earned as expected, so mortality is the only source of the difference.

## Part d (2 points)

The participants of a defined contribution pension plan approached the sponsors to request that the plan introduce a minimum benefit on early withdrawal that is equal to the return of the contributions (both participant and employer contributions) adjusted for the cost of inflation. The sponsors have approached you to request your advice.

Explain how the above guarantee functions and how you would value the cost of this guarantee by outlining the model and any relevant assumptions. Please use the textbox in Brightspace to provide your answer.

### Explanation

No solutions deemed sufficient were available.

*Solution by Actuarial Notes (not yet checked by a person). The CIA published no answer to this part.*

**How the guarantee works.** A member who leaves early receives the larger of two amounts:

- the account, which is the contributions with the investment returns they earned
- the floor, which is the contributions indexed to inflation from the date each was paid.

The plan pays the shortfall, so its cost on withdrawal is

$$\max(\text{floor} - \text{account},\ 0)$$

This is a put option on the account whose strike price rises with inflation. The member keeps the investment gains and the sponsor covers the losses in real terms. The cost is zero when returns beat inflation and can be large after a fall in the market.

**How I would value it.** The payoff isn't linear, so one set of average assumptions would miss most of the cost. An average return above inflation gives a cost of zero. I would use a stochastic model.

1. Simulate inflation, bond returns and equity returns together, with an economic scenario generator calibrated to market prices, because a guarantee is being valued.
2. In each scenario, project each member's contributions, account and floor to each possible date of withdrawal.
3. Multiply the shortfall at each date by the probability of leaving then.
4. Discount at the scenario's risk-free rate, and average over the scenarios.

I would run the model again with a real-world calibration, to show the sponsor how often the guarantee pays and how large the payments are in a bad year.

**Assumptions**

- Withdrawal rates by age and service, and whether more members leave when the guarantee is worth something
- Retirement and death, if the guarantee also applies then
- Salary growth and the contribution rates of the member and the employer
- The members' investment choices, since a riskier fund makes the guarantee dearer
- Inflation, its volatility and its correlation with the returns
- Expenses, and a margin for the risk that can't be hedged

**Advice.** The guarantee puts investment and inflation risk back on the sponsor of a defined contribution plan, and it rewards members who take more risk. It also turns the plan into a hybrid. The sponsor could limit the cost with a cap on the indexation, a minimum period of membership, a limit on the investment choices, or a guarantee of the contributions without inflation.

Sources: [Society of Actuaries, Economic Scenario Generators: A Practical Guide (2016)](https://www.soa.org/globalassets/assets/Files/Research/Projects/research-2016-economic-scenario-generators.pdf), section 5.1 (p. 56), on market-consistent scenarios for valuing an investment guarantee.
