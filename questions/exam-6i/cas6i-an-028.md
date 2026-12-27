---
id: "cas6i-an-028"
exam: "Exam 6I"
topic: "Insurer"
learning_objective: "Solvency"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Insurer
  - Concepts/Insurance+Supervision
points: 1.5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:94d3a4f429442cd1ac22552252ebf681a427a6f2d0da98c06b4cd8b761725abb
  sources:
    - "Skadden, The Standard Formula, Chapter 7: The Prudential Solvency Regime of China (September 2025), whole chapter, sha256:02a50feedd4587f5ac316910fac68eb9faa79a0da1817a3ecf5f0592e66b06b7 — https://www.skadden.com/insights/publications/2025/09/chapter-7-the-prudential-solvency-regime-of-china"
    - "China, Provisions on the Solvency Management of Insurance Companies (CBIRC Order 2021 No. 1, in force 1 March 2021, State Council Gazette, in Chinese), Articles 6, 8, 26 and 27, sha256:ca2333c87cd1a4b7e11cee55d3ba4483636d202349b856b0edb3ccb9b969e2ad — https://www.gov.cn/gongbao/content/2021/content_5598125.htm"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-an-028.md
---

China's C-ROSS regime allows its regulator to take measures against an insurer whose core solvency ratio is below 50%, whose comprehensive solvency ratio is below 100%, or whose solvency risk rating is below B. The core ratio is core capital divided by the minimum capital. The comprehensive ratio is core plus supplementary capital divided by the minimum capital.

| Insurer | Core capital | Supplementary capital | Minimum capital | Risk rating |
| --- | --- | --- | --- | --- |
| P | 130 | 30 | 200 | A |
| Q | 90 | 130 | 200 | B |
| R | 260 | 40 | 200 | C |
| S | 110 | 100 | 200 | B |

## Part a (0.5 points)

Which insurers may face regulatory measures?

- A) Q only
- B) P and Q only
- C) R only
- D) P, Q and R only
- E) P, Q, R and S

### Answer
D

### Explanation

| Insurer | Core ratio | Comprehensive ratio | Rating | Below a threshold? |
| --- | --- | --- | --- | --- |
| P | 65% | 80% | A | Yes, comprehensive |
| Q | 45% | 110% | B | Yes, core |
| R | 130% | 150% | C | Yes, rating |
| S | 55% | 105% | B | No |

Failing any one of the three tests is enough, so **P, Q and R** may face measures.

- **A, B and C** each stop at one or two of the tests.
- **E** includes S, which meets all three.

## Part b (1 point)

Insurer R holds 1.5 times its minimum capital. Explain why the regulator may still act, and give two measures it could take.

### Explanation

A ratio compares capital only with the risks the formula can measure. The rating also takes in risks that are difficult to quantify, such as operational, strategic, reputational and liquidity risk. A C rating signals that these could harm the insurer even while its capital is sufficient.

Two measures, any two of: require more capital, restrict business activities, or limit distributions of profit.

Source: Skadden, *The Standard Formula, Chapter 7: The Prudential Solvency Regime of China* (September 2025); China Banking and Insurance Regulatory Commission, *Provisions on the Solvency Management of Insurance Companies* (in Chinese, in force since 1 March 2021), Articles 6, 8, 26 and 27. The four insurers are invented.
