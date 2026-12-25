---
id: "f2fie-an-206"
exam: "Exam F2FIE"
topic: "Core-Satellite Approach"
learning_objective: "Equities"
difficulty: hard
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/Core-Satellite+Approach
  - Concepts/Investment+Manager+Selection
answer: "C"
points: 2
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:e82b60a18f11b8d17a19102f843b24c5955fd65125e78501dc0b556e42103dae
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-206.md
---

A plan's only active manager has a small-company benchmark. Over ten years the manager's returns had a standard deviation of 3% around that benchmark. The benchmark's returns had a standard deviation of 4% around the plan's own broad target. The two differences were uncorrelated. The plan now adds a completeness fund that removes the misfit exactly.

What happens to the plan's active risk against its target, ignoring any change in the weight of the manager?

- A) It falls from 7% to 3%.
- B) It falls from 5% to 4%.
- C) It falls from 5% to 3%.
- D) It falls from 5% to zero, because the plan again matches its target.
- E) It stays at 5%, because the manager's holdings haven't changed.

## Explanation

The total active risk before is $\sqrt{3^2 + 4^2} = 5\%$. The completeness fund offsets the gap between the manager's benchmark and the target, which removes the 4%. What is left is the manager's own 3%, the part that comes from stock selection.

**Why not the others**

- **A:** adds the two risks, which is right only if they are perfectly correlated.
- **B:** removes the manager's selection risk and leaves the misfit.
- **D:** would need the fund to offset the manager's holdings and cancel the selection the plan pays for.
- **E:** looks at the manager alone. Active risk is measured on the whole portfolio.

Source: CFA Institute Research Foundation, [*Controlling Misfit Risk in Multiple-Manager Investment Programs*](https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/1998/rf-v1998-n2-4465-pdf.pdf) (1998), on misfit risk and completeness funds. The figures are the solution's own.
