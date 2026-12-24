---
id: "inv101-qfipm-2021s-q5"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Corporate Bond"
learning_objective: "Asset Classes"
difficulty: medium
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Corporate+Bond
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:f9cc3d912fd69a50673163aeff6c63456d83d4582a8f82f40569faedd6215649
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 6, p. 17, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 6, pp. 27-28, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2021s-q5.md
---

A 2-year bond is issued with semi-annual coupons at a bond equivalent yield (BEY) of 3%. You are given the following yields.

Yield to maturity (BEY) 4.0%

Yield to call (BEY) 6.0%

The bond is to be called at the end of 1 year.

Calculate the call price of the bond

### Explanation

First calculate the initial price of the bond

YTM = 4%

Semi-Annual coupons of 3%/2 = 1.5%

| Period (0.5 yr) | Cashflow | Discount factor @ 2.0% | Discounted CF @ 2.0% |
|---|---|---|---|
| 1 | 1.5 | .980 | 1.47 |
| 2 | 1.5 | .961 | 1.44 |
| 3 | 1.5 | .942 | 1.41 |
| 4 | 101.5 | .924 | 93.77 |
| | Price | | 98.10 |

Second, calculate the call price, X by setting up the PV of cashflows to equal to the initial bond price.Since the bond is called at the end of year 1 there are only 2 cashflows

| Period (0.5 yr) | Cashflow | Discount factor @ 3.0% | Discounted CF @ 3.0% |
|---|---|---|---|
| 1 | 2.0 | .971 | 1.46 |
| 2 | 2.0 + X | .943 | (1.5 + X) \*.943 |
| | Equal to initial price | | 98.10 |

1.46 + (1.5 + X) .943 = 98.10

Call price, X = \$101.03

### Examiner Report

Candidates performed below average on this question. Most set up the calculation of the initial bond price. Some completed it. Few completed the second step below equating the value upon call equal to the current price.
