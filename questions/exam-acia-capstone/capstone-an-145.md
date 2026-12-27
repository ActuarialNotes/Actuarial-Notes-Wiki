---
id: "capstone-an-145"
exam: "Exam ACIA-CAPSTONE"
topic: "Rate of Return"
learning_objective: "A2. Financial mathematics"
difficulty: medium
type: multi-part
bloom: evaluate
wiki_link:
  - Concepts/Rate+of+Return
  - Concepts/Portfolio
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c2b
  content_hash: sha256:72325fcb4946255d2b910c8b8ac514638a41d3c1610ce1a45ab266503deb23b3
  sources:
    - "SOA, INV 101 solutions (November 2025), question 36, p. 231, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-145.md
---

A pension fund starts the year with \$100 million. After six months it has grown to \$112 million, and the sponsor then contributes \$50 million. The fund is worth \$156 million at the end of the year.

## Part a (2 points)

Calculate the time-weighted rate of return for the year, as a percentage to two decimal places.

### Answer

7.85

### Explanation

- The first half-year's return is ${}112/100 - 1 = 12\%$.
- The second half starts with ${}112 + 50 = 162$ and returns ${}156/162 - 1 = -3.70\%$.
- The year's return is ${}1.12 \times 0.962963 - 1 = 0.0785$.

## Part b (2 points)

Calculate the dollar-weighted rate of return for the year, using simple interest for the part of the year after the contribution. Give your answer as a percentage to one decimal place.

### Answer

4.8

### Explanation

- The fund earned ${}156 - 100 - 50 = 6$ million.
- The average amount invested was ${}100 + 50(0.5) = 125$ million.
- The rate is ${}6/125 = 0.048$.

## Part c (3 points)

The investment manager reports 7.85%. The sponsor says that the true figure is 4.8%. State which figure should be used to judge the manager, which should be used to judge how the fund has done for the sponsor, and why they differ.

### Explanation

**Sample answer**

- The time-weighted return judges the manager. It isn't affected by the size or timing of contributions, and the manager didn't choose those.
- The dollar-weighted return shows what the sponsor's money earned, so it is the one to compare with the return the plan needs.
- They differ because the contribution came just before the poor half of the year. More money was invested when returns were negative, which pulls down the dollar-weighted figure. If the \$50 million had come at the start of the year, the good half would have counted for more.
- Neither figure is wrong. Each answers a different question.

Source: Society of Actuaries, [*INV 101 Curated Past Exam Solutions*](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf) (2025), question 36, p. 231, comparing the two rates. The figures are the solution's own.
