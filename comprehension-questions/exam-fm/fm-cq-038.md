---
id: "fm-cq-038"
exam: "Financial Mathematics"
topic: "Nominal Interest Rate"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Nominal+Interest+Rate
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:5f82e308c320f155348b080e1b153de252eea3af97a144d063a9dcb298aca9c6
  sources:
    - "STAT 3820 lecture notes, Chapter 1 Theory of Interest (Hong Kong Baptist University), Practical Examples, p.68; §1.7, p.26, sha256:ead9a83aa0e1a2e750636a3df944e55517263d65e62650ba5551b76fee7f4054 — https://www.math.hkbu.edu.hk/~hpeng/stat3820/Chapter_1.pdf"
    - "Broverman, Review of Calculator Functions for the Texas Instruments BA II Plus (SOA study note FM-23-05), PDF p.6, nominal 24% monthly equals effective 26.82%, sha256:1b71586cc1b08d7bc36c04ecb3d4e6b367fce30f394e63efafc879e6b6e466fa — https://www.soa.org/globalassets/assets/files/edu/FM-23-05.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-038.md
---

A nominal rate convertible monthly and an annual effective rate produce the same growth. Which of the two is the larger number?

- A) The nominal rate, as it is the sum of twelve monthly rates
- B) The effective rate, as monthly interest itself earns interest
- C) Neither, as two equivalent rates are the same number
- D) The nominal rate, but only when it is above 12% a year

## Explanation

For the same growth, a nominal rate convertible more than once a year is lower than the effective rate. Interest credited within the year earns interest before the year ends, and the effective rate includes it.

**Why not the others**

- **A** has the right description and the wrong conclusion. Adding twelve monthly rates leaves out the interest earned on interest.
- **C** confuses equivalent with equal. Equivalent rates give the same accumulated value and are quoted as different figures.
- **D** invents a threshold. The relationship holds at any positive rate.
