---
id: "fm-cq-058"
exam: "Financial Mathematics"
topic: "Number of Periods"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Number+of+Periods
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:2f3817b89394a3627e3921f0d3b35068f9f716c5d124544721b5cf4fb1e898dc
  sources:
    - "SOA Financial Mathematics Exam syllabus, December 2026, Topic 1, learning outcome b), PDF p.2, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf"
    - "Tavangar, Mathematics of Finance, 2.9 Number of Compounding Periods and Time, Formula 2.8, N = ln(FV/PV)/ln(1+i), sha256:4183fea4ea59b8e516078a1248f113a51d37df31e3ecb76636658b744364e3b0 — https://ecampusontario.pressbooks.pub/financemath/chapter/2-9-number-of-compounding-periods-and-time/"
  open_findings: 0
  open_critical: 0
  log: .verify/comprehension-questions/exam-fm/fm-cq-058.md
---

An amount is to grow from a known present value to a known future value at a known rate of interest. What is left to find?

- A) The interest earned over the term
- B) The length of time the growth takes
- C) The size of each level deposit made
- D) The value at the comparison date

## Explanation

With the rate, the present value and the future value given, the unknown is how long the amount is accumulated, $n = \frac{\ln(\text{FV}/\text{PV})}{\ln(1+i)}$ under compound interest.

**Why not the others**

- **A** is already known. It is the future value less the present value.
- **C** belongs to a fund built up by regular deposits. Here a single amount grows.
- **D** is already given, since both the present value and the future value are known.
