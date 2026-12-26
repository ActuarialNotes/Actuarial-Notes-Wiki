---
id: "f1ret-an-149"
exam: "Exam F1RET"
topic: "Actuarial Equivalence"
learning_objective: "Retirement benefits and pension mathematics"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Actuarial+Equivalence
  - Concepts/Optional+Form+of+Payment
  - Concepts/Early+Retirement
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:5e830848c1ab4a776ba326913810bc1a36747a4de9ea68408efed16c76a59bde
  sources:
    - "SOA, Exam RET 301 curated past exam solutions, RETFRC Fall 2022 Q8, pp. 114-117 (equivalent early pension, optional form, level income option), sha256:c5007e0bb0f2f3fbc314b39d0453accf352c1de7e3d58d6e89b2a037f0c1b26b — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-301-solutions.pdf"
    - "Ontario, Pension Benefits Act, R.S.O. 1990, c. P.8, s. 44(2), sha256:62ea1c41c5ce6c8a10ef94c938ce4b51ee6fd8860aa9c786c2444efba88a4751 — https://www.ontario.ca/laws/statute/90p08"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ret/f1ret-an-149.md
---

A member retires at 58. She has earned a pension of \$36,000 a year, payable for her life from age 65. The plan lets her start it early or change its form, in each case at an actuarially equivalent amount. Payments are monthly, and the plan's factors at age 58 for \$1 a year are:

| Benefit | Factor |
| :--- | ---: |
| For life, starting at 65 | 9.70 |
| For life, starting now | 17.10 |
| For life starting now, with 60% continuing to her spouse | 18.90 |
| From now to age 65 only | 5.85 |

## Part a (1.5 points)

Calculate the pension she can receive from now for her life only.

### Answer

20,421

### Explanation

$$36{,}000 \times \frac{9.70}{17.10} = \$20{,}421$$

Both factors are taken at 58. The reduction is 43%, or about 6.2 percentage points for each year before 65.

## Part b (1.5 points)

Calculate the pension from now with 60% continuing to her spouse.

### Answer

18,476

### Explanation

The value being shared out is still ${}36{,}000(9.70) = \$349{,}200$, so the pension is ${}349{,}200/18.90 = \$18{,}476$ a year. The spouse would receive \$11,086 a year.

An answer of \$32,571 converts the full \$36,000 and forgets the early start.

## Part c (2 points)

She prefers a pension for her life only that is \$9,000 a year higher until 65, when her government pensions begin. Calculate the pension payable from 65.

### Answer

17,342

### Explanation

Let $L$ be the lifetime pension. Then ${}17.10L + 9{,}000(5.85) = 349{,}200$, so

$$L = \frac{349{,}200 - 52{,}650}{17.10} = \$17{,}342$$

She receives \$26,342 a year to 65 and \$17,342 after. Subtracting \$9,000 from the answer to part a gives \$11,421, which ignores that the extra amount is paid for only 7 years.

## Part d (2 points)

The plan text fixes these factors, which were set when interest rates were 6%. Rates are now 4%. Determine whether part a's pension is still equivalent, and who gains if it isn't.

### Explanation

**Sample answer**

It isn't. A lower rate raises the value of both pensions, and raises the value of the later one by proportionately more, because its payments are further away. The true ratio of the two factors is now higher than 9.70/17.10, so an equivalent pension from 58 would be larger than \$20,421.

A member who retires early under the old factors gives up more than she receives. The plan gains, and through it the sponsor. The adjustment for the survivor pension has an error in the other direction. The spouse's payments come last, so at 4% the reduction for them should be larger.

Source: Actuarial Notes, *Actuarial Equivalence* and *Optional Form of Payment*.
