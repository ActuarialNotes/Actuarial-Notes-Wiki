---
id: "fm-cq-263"
exam: "Financial Mathematics"
topic: "Redington Immunization"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Redington+Immunization
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:640dfc5cbd78e40f09d5e8e6f2989015ed0ef6238b29632885876ba1d910aa35
  sources:
    - "SOA Exam FM Sample Solutions (rev. Dec 2026), Q 268, PDF p.69 (conditions for Redington immunization), sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
    - "SOA Exam FM Sample Solutions (rev. Dec 2026), Q 295, PDF p.77, sha256:076a1d2dc907b35831c761e49bd4f2541cbaa513f63ad9e635c68c70aec195f5 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-263.md
---

At the current rate, assets and liabilities have equal present values and equal durations. Which further fact makes the position Redington immunized?

- A) The assets' convexity equals the liabilities'
- B) The assets' convexity exceeds the liabilities'
- C) The liabilities' convexity exceeds the assets'
- D) The assets' and liabilities' convexities are both zero

## Explanation

The third condition is $S''(i) > 0$: the convexity of the assets is greater than the convexity of the liabilities.

**Why not the others**

- **A** is not enough. The condition is a strict inequality, and with equal convexities the surplus is not shown to rise for a small change.
- **C** reverses the inequality. The assets' convexity must be the greater.
- **D** is a case of equal convexities, which fails the strict inequality.
