---
id: "f2gb-an-005"
exam: "Exam F2GB"
topic: "Pre-Existing Condition Exclusion"
learning_objective: "Product pricing"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Pre-Existing+Condition+Exclusion
  - Concepts/Disability+Income+Insurance
points: 8
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:51049eb266593a1fdae6f45feb634bd4957140bde6108f27d65b38370a21294b
  sources:
    - "CUPE Local 399, group policy 813823, LTD limitations, item 5(a), sha256:43fe68978c6a7516717d5e228cfa127565c6ccd108c975df1a8dbde3e8006e78 — https://399.cupe.ca/wp-content/uploads/sites/45/2023/10/813823-Policy-1.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2gb/f2gb-an-005.md
---

A long-term disability (LTD) plan covers 500 employees, and 22% of them are in their first year of cover. Without a pre-existing condition clause, incidence would be 3.0 new claims per 1,000 members a year. The average benefit is \$3,200 a month, and \$1 a month paid while a member stays disabled is worth 58 at the end of the elimination period.

The insurer estimates that a 90/12 pre-existing condition clause removes 35% of the claims of first-year members, and none of the others. First-year members otherwise have the same claims as the rest.

## Part a (2 points)

Calculate the expected yearly claim cost without the clause, in dollars.

### Answer

278400

### Explanation

$$500 \times 0.003 \times 58 \times 3{,}200 = \$278{,}400$$

## Part b (2 points)

Calculate the expected yearly claim cost with the clause, to the nearest dollar.

### Answer

256963

### Explanation

The clause removes ${}0.22 \times 0.35 = 7.7\%$ of the claims:

$$278{,}400 \times (1 - 0.077) = \$256{,}963$$

## Part c (2 points)

Next year the employer expects only 8% of members to be in their first year. The clause stays. Explain what this does to the rate, and calculate the size of the effect.

### Explanation

- The clause works only on new members, so it saves less when there are fewer of them: ${}0.08 \times 0.35 = 2.8\%$.
- The cost goes from 92.3% to 97.2% of the cost without a clause, a rise of ${}0.972/0.923 - 1 = 5.3\%$.
- In practice lower turnover may also bring other changes, such as an older workforce, which the census would show.

## Part d (2 points)

The employer asks for the clause to be removed because it "punishes people who are already ill". Give the insurer's reason for it and one alternative the insurer could offer.

### Explanation

Points to make:

- Members join LTD without giving evidence of health. The clause stops someone from joining in order to claim for a condition already under treatment, and all members would pay for such claims.
- It is limited in time. A person with a long-standing condition is covered for it if the disability begins after the first 12 months.
- Alternatives include a higher rate with no clause (about ${}1/0.923 - 1 = 8.3\%$ at present turnover), a shorter exclusion period, a waiver of the clause for members who had LTD cover with the last insurer, or evidence of health for amounts above a limit.

Source: Actuarial Notes, *Pre-Existing Condition Exclusion* and *Disability Incidence*. The figures are invented for the question.
