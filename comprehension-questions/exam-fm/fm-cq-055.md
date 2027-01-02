---
id: "fm-cq-055"
exam: "Financial Mathematics"
topic: "Fund Accumulation"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Fund+Accumulation
answer: "D"
points: 1
verification:
  status: verified
  confidence: medium
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:772257ad9bfa305c660113383addfd94f994b9740f6f8cb75b110b3946ec426d
  sources:
    - "SOA Exam FM Sample Solutions, Q233, PDF p.60, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "STAT 3820 lecture notes, Chapter 1 Theory of Interest (Hong Kong Baptist University), Example 9, p.65, sha256:ead9a83aa0e1a2e750636a3df944e55517263d65e62650ba5551b76fee7f4054 — https://www.math.hkbu.edu.hk/~hpeng/stat3820/Chapter_1.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-055.md
---

A fund earns interest, and money is paid in and taken out over several years. What is its balance at the end?

- A) The deposits less the withdrawals, with no interest added
- B) The deposits less the withdrawals, each discounted back to time 0
- C) The interest earned to that date, without the deposits
- D) The deposits less the withdrawals, each accumulated to that date

## Explanation

The balance is the accumulated value of the deposits minus the accumulated value of the withdrawals, $\text{AV}_n = \sum_{t \le n} C_t\,(1+i)^{n-t}$, where $C_t$ is negative for a withdrawal.

**Why not the others**

- **A** counts the money paid in and out and leaves out the interest the balance earns.
- **B** is the present value of the fund's cash flows. The balance is a value at the end, so each amount is moved forward.
- **C** is only the growth. The balance also holds the deposits themselves.
