---
id: "pcpa-an-008"
exam: "Exam PCPA"
topic: "Summary Statistics"
learning_objective: "Model Interpretation and Presentation"
difficulty: medium
type: fill-in
bloom: apply
wiki_link:
  - Concepts/Summary+Statistics
  - Concepts/Frequency
answer: "0.104|0.158|North"
points: 1
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:cb71d1b18516167677aaf2d0a5d93831527b2f6e71609f7d2dd0978b7a597ece
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-pcpa/pcpa-an-008.md
---

An actuary summarises personal auto experience by territory and driver class:

| Territory | Class | Car-years | Claims |
| :--- | :--- | ---: | ---: |
| North | Youthful | 1,000 | 200 |
| North | Adult | 4,000 | 320 |
| South | Youthful | 4,000 | 720 |
| South | Adult | 1,000 | 70 |

A one-way table by territory shows a claim frequency of {{1}} for North and {{2}} for South, each to three decimal places.

When youthful drivers are compared with youthful drivers, and adults with adults, the territory with the higher frequency in both classes is {{3}} (type North or South).

## Explanation
A one-way frequency is the territory's total claims divided by its total car-years:

$$
\begin{align*}
\text{North} &= \frac{200 + 320}{1{,}000 + 4{,}000} \\
&= \mathbf{0.104} \\[4pt]
\text{South} &= \frac{720 + 70}{4{,}000 + 1{,}000} \\
&= \mathbf{0.158}
\end{align*}
$$

Within each class the order reverses:

| Class | North | South |
| :--- | ---: | ---: |
| Youthful | 0.200 | 0.180 |
| Adult | 0.080 | 0.070 |

The third blank is **North**. South looks worse in the one-way table because 80% of its car-years are youthful drivers, against 20% of North's. A report that showed only the one-way table would blame the territory for the effect of driver class.

**Common wrong entries**

- **0.140** and **0.125** are the simple averages of each territory's two class frequencies. They ignore how many car-years each class has.
- **South** in the third blank carries the one-way result into the classes without checking them.
