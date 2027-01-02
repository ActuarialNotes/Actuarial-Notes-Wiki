---
id: "fm-cq-255"
exam: "Financial Mathematics"
topic: "Forward Rate"
learning_objective: "General Cash Flows, Portfolios, and Asset Liability Management"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Forward+Rate
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:c4c43ab0398719832f8f6aa75da622f0223c245c3883fdeb6b6e219754cc467a
  sources:
    - "Hartman, Brigham Young University, Stat 274 Theory of Interest, Lecture 6, forward rates, p.7 (rate from time t to time t + k), sha256:86520846eb3d579b9ea44776d458b03137e0df8f1ef478d99eb6b87b16218bbf — https://hartman.byu.edu/docs/274Files/Stat274_Lecture6.pdf"
    - "SOA Exam FM Sample Questions (rev. Dec 2026), Q 99, PDF p.43 (one-year forward rates deferred t years, from t = 0), sha256:801a89ce4fa585441c6476f07a7edbbe67f2efaea049321ba1c636d51666065b — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-questions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-255.md
---

Which one-year forward rate applies to the fifth year?

- A) $f_4$, from time 4 to time 5
- B) $f_5$, from time 5 to time 6
- C) $f_5$, from time 4 to time 5
- D) $f_4$, from time 3 to time 4

## Explanation

The $n$th year runs from time $n-1$ to time $n$, so its rate is $f_{n-1}$. The fifth year starts at time 4.

**Why not the others**

- **B** is the rate for the sixth year.
- **C** has the right period and the wrong symbol. The subscript is the time the year starts.
- **D** has the right symbol and the wrong period. $f_4$ starts at time 4.
