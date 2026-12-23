---
id: "gh201u-ghfva-2021f-q3"
exam: "Exam GH-201U"
originally_exam: "Exam GHFVA"
topic: "Claim Reserve"
learning_objective: "Reserving"
difficulty: medium
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Claim+Reserve
  - Concepts/Seasonality
  - Concepts/Data+Quality
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:945e5929336d1f984955e42cf21222ab35951c218c34564f1f8baf6e3ab88d1c
  sources:
    - "Exam GH 201-U curated past exam questions, pp. 15-17, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf"
    - "Exam GH 201-U curated past exam solutions, pp. 19-20, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf"
    - "Exam GH 201-U curated past exam workbook, tabs LO1 Q6, LO1 Q6 Data and LO1 A6, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-201u/gh201u-ghfva-2021f-q3.md
---

You are an actuary on the reserving team at Crisium Insurance. You are provided with the following for the small group and individual medical blocks of business:

Inpatient authorization data (see Excel).

Percentage of authorization data missing:

| Incurred Month | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Missing Data % | 3% | 3% | 3% | 3% | 3% | 3% | 3% | 3% | 3% | 5% | 10% | 15% |

Claims paid and incurred to date (\$000s):

| Incurred Month | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Medical/ Surgical | \$909 | \$1,093 | \$1,165 | \$1,137 | \$1,099 | \$975 | \$1,110 | \$1,164 | \$935 | \$897 | \$781 | \$774 |

Cost per day estimates from lag analyses:

| Incurred Month | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Medical/ Surgical | \$930 | \$1,012 | \$1,068 | \$1,083 | \$1,042 | \$1,026 | \$939 | \$1,081 | \$969 | \$1,153 | \$1,046 | \$942 |

Assumed credibility of lag analyses:

| Incurred Month | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Medical/ Surgical | 100% | 100% | 100% | 100% | 100% | 100% | 100% | 100% | 100% | 100% | 90% | 80% |

Average contracted cost/day for inpatient claims is \$1,100 for months 1-10.

Months 1-10 contracted cost/day has a seasonality factor of 1.0.

Month 11 contracted cost/day has a seasonality factor of 1.05.

Month 12 contracted cost/day has a seasonality factor of 0.95.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx), tab *LO1 Q6*, *LO1 Q6 Data*.

## Part a (5 points)

Calculate the total estimated inpatient Incurred But Not Reported (IBNR) reserve as of the end of the year. Show your work.

### Explanation

Summarize authorizations on an incurred basis using a combination of month and sum-if functions, using a pivot table, or using appropriate sorting. The 'Authorized Days' column below shows the correct amounts.

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gh201u-ghfva-2021f-q3-1.png)

### Examiner Report

Successful candidates summarized the authorization data on an incurred basis and utilized other information appropriately to calculate the reserve. Additionally, successful candidates justified their ways to add conservatism instead of simply providing a list.

Many candidates summarized the authorization data appropriately, but some ignored the data, summarized incorrectly, or did not summarize on an incurred basis. Some candidates had trouble applying completion, seasonality, and/or credibility correctly. Most candidates understood that the IBNR was calculated as incurred minus paid. Partial credit was given where appropriate.

## Part b (1 point)

Describe issues with using authorization reports when estimating an IBNR reserve.

### Explanation

1) Not all days that are authorized happen so you may need to adjust for differences

2) Not all days that happen are authorized so you may need to adjust for differences

3) COB may result in actual days being less than authorized

4) Appeals may be why actual days are more than authorized

### Examiner Report

Most candidates received credit for generally noting that data quality may be an issue. Candidates may earn credit for other reasonable responses not listed.

## Part c (2 points)

Explain four different ways to add conservatism when using authorized days to estimate your IBNR reserve in (a). Justify your answer.

### Explanation

1) Combine this data with data from another block of business with similar payment patterns to increase data credibility

2) Add conservatism to the cost per day to compensate for the variance in costs caused by combining more than one type of plans as the contractual provisions, benefit structures, and other dynamics of the plans being grouped may differ.

3) Be conservative in selecting credibility assumed of lag data to provide implicit margin for variability in patterns

4) Be conservative in selecting completion factors used in lag approach to provide implicit margin for variability in patterns

### Examiner Report

Many candidates successfully listed ways to add conservatism. Some candidates struggled to justify their answers. Candidates may earn credit for other reasonable responses not listed.
