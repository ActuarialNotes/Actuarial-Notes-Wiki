---
id: "f1ret-an-171"
exam: "Exam F1RET"
topic: "Educational Note"
learning_objective: "Professionalism and standards of practice relative to plan funding"
difficulty: hard
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Educational+Note
  - Concepts/Hypothetical+Wind-Up+Valuation
  - Concepts/Actuarial+Assumptions
points: 7
verification:
  status: stale
  confidence: null
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f1ret
  content_hash: sha256:8553911dd822ff553d63e80b74d4d689ac7294b917343b3dcd08009a2193e1a8
  sources:
    - "CIA, Assumptions for Hypothetical Wind-Up and Solvency Valuations with Effective Dates on or after June 30, 2026 (September 24, 2026), sections 2 and 3, sha256:a8dc20c371010427b2dad0cbd1a36b79b7008c8f2f5e55e3463c0cd4289efdce — https://www.cia-ica.ca/publications/226099e/"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-f1ret/f1ret-an-171.md
---

You are preparing a hypothetical wind-up valuation as at June 30, 2026. The plan's 600 pensioners are assumed to be settled by a non-indexed annuity purchase. The pensioners' annuities would cost \$180 million at a rate of 4.93%, and the liability has a duration of 9.0.

The CIA's educational note for this date suggests a spread of 1.20% over the unadjusted CANSIM V39062 yield, which was 3.73%, with a standard mortality table and no adjustment for the group's own health. Three facts are on file:

- The pensioners worked in heavy industry. An experience study shows mortality well above the standard table.
- An insurer gave the plan a bona fide quote dated April 10, 2026, equal to a rate of 5.20% on the standard table.
- The sponsor asks for "the highest rate you can defend".

## Part a (1 point)

Estimate, with duration, the liability at the quote's rate of 5.20%, in \$ millions to one decimal place.

### Answer

175.6

### Explanation

The rate is 0.27% higher than ${}3.73\% + 1.20\% = 4.93\%$, so the liability falls by about ${}9.0(0.27\%) = 2.43\%$ to ${}180(1 - 0.0243) = \$175.6$ million.

## Part b (3 points)

Assess whether you should adopt 5.20%.

### Explanation

Points to make:

- The note allows a bona fide quote as the basis if the actuary judges it a more appropriate measure for the members it covers.
- It also urges caution when the quote's date differs from the valuation date. Here the gap is almost three months.
- I would ask how yields and the insurer's own pricing have moved since April 10, and whether the group has changed.
- The assets are measured at June 30. A liability on April conditions wouldn't match them.

**Sample answer.** I wouldn't adopt it as it stands. I would update the quote for the change in bond yields to June 30 and ask the insurer whether its spread still holds. If the updated quote still points to a rate above 4.93%, I could use it and describe both the quote and the adjustment in the report.

## Part c (3 points)

Assess how you would treat the mortality evidence, and respond to the sponsor's request.

### Explanation

**Sample answer**

The note's spread is stated before any adjustment for sub- or super-standard mortality, and it recognizes that insurers look at occupation. It says an adjustment would be expected where sub-standard mortality is demonstrated. So I would adjust the table for this group if the study demonstrates it, and that lowers the liability. The study has to be large enough to be credible, and I have to believe that an insurer would price on it. I also have to avoid counting the effect twice, if the insurer's quote already allows for the group's health in its rate.

To the sponsor, I would say that each adjustment has to stand on its own evidence. I would make the same adjustments if they raised the liability. The number is my estimate of the cost of settling the benefits. "The highest rate you can defend" starts from the answer and works back.

Source: Canadian Institute of Actuaries, [Assumptions for Hypothetical Wind-Up and Solvency Valuations](https://www.cia-ica.ca/publications/226099e/) (September 2026), sections 2 and 3; Actuarial Notes, *Educational Note* and *Hypothetical Wind-Up Valuation*.
