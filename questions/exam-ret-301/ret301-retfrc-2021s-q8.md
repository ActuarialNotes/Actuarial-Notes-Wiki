---
id: "ret301-retfrc-2021s-q8"
exam: "Exam RET-301"
originally_exam: "Exam RETFRC"
topic: "Actuarial Equivalence"
learning_objective: "Methods"
difficulty: medium
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Actuarial+Equivalence
  - Concepts/Commuted+Value
  - Concepts/Plan+Member+Rights
points: 8
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:e7ef0cf92836ef7568c0e61f4105db2c9af1dfd2b8c6a16173de28af4f659d9d
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ret-301/ret301-retfrc-2021s-q8.md
---

You are given the following information for a member terminating from a single-employer defined benefit pension plan registered in Ontario:

**Member data:**

| Date of birth Date of termination | January 1, 1966 January 1, 2021 |
|---|---|
| Pensionable service (years) | 10 |
| Eligibility service (years) | 11 |
| Accrued benefit | \$ 25,000 |

**Plan provisions:**

| Normal retirement age | Age 65 |
|---|---|
| Normal retirement benefit | 1.5% times the sum of earnings for each year of pensionable service |
| Eligibility for early retirement | Age 55 |
| Early retirement benefit | Unreduced with 80 age-plus-service points (service based on Eligibility service); otherwise 2% per year from age 65 |
| Termination benefit | Deferred pension starting at age 65 Payable from age 55 in accordance with the Early retirement benefit |
| Portability | Participants may choose a lump-sum commuted value in lieu of an immediate or deferred pension at all ages |
| Cost-of-living adjustments | 50% of CPI, pre- and post-retirement |

**Additional information:**

| Month | V122542 (7 year) | V122544 (long) | V122553 (real) | Mid-Term Provincial Bond Index | Mid-Term Corporate Bond Index | Long-Term Provincial Bond Index | Long-Term Corporate Bond Index |
|---|---|---|---|---|---|---|---|
| January 2021 | 1.32% | 1.45% | 0.15% | 1.81% | 2.42% | 2.21% | 2.94% |
| December 2020 | 1.63% | 1.67% | 0.32% | 2.24% | 2.99% | 2.54% | 3.39% |
| November 2020 | 1.50% | 1.58% | 0.31% | 2.06% | 2.75% | 2.40% | 3.21% |

| Month | Mid-Term Federal Non-Agency Bond Index | Long-Term Federal Non-Agency Bond Index |
|---|---|---|
| January 2021 | 1.38% | 1.53% |
| December 2020 | 1.71% | 1.76% |
| November 2020 | 1.57% | 1.67% |

**Annuity factors:**

| ä${}_{55}^{(12)}$ | 23.9 |
|---|---|
| 1\|ä${}_{55}^{(12)}$ | 22.9 |
| 2\|ä${}_{55}^{(12)}$ | 22.0 |
| 3\|ä${}_{55}^{(12)}$ | 21.0 |
| 4\|ä${}_{55}^{(12)}$ | 20.0 |
| 5\|ä${}_{55}^{(12)}$ | 19.2 |
| 6\|ä${}_{55}^{(12)}$ | 18.3 |
| 7\|ä${}_{55}^{(12)}$ | 17.4 |
| 8\|ä${}_{55}^{(12)}$ | 16.5 |
| 9\|ä${}_{55}^{(12)}$ | 15.7 |
| 10\|ä${}_{55}^{(12)}$ | 14.9 |

## Part a (4 points)

Calculate the commuted value interest rates under Section 3500 of the Canadian Institute of Actuaries' Standards of Practice as at the member's date of termination.

### Explanation

- Annualize published figures: (1+i/2)^2-1

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ret301-retfrc-2021s-q8-1.png)

- Calculate midterm real rate: 0.31%
- Calculate Spread components:

PS1-10 = (Canada Mid-term provincial bond index yield, annualized) – (Canada Mid-term federal non-agency bond index yield, annualized) = 2.25%-1.72% = 0.54%

CS1-10 = (Canada Mid-term corporate bond index yield, annualized) – (Canada Mid-term federal non-agency bond index yield, annualized) = 3.01% - 1.72% = 1.31%

PS10+ = (Canada Long-term provincial bond index yield, annualized) – (Canada Longterm federal non-agency bond index yield, annualized) = 2.56% - 1.77% = 0.79%

CS10+ = (Canada Long-term corporate bond index yield, annualized) – (Canada Longterm federal non-agency bond index yield, annualized) = 3.42% - 1.77% = 1.65%

- Calculate the spreads:

s1-10 = (0.667 \* PS1-10) + (0.333 \* CS1-10) = 0.667\*0.54%+1.31%\*0.333) = 0.79% s10+ = (0.667 \* PS10+) + (0.333 \* CS10+) = 0.667\*0.79%+1.65%\*0.333) = 1.08%

- Calculate the non-indexed rates:

i1-10 = i7 + s1-10 = 1.64% + 0.79% = 2.43% (rounded to 2.40%)

i10+ = iL + 0.5 \* (iL – i7 ) + s10+ = 1.68% + 0.5\*(1.68%- 1.64%) + 1.08% = 2.78% (2.80% rounded)

- Calculate the implied inflation:

c1-10 = (1+i7) / (1+r7) – 1 = 1.32%

c10+ = (1+iL + 0.5 \* (iL – i7)) /(1+rL + 0.5 \* (rL – r7)) – 1 = 1.37%

- Calculate the indexed rates:

i50%(1-10) = (1+ i1-10)/(1+ 0.5\*c1-10)-1 = 1.80% (rounded)

i50%(10+) = (1+ i10+)/(1+ 0.5\*c10+)-1 = 2.10% (rounded)

### Examiner Report

Commentary listed underneath question component.

Overall, candidates struggled with the details of the calculation and most candidates failed to receive full marks due to one or more of the following:

- Failing to annualize the semi-annual published rates
- Failing to recognize the one-month lag required by the standard
- Incorrectly calculating the spread on provincial and federal bonds – in many cases a spread was not calculated, and the candidate used one of the provincial or federal bond rates in place of the spread
- Final rates were not rounded

## Part b (4 points)

Calculate the commuted value at the member's date of termination assuming the member terminated:

(i) Voluntarily; and

(ii) Involuntarily.

### Explanation

Grow-In (Involuntary Term) No Grow-In

Annuity

| | Factor | Points | Reduction Reduced Factor | | Points | Reduction Reduced Factor | |
|---|---|---|---|---|---|---|---|
| Immediate | 23.9 | 66 | 0.8 | 19.1 | 66 | 0.8 | 19.1 |
| Deferred to 56 | 22.9 | 68 | 0.82 | 18.8 | 67 | 0.82 | 18.8 |
| Deferred to 62 | 17.4 | 80 | 1 | 17.4 | 73 | 0.94 | 16.4 |
| Deferred to 65 | 14.9 | 86 | 1 | 14.9 | 76 | 1 | 14.9 |

| | Grow In (Involuntary Term) | No-Grow-In |
|---|---|---|
| Best Age | 55 | 55 |
| EURA | 62 | 65 |
| CV | (0.5\*19.12+0.5\*17.40)\*25000 = 456,500 | (0.5\*19.12+0.5\*14.90)\*25000 = 425,250 |

### Examiner Report

Candidates either did well on Part B or they scored poorly as they failed to calculate the CV under the CV standard effective December 1, 2020 or did not understand how grow-in impacted the CV calculation under the involuntary termination situation
