---
id: "fm-cq-030"
exam: "Financial Mathematics"
topic: "Net Present Value"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Net+Present+Value
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:73c7257ad38d3964b50658cced41500e14063fe2dcd4e7399ed1d6dfbba7d261
  sources:
    - "OpenStax, Principles of Finance, §16.2, Table 16.3 and the NPV calculation, sha256:025210f9f1a72d31426c87f41af9b30d57f5c874627057c50bab9f034fb2ef36 — https://openstax.org/books/principles-finance/pages/16-2-net-present-value-npv-method"
    - "SOA Exam FM Sample Solutions, Q27, PDF p.10, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-030.md
---

A project needs an outlay of \$10,000 at time 0. How does the outlay enter the net present value at rate $i$?

- A) Multiplied by $v$, like the first year's return
- B) Multiplied by $(1+i)$, to carry it to time 1
- C) At its full amount, with nothing taken off
- D) Left out, as only the returns are discounted

## Explanation

An outlay at time 0 has $v^0 = 1$ and is not discounted. It enters at its full amount, as a negative cash flow.

**Why not the others**

- **A** discounts the outlay for a period, which understates the cost.
- **B** accumulates the outlay, which values it at time 1 while the returns are valued at time 0.
- **D** drops the cost. What is left is the present value of the returns alone.
