---
id: "gh201u-ghfva-2021f-q5"
exam: "Exam GH-201U"
originally_exam: "Exam GHFVA"
topic: "Completion Factor Method"
learning_objective: "Reserving"
difficulty: hard
type: multi-part
year: 2021
session: Fall
wiki_link:
  - Concepts/Completion+Factor+Method
  - Concepts/Claim+Reserve
  - Concepts/Trend
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:da6aa61beec391c856f98165dded5c499769b52565fb7023920eb6f8340a5a18
  sources:
    - "Exam GH 201-U curated past exam questions, pp. 18-19, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf"
    - "Exam GH 201-U curated past exam solutions, pp. 21-22, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf"
    - "Exam GH 201-U curated past exam workbook, tab LO1 Q7 Data, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-gh-201u/gh201u-ghfva-2021f-q5.md
---

You are a senior actuary for Skyfall and have been asked to do reserve work for the Quantum Legacy III – Individual product.

You are given the following:

- For months that are estimated to be 70% or more complete:
  - Use the age to ultimate method.
  - Utilize September Year 3 incurred data for the age to ultimate factors.
- For months that are estimated to be less than 70% complete:
  - Utilize a PMPM or projection method.
  - Utilize the corresponding month of the prior year for the PMPM or projection method.
  - Use a 7% annual trend assumption for the PMPM method.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx), tab *LO1 Q7 Data*. It has the claims and enrollment from the case study.

## Part a (4 points)

Calculate the incurred but not reported (IBNR) reserve as of September 30, Year 4. Show your work.

### Explanation

| Incurred Date | (A) Paid Through Dec | (B) Paid 4th qtr Year 4 | (C) = (A) - (B) Paid thru Sep Year 4 | Sep-Year 3 | (D) Cumulative | (E) CF | (F) = (C) / (E) Calculate Ultimate | (G) = (F) - (C) Reserve |
|---|---|---|---|---|---|---|---|---|
| | \$1,871,000 | | | | | 100% | | |
| Sep-Year 3 | \$2,298,000 | | | | | 100% | | |
| Oct-Year 3 | \$2,185,000 | \$0 | \$2,185,000 | Lag 12 | \$2,298,000 | 100.0% | \$2,185,000 | \$0 |
| Nov-Year 3 | \$2,436,000 | \$4,000 | \$2,432,000 | Lag 11 | \$2,293,000 | 99.8% | \$2,437,303 | \$5,303 |
| Dec-Year 3 | \$1,782,000 | \$13,000 | \$1,769,000 | Lag 10 | \$2,289,000 | 99.6% | \$1,775,955 | \$6,955 |
| Jan-Year 4 | \$1,888,000 | \$16,000 | \$1,872,000 | Lag 9 | \$2,286,000 | 99.5% | \$1,881,827 | \$9,827 |
| Feb-Year 4 | \$1,131,000 | \$15,000 | \$1,116,000 | Lag 8 | \$2,277,000 | 99.1% | \$1,126,292 | \$10,292 |
| Mar-Year 4 | \$1,629,000 | \$42,000 | \$1,587,000 | Lag 7 | \$2,263,000 | 98.5% | \$1,611,545 | \$24,545 |
| Apr-Year 4 | \$1,252,000 | \$76,000 | \$1,176,000 | Lag 6 | \$2,229,000 | 97.0% | \$1,212,404 | \$36,404 |
| May-Year 4 | \$1,489,000 | \$64,000 | \$1,425,000 | Lag 5 | \$2,196,000 | 95.6% | \$1,491,189 | \$66,189 |
| Jun-Year 4 | \$1,321,000 | \$342,000 | \$979,000 | Lag 4 | \$2,122,000 | 92.3% | \$1,060,199 | \$81,199 |
| Jul-Year 4 | \$1,166,000 | \$399,000 | \$767,000 | Lag 3 | \$1,784,000 | 77.6% | \$987,985 | \$220,985 |
| Aug-Year 4 | \$1,230,000 | \$737,000 | \$493,000 | Lag 2 | \$819,000 | 35.6% | NA | |
| Sep-Year 4 | \$1,400,000 | \$1,327,000 | \$73,000 | Lag 1 | \$56,000 | 2.4% | NA | |

PMPM (Aug-Year3) = \$1,871,000 / 11,700 = \$159.91

PMPM (Sep-Year3) = \$2,298,000 / 11,400 = \$201.58

