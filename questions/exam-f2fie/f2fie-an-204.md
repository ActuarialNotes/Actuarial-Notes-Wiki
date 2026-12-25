---
id: "f2fie-an-204"
exam: "Exam F2FIE"
topic: "Core-Satellite Approach"
learning_objective: "Equities"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Core-Satellite+Approach
  - Concepts/Investment+Manager+Selection
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-v1
  content_hash: sha256:0acd882c3a54e63d8f902c35c2baf484b2e7e002b42e64fd12c4609d25f499c8
  sources:
    - "Research Foundation of the ICFA, Controlling Misfit Risk in Multiple-Manager Investment Programs (1998), sha256:3acba999f8bef222c3aa2c6993b88d06d155724c38262cf6ac5e2bc5bdc7eee4 — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/1998/rf-v1998-n2-4465-pdf.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-204.md
---

A plan puts 60% of its equities in an index fund and divides the rest among three active managers. Their active returns are uncorrelated.

| Manager | Weight | Expected active return | Active risk |
| :--- | ---: | ---: | ---: |
| Index fund | 60% | 0% | 0% |
| A | 15% | 1.5% | 5% |
| B | 15% | 2.0% | 6% |
| C | 10% | 1.0% | 4% |

## Part a (3 points)

Calculate the plan's expected active return, active risk and information ratio.

### Answer

Active return 0.625%, active risk 1.24%, information ratio 0.50

### Explanation

- Active return: ${}0.15(1.5) + 0.15(2.0) + 0.10(1.0) = 0.625\%$
- Active risk: $\sqrt{(0.15 \times 5)^2 + (0.15 \times 6)^2 + (0.10 \times 4)^2} = \sqrt{0.5625 + 0.81 + 0.16} = 1.24\%$
- Information ratio: ${}0.625/1.238 = 0.505$

## Part b (2 points)

A trustee proposes to move the 60% from the index fund to A, B and C in their present proportions, "because the information ratio will rise with more active management". Evaluate the proposal.

### Explanation

**Sample answer**

The information ratio wouldn't change. Every active weight would be multiplied by 2.5, so the active return would become 1.56% and the active risk 3.09%, with the same ratio of 0.505. The plan would also pay active fees on all of the money, which lowers the ratio after fees.

The proposal is a decision to take more active risk. It makes sense only if the plan wants 3.1% of active risk and trusts the managers' expected returns.

**What earns credit:** the unchanged ratio with its reason, and the effect on active risk or fees.

## Part c (2 points)

It turns out that all three managers prefer small, cheap companies. Explain what this does to the answer in Part a, and one way to deal with it.

### Explanation

**Sample answer**

Their active returns would move together, because all three lead when small value stocks lead. The active risk is then higher than 1.24%, up to ${}0.75 + 0.90 + 0.40 = 2.05\%$ if they were perfectly correlated, and the information ratio is lower. The plan holds a style bet that nobody chose.

The plan can replace one manager with one of a different style. It can also add a completeness fund that leans towards large growth companies, so the total returns to the target.

**What earns credit:** higher active risk with a reason, and a workable remedy.

Source: CFA Institute Research Foundation, [*Controlling Misfit Risk in Multiple-Manager Investment Programs*](https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/1998/rf-v1998-n2-4465-pdf.pdf) (1998), on combining managers and misfit. The figures are the solution's own.
