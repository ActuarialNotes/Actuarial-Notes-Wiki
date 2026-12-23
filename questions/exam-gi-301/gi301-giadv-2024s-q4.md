---
id: "gi301-giadv-2024s-q4"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Chain Ladder Assumptions"
learning_objective: "Stochastic Reserving"
difficulty: hard
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Chain+Ladder+Assumptions
  - Concepts/Chain+Ladder+Method
  - Concepts/Model+Diagnostics
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:80c122d4d9a0049346a91a285486c38ab08a1debd64ef4191e7950136491744e
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Spring 2024, Q4, pp. 27-28, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Spring 2024, Q4, pp. 32-34, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab S24ADVQ4, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab S24ADVQ4, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2024s-q4.md
---

You are interested in determining the variability of unpaid claim estimates. The triangle of cumulative paid claims data is presented below. It is assumed that all claims are fully developed after ten years.

| Accident Year (AY) | Development Year (DY) | | | | | | | | | |
|---|---|---|---|---|---|---|---|---|---|---|
| | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| 1 | 30,374 | 76,584 | 104,035 | 124,753 | 139,829 | 148,994 | 156,583 | 164,187 | 165,169 | 169,267 |
| 2 | 30,346 | 83,030 | 114,913 | 133,802 | 146,265 | 157,740 | 163,287 | 167,517 | 170,685 | |
| 3 | 35,782 | 93,320 | 131,071 | 145,988 | 160,291 | 171,415 | 179,806 | 185,071 | | |
| 4 | 32,230 | 87,349 | 124,761 | 148,440 | 163,804 | 175,738 | 184,092 | | | |
| 5 | 41,583 | 109,196 | 147,524 | 176,075 | 187,492 | 204,788 | | | | |
| 6 | 70,281 | 183,436 | 234,094 | 273,204 | 291,046 | | | | | |
| 7 | 71,668 | 177,489 | 229,819 | 258,084 | | | | | | |
| 8 | 59,878 | 150,125 | 191,380 | | | | | | | |
| 9 | 61,721 | 146,504 | | | | | | | | |
| 10 | 47,807 | | | | | | | | | |

*Parts (d), (e), (f), (g) are no longer on this exam and left out.*

## Part a (2 points)

Calculate the following amounts using the chain ladder (CL) method:

(i) Age-to-age factors

(ii) Expected values for each DY (starting with DY 2), based on the previous DY, for which there are observed values

### Explanation

Part (i): The average development for each interval between development years. They are calculated as follows: For the period 1-2 it is the (sum of DY 2) divided by the (sum of DY1 excluding AY10), for the period 2-3 it is the (sum of DY 3) divided by the (sum of DY2 excluding AY9), and so on.

Part (ii): Each amount is the prior observed amount multiplied by the appropriate age-to-age factor. They are calculated as follows: the DY2 column is the 1-2 factor multiplied by the DY1 observed column from AY1 to AY9, the DY3 column is the 2-3 factor multiplied by the DY2 observed column from AY1 to AY8, and so on.

### Examiner Report

This question tested a candidate's understanding of modeling the chain ladder method. It required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *S24ADVQ4*.

## Part b (2 points)

Note to candidates: The plot in (i) can be constructed, and its interpretation completed, based on the supplied study notes.

Mack suggests two plots that can be used to check the validity of the assumptions underlying the CL estimates.

Construct the following scatterplots for each of DYs 1 to 3:

(i) Development along with a fitted regression line

(ii) Weighted residuals versus values from the previous DY

### Explanation

For part (i):

DY1: the x-axis is DY1 and the y-axis is DY2, for AY1 to AY9

DY2: the x-axis is DY2 and the y-axis is DY3, for AY1 to AY8

DY3: the x-axis is DY3 and the y-axis is DY4, for AY1 to AY7

For part (ii):

The same x-axis is used as in part (i). The y-axis residuals are calculated as the estimated values from part (i) for DYb less the data for DYb divided by the square root of the data from the DYa. In which Yb =Ya + 1.

The scatterplots are completed automatically when these amounts are input in the appropriate cells.

## Part c (1 point)

Determine the validity of the assumptions underlying the CL estimates based upon part (b). Justify your determination.

### Explanation

The first set of charts from part (b)(i) looks good, but that is mostly due to scale. However, the line should be through the origin which is not the case here.

The second set from part (b)(ii) shows a pattern of residuals that are negative, then positive. Therefore, the assumptions are not valid.

### Examiner Report

The model solution is an example of a full credit solution.
