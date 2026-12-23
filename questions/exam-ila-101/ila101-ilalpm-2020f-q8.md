---
id: "ila101-ilalpm-2020f-q8"
exam: "Exam ILA-101"
originally_exam: "Exam ILALPM"
topic: "Lapse"
learning_objective: "Introduction to Life and Annuity Valuation Concepts"
difficulty: hard
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Lapse
  - Concepts/GAAP
  - Concepts/Statutory+Accounting+Principles
  - Concepts/Mortality
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:26c8e7d7d4a7033e0141315bf6c3f0dd7615d17457e448d387827ca0ce6c65bd
  sources:
    - "ILA101 Questions, Fall 2020 LPM Question 8, p.13-18, sha256:a4cbb482ac8977402fee93e814bf956be9ae1fff399f2c84907eceae761c9f1b — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-101-questions.pdf"
    - "ILA101 Solutions, Fall 2020 LPM Question 8, p.23-29, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-101/ila101-ilalpm-2020f-q8.md
---

You are given:

- JKL Life's 20-year term policies, issued 5 years ago, have a guaranteed level premium for 10 years followed by annually renewable premiums for 10 years.
- JKL's earnings projection under each of the following bases from a portfolio of JKL's inforce term policies issued 4 years ago (i.e., policy year 1 is based on actuals and years 2 through 20 are projections based on pricing assumptions at issue):

| Policy Year | US Statutory (CRVM) | US GAAP | CALM | Market Consistent (Solvency II) |
|---|---|---|---|---|
| 1 | (24,641) | 1,534 | 8,483 | 2,368 |
| 2 | (4,424) | 1,546 | 432 | 4,192 |
| 3 | 1,932 | 1,621 | 616 | 3,358 |
| 4 | 1,744 | 1,718 | 797 | 2,316 |
| 5 | 3,580 | 1,738 | 869 | 2,015 |
| 6 | 6,038 | 1,734 | 912 | 1,895 |
| 7 | 7,192 | 1,768 | 991 | 1,401 |
| 8 | 8,749 | 1,800 | 1,059 | 871 |
| 9 | 8,626 | 1,843 | 1,129 | 160 |
| 10 | 20,081 | (1,176) | (760) | (1,963) |
| 11 | (335) | 1,148 | 740 | 290 |
| 12 | 598 | 736 | 483 | 157 |
| 13 | 181 | 651 | 428 | 124 |
| 14 | 125 | 630 | 413 | 113 |
| 15 | 95 | 615 | 402 | 105 |
| 16 | 74 | 616 | 400 | 99 |
| 17 | 96 | 621 | 401 | 95 |
| 18 | 102 | 620 | 398 | 89 |
| 19 | 145 | 616 | 393 | 84 |
| 20 | 1,900 | 587 | 372 | 77 |

*Parts (b)(iii) and (c) are no longer on this exam and left out. The SOA also marks CALM not relevant; part (a) compares it with US Statutory, so it stays there.*

## Part a (4 points)

JKL's actual experience from this block shows higher mortality than expected in the first 5 years. Assume the earnings are projected again with slightly higher expected mortality rates for years 6 to 10.

Identify which of the following will have the higher expected change in earnings in year 6:

A. (LO 4a) US Statutory

B. CALM

Justify your answer.

### Explanation

Based on the given values, US Statutory earnings emerge slower in earlier years and faster in the latter half of the level term period. CALM earnings are based on the size and pattern of the PFAD, and assumptions are re-evaluated annually with any changes in assumptions immediately recognized in income.

When the expected mortality changes starting in year 6, US statutory reserves are not recalculated, but CALM reserves are. US Statutory earnings in year 6 will be reduced due to the increased claims, offset by the additional reserve release. CALM earnings in year 6 will also be reduced due to increased claims, offset by additional reserve release, but also reflects the full impact of the assumption change leading to a higher recalculated reserve.

Therefore, CALM has a higher expected change in earnings compared to US Statutory.

### Examiner Report

This question tested candidates' knowledge of various reserving bases and how they react to changes in assumptions and experience. Many candidates answered the question by listing information about the different reserving bases, but did not always directly address the question that was asked. Some candidates also gave relatively little justification for their answers and therefore only received limited partial credit. The graphs included in the question were also difficult for some candidates to interpret.

Many candidates had difficulty using the provided Excel spreadsheet to answer the question. Some candidates answered the question only based on the provided earnings projection instead of considering the effects of slightly higher mortality rates. Some candidates also discussed which basis had the higher earnings instead of the higher change in earnings.

## Part b (3 points)

You are given the follow graphs of the annual ratio of earnings to premium projections for years 9-13 assuming that only the pricing shock lapse rate was lowered in year 10 by one third:

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/ila101-ilalpm-2020f-q8-1.png)

Assume the product has no surrender value.

Identify which graph corresponds with each of the following methods:

(i) (LO 4b) US GAAP

(ii) (LO 4a) US Statutory

Justify your answers.

### Explanation

(i) US GAAP corresponds to graph C. Under US GAAP for a term product, reserves are not recalculated due to an assumption change. Similarly to CALM, US GAAP will reflect a significant loss at the end of the level premium period, but there is no offset from an assumption change leading to a reserve release.

(ii) US Statutory corresponds to graph B. At the end of the level premium period, US Statutory will experience a significant reserve release leading to the high ratio of earnings to premium in duration 10. US Statutory reserves are also not recalculated based on any assumption changes and are instead based on prescribed methodology.

### Examiner Report

Many candidates correctly identified that line B corresponded to a US Statutory basis. Fewer candidates were able to distinguish between US GAAP and CALM. Some candidates misinterpreted the graph as starting from policy issue instead of duration/year 9 as labeled. Some candidates also misinterpreted the graph as reflecting the dollar amount of earnings instead of the ratio of earnings to premium.

Candidates who correctly matched the graphs to the reserving methods received partial credit, but justification was required for full credit.
