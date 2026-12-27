---
id: "gi301-giadv-2021f-q4"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Chain Ladder Assumptions"
learning_objective: "Stochastic Reserving"
difficulty: medium
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Chain+Ladder+Assumptions
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:1b6f0654e12127a322c0fdf3555d8937d42dac35db75a00391f6a3c55473d4a3
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Fall 2021, Q4, pp. 12-13, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Fall 2021, Q4, pp. 14-16, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab F21ADVQ4, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab F21ADVQ4, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2021f-q4.md
---

You are interested in determining a model for loss development. The triangle of loss data you are working with, by accident year (AY) and development year, is:

| | Development Year | | | | | | |
|---|---|---|---|---|---|---|---|
| AY | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| 1 | 6,012 | 8,269 | 11,907 | 12,805 | 15,539 | 17,181 | 20,009 |
| 2 | 106 | 5,285 | 5,396 | 11,666 | 13,782 | 16,599 | |
| 3 | 4,410 | 8,992 | 14,873 | 16,141 | 19,735 | | |
| 4 | 4,655 | 11,555 | 14,766 | 21,266 | | | |
| 5 | 2,092 | 9,565 | 16,836 | | | | |
| 6 | 513 | 6,445 | | | | | |
| 7 | 1,557 | | | | | | |

*Parts (d), (e), (f) are no longer on this exam and left out.*

## Part a (1.5 points)

State the three statistical assumptions underlying the chain ladder model.

### Explanation

- The conditional expected accumulated total claims amount at a given development year (DY) is the accumulated total claims amount at the previous DY times a development factor that does not vary by accident year (AY).
- The accumulated total claims amounts of different AYs are independent.
- The conditional variance of the accumulated total claims amount at a given development year is the accumulated total claims amount at the previous development year times a proportionality constant that does not vary by accident year.

### Examiner Report

This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *F21ADVQ4*.

## Part b (2 points)

Note: This test is in the study note written by M. Hardy.

Demonstrate that the test statistic suggested by Mack to test for a calendar year effect is equal to 2.

### Explanation

Step 1: Create the triangle of age-to-age development factors.

| | 1-2 | 2-3 | 3-4 | 4-5 | 5-6 | 6-7 |
|---|---|---|---|---|---|---|
| 1 | 1.375 | 1.440 | 1.075 | 1.214 | 1.106 | 1.165 |
| 2 | 49.858 | 1.021 | 2.162 | 1.181 | 1.204 | |
| 3 | 2.039 | 1.654 | 1.085 | 1.223 | | |
| 4 | 2.482 | 1.278 | 1.440 | | | |
| 5 | 4.572 | 1.760 | | | | |
| 6 | 12.563 | | | | | |

Step 2: Create a triangle indicating if the age-to age factors in a column (each stage of development) are smaller (S) or larger (L) than the median (\*) factor.

| median | 3.527 | 1.440 | 1.263 | 1.214 | 1.155 | 1.165 |
|---|---|---|---|---|---|---|
| | j=1 | j=2 | j=3 | j=4 | j=5 | j=6 |
| j=1 | S | \* | S | \* | S | \* |
| j=2 | L | S | L | S | L | |
| j=3 | S | L | S | L | | |
| j=4 | S | S | L | | | |
| j=5 | L | L | | | | |
| j=6 | L | | | | | |

Step 3: Count for every diagonal (j > 1) the S's and L's, then determine the Z's (where Z is the minimum of the $S_{j}$ and $L_{j}$ for each j).

| j | Sj | Lj | Zj |
|---|---|---|---|
| 2 | 0 | 1 | 0 |
| 3 | 3 | 0 | 0 |
| 4 | 1 | 2 | 1 |
| 5 | 4 | 1 | 1 |
| 6 | 0 | 5 | 0 |

Step 4: The sum of the Z values is the test statistic.

Z = 0 + 0 + 1 + 1 + 0 = 2

## Part c (0.5 points)

A test statistic equal to 2 indicates that there is a calendar year effect and implies that one of the chain ladder assumptions does not hold.

Identify that assumption.

### Explanation

The accumulated total claims amounts of different accident years are independent.