PMPM (Aug-Year4) = \$159.91 \* 1.07 = \$171.11

Projected Claims (Aug-Year4) = \$171.11 \* 11,900 = \$2,036,192

Reserve (Aug-Year4) = \$2,036,192 - \$493,000 = \$1,543,192

PMPM (Sep-Year4) = \$201.58 \* 1.07 = \$215.69

Projected Claims (Sep-Year4) = \$215.69 \* 12,100 = \$2,609,843

Reserve (Aug-Year 4) = \$2,609,843 - \$73,000 = \$2,536,843

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gh201u-ghfva-2021f-q5-1.png)

### Examiner Report

Candidates had a difficult time with making correct calculations. Challenges include the correct length of lag durations and the claims data to be used for the calculation. Since this is the last question, some candidates may have experienced a challenge with limited time.

## Part b (3 points)

The Chief Actuary wants you to perform a run-out study of the reserves calculated as of September 30, Year 4, utilizing the data paid through December 31, Year 4.

Calculate the difference between the original reserve and the revised reserve from the run-out study. Show your work

### Explanation

| | | (H) Paid Thru Dec - Year 4 | (I) Lag factors from part a | (J) = (A) / (E) Revised Ultimate | (K) = (J) - (H) Reserve as of 12/31/Year 4 | (L) 4th Qtr Payments | (M) = (K) + (L) Run-out Reserve | (N) = (G) Original Reserve |
|---|---|---|---|---|---|---|---|---|
| Lag 17 | Aug-Year 3 | \$1,871,000 | 100.0% | | | | | |
| Lag 16 | Sep-Year 3 | \$2,298,000 | 100.0% | | | | | |
| Lag 15 | Oct-Year 3 | \$2,185,000 | 100.0% | \$2,185,000 | \$0 | \$0 | \$0 | \$0 |
| Lag 14 | Nov-Year 3 | \$2,436,000 | 100.0% | \$2,436,000 | \$0 | \$4,000 | \$4,000 | \$5,303 |
| Lag 13 | Dec-Year 3 | \$1,782,000 | 100.0% | \$1,782,000 | \$0 | \$13,000 | \$13,000 | \$6,955 |
| Lag 12 | Jan-Year 4 | \$1,888,000 | 100.0% | \$1,888,000 | \$0 | \$16,000 | \$16,000 | \$9,827 |
| Lag 11 | Feb-Year 4 | \$1,131,000 | 99.8% | \$1,133,466 | \$2,466 | \$15,000 | \$17,466 | \$10,292 |
| Lag 10 | Mar-Year 4 | \$1,629,000 | 99.6% | \$1,635,405 | \$6,405 | \$42,000 | \$48,405 | \$24,545 |
| Lag 9 | Apr-Year 4 | \$1,252,000 | 99.5% | \$1,258,572 | \$6,572 | \$76,000 | \$82,572 | \$36,404 |
| Lag 8 | May-Year 4 | \$1,489,000 | 99.1% | \$1,502,733 | \$13,733 | \$64,000 | \$77,733 | \$66,189 |
| Lag 7 | Jun-Year 4 | \$1,321,000 | 98.5% | \$1,341,431 | \$20,431 | \$342,000 | \$362,431 | \$81,199 |
| Lag 6 | Jul-Year 4 | \$1,166,000 | 97.0% | \$1,202,094 | \$36,094 | \$399,000 | \$435,094 | \$220,985 |
| Lag 5 | Aug-Year 4 | \$1,230,000 | 95.6% | \$1,287,131 | \$57,131 | \$737,000 | \$794,131 | \$1,543,192 |
| Lag 4 | Sep-Year 4 | \$1,400,000 | 92.3% | \$1,516,117 | \$116,117 | \$1,327,000 | \$1,443,117 | \$2,536,843 |

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gh201u-ghfva-2021f-q5-2.png)

Difference = \$4,541,734 - \$3,293,949 = \$1,247,785

## Part c (1 point)

List considerations of Actuarial Standard of Practice #5 that can be used in estimating incurred claims.

### Explanation

Considerations include:

- Health Benefit Plan Provisions and Business Practices
- Economic and other External influences
- Behavior of Claimants
- Organizational Claims Administration
- Claim Seasonality
- Credibility
- Risk Characteristics and Organizational Practices by Line of Business
- Legislative Requirements
- Carve-Outs
- Special Considerations for Long-term Products (not applicable for health insurance)

### Examiner Report

There was some confusion on what ASOP 5 represents.
