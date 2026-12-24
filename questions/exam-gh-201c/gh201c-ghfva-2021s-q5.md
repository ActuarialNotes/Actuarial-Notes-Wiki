---
id: "gh201c-ghfva-2021s-q5"
exam: "Exam GH-201C"
originally_exam: "Exam GHFVA"
topic: "Completion Factor Method"
learning_objective: "Reserving"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Completion+Factor+Method
  - Concepts/Claim+Reserve
  - Concepts/Claims+Processing+Changes
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:25472440c2572f3445df9179ef35528d59316193789cda834924acaaa5af7bc1
  sources:
    - "SOA Exam GH 201-C curated past questions, GH FVA, Spring 2021, Q5, pp. 13-14, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf"
    - "SOA Exam GH 201-C curated past solutions, GH FVA, Spring 2021, Q5, pp. 13-16, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf"
    - "SOA Exam GH 201-C curated workbook, tab GH FVA Spring 21 #5, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-gh-201c/gh201c-ghfva-2021s-q5.md
---

You are an actuarial associate in the Group Life valuation area.

You have been provided the following historical paid claims data. Based on past experience, all claims are paid within 5 months of incurral.

| Incurral Year | Months Between Incurral and Payment | | | | | Total Paid Claims |
|---|---|---|---|---|---|---|
| | 0 | 1 | 2 | 3 | 4 | |
| | Number of Claims Paid | | | | | |
| 2018 | 792 | 396 | 264 | 132 | 72 | \$175,000,000 |
| 2019 | 912 | 455 | 302 | 154 | 84 | \$210,000,000 |

You also received the following information splitting recent 2020 claims activity by incurral and paid month.

| Incurral Month | Number of Claims by Paid Month Oct 2020 | Nov 2020 | Dec 2020 | Total Paid Claims Through 12/31/2020 |
|---|---|---|---|---|
| Oct 2020 | 38 | 23 | 12 | \$8,900,000 |
| Nov 2020 | | 46 | 23 | \$8,400,000 |
| Dec 2020 | | | 38 | \$4,600,000 |

Based on recent internal studies, the average annual mortality rate increase is 4% and the average annual wage increase is 3%. Group life benefit amounts are typically in proportion to wages.

## Part a (2 points)

Recommend completion factors for use in reserving. Show your work.

### Explanation

First, calculate total incurred claims for each year. Based on information provided in question, claims are complete within five months of incurral.

| Inc. Year | Months Between Incurral and Payment | | | | | |
|---|---|---|---|---|---|---|
| | 0 | 1 | 2 | 3 | 4 | Total |
| | Number of Claims Paid | | | | | |
| 2018 | 792 | 396 | 264 | 132 | 72 | 1,658 |
| 2019 | 912 | 455 | 302 | 154 | 84 | 1,907 |

Next, calculate completion factors. The completion factor at duration n is the sum of claims paid through duration n divided by the ultimate number of paid claims.

| Inc. Year | Completion Factors (number of claims) | | | | |
|---|---|---|---|---|---|
| Duration | 0 | 1 | 2 | 3 | 4 |
| 2018 | 47.8% | 71.7% | 87.7% | 95.7% | 100.0% |
| 2019 | 47.8% | 71.7% | 87.5% | 95.6% | 100.0% |

Because the completion factors are nearly identical in both years, recommend using 2019 factors (or an average of 2018 and 2019 factors).

### Examiner Report

This question tested the candidates' knowledge of how to calculation completion factors and incurred but not paid (IBNP) reserves. Most candidates did well on the calculations required for parts (a) and (b). Part (c) required candidates to analyze data and to provide relevant questions to investigate.

Most candidates did well on this part, a straightforward calculation of completion factors. To receive full credit, the candidate must have stated a recommendation in addition to completing the calculations.

## Part b (1 point)

Calculate the number of incurred but not paid (IBNP) claims and the IBNP dollar amount for incurral months Oct 2020 to Dec 2020 using the completion factor method. Show your work.

### Explanation

First, calculate number of claims paid to date, use incurral factors from part (a) to estimate ultimate expected number of claims, and subtract expected claims from claims paid to date to arrive at incurred but not paid claims count.

| Inc. Month | Number of Claims by Paid Month Oct- 2020 | Nov- 2020 | Dec- 2020 | Claims Paid to Date | Duration | Completion Factor | Expected Claims | Claim Count IBNP |
|---|---|---|---|---|---|---|---|---|
| Oct-2020 | 38 | 23 | 12 | 73 | 2 | 87.5% | 83.4 | 10.4 |
| Nov-2020 | | 46 | 23 | 69 | 1 | 71.7% | 96.3 | 27.3 |
| Dec-2020 | | | 38 | 38 | 0 | 47.8% | 79.5 | 41.5 |
| Total | | | | 180 | | | 259.1 | 79.1 |

Next, calculate average claim size for Q4 2020 based on claims paid to date.

Total claims payments through December 2020: \$8.9 million + \$8.4 million + \$4.6 million = \$21.9 million.

Average claim to date: \$21.9 million / 180 = \$121,667

Finally, calculate total IBNP claims dollars:

IBNP Claims = \$121,667 \* 79.1 = \$9.63 million

### Examiner Report

Some candidates forgot to include the number of IBNP claims and went directly to IBNP dollar amounts, missing half of the possible credit. Many candidates used 2018/2019 claims experience to calculate the average claim amounts, even though 2020 experience is markedly different. Many candidates also applied the completion factors derived in part (a), which were calculated on claim counts, directly to the incurred claims dollars, instead of to the incurred claims counts.

## Part c (2 points)

Your boss mentions that there are some unusual patterns in the claims data.

Propose questions to investigate based on your analysis of the patterns in the claims data. Justify your answer.

### Explanation

Observation #1: Total number of claims increased from 1,656 in 2018 to 1,907 in 2019, a 15.2% increase. This is significantly higher than the 4% annual mortality rate suggested by recent studies.

Questions: Have premium or lives inforce for the two years been reviewed to see if they exhibit the block of business growth? Is experience deteriorating for other reasons?

Observation #2: Average claim size increased from \$105,676 in 2018 to \$110,121 in 2019, a 4.2% increase, and to \$121,667 in 2020, a 10.5% increase from 2019. This is significantly higher than the 3% annual wage increase suggested by recent studies, and group life benefits are typically in proportion to wages.

Questions: Have claims been reviewed to see if there is a selection issue? Have new groups been added with higher salaries or richer benefits?

Observation #3: Estimated annualized number of claims in 2020 is 1,036, a decrease of 45.6% from 2019 claims, an extremely large drop.

Questions: Have premium or lives inforce for Q4 been reviewed to see if there was a significant drop? Are there seasonality effects (Q4 claims tend to drop compared to other quarters)?

Observation #4: Claims incurred and paid in November 2020 are 46, much higher than duration 0 claims in October and December (38 each month). Questions: Were there issues with claims processing in those months (backlogs of claims to be paid, issues with claims processing systems, etc)?

### Examiner Report

In order to receive full credit, candidates needed to provide at least two observations on the data patterns and propose relevant question(s) based on each of those observations. Four possible observations and questions are provided below. Many candidates just provided a general list of questions not tied to any particular observations and were awarded partial credit.
