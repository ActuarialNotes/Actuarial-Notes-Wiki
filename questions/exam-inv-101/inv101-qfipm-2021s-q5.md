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
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:f9cc3d912fd69a50673163aeff6c63456d83d4582a8f82f40569faedd6215649
  sources: []
  open_findings: 0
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
