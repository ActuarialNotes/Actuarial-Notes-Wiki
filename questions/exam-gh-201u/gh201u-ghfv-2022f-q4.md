---
id: "gh201u-ghfv-2022f-q4"
exam: "Exam GH-201U"
originally_exam: "Exam GHFV"
topic: "Completion Factor Method"
learning_objective: "Reserving"
difficulty: hard
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Completion+Factor+Method
  - Concepts/Data+Quality
  - Concepts/Claim+Reserve
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:a71b5fc833fc113794c5f12db6b6f82f6432a48337f061820290314d57469c86
  sources:
    - "Exam GH 201-U curated past exam questions, pp. 24-27, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf"
    - "Exam GH 201-U curated past exam solutions, pp. 30-33, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf"
    - "Exam GH 201-U curated past exam workbook, tabs LO1 Q10 and LO1 A10, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-gh-201u/gh201u-ghfv-2022f-q4.md
---

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx), tab *LO1 Q10*.

## Part a (2 points)

Describe considerations associated with establishing reserves for short-term benefits.

### Explanation

- Incurral dating method – some methods incur for claims as they occur and some incur for claims in the future
- Reserve basis – for STAT, GAAP, and Tax use different margin, methods, interest, and continuance tables
- Internal considerations – such as internal staffing or computer system changes
- External considerations – such as epidemics, new government laws
- Economic – such as pent up demand after a recession for discretionary services
- Reserve cells – separate estimation for claims exhibiting different claim cost, frequency, or severity
- Controls and reconciliation – review and confirm the data underlying the analysis
- Claim seasonality – adjust for the impact of seasonality

### Examiner Report

Part (a) was large a recitation of a list from Chapter 39 of Group Insurance. Most candidates did moderately well on this part with very few candidates receiving either the full score or no points. Only responses with descriptions were awarded points. Candidates were awarded additional points for relevant responses beyond those listed below.

## Part b (1 point)

You are an actuary at Creative Actuarial Consulting Company (CACC) and have been provided the dental claims data from your largest US client BigCo. A review of the data has not yet been performed.

In the Excel spreadsheet, you are provided with BigCo paid clams by incurred month from January 2020 through March 2021, along with membership and earned premium for each month. You notice a gap in data as a result of dental offices being closed from March 15, 2020 through June 15, 2020 due to the Covid-19 lockdown.

Describe considerations for setting reserves for BigCo on March 31, 2021.

### Explanation

- Since no claims were incurred in April and May we would not want to include those two months in any averaging.
- There is likely some built up demand in the months that followed. That will cause reserves needing to be higher.
- Because of deferred care, health claims in the following months might be higher.
- Due to the economic impact of covid-19, individuals may not have the finances to pay for dental services and forgo their visit. Saves money now, but likely has a bigger impact down the road.

### Examiner Report

Part (b) asked candidates to apply the list from Part (a) in a specific situation. Candidates generally recognized that Covid was an event that needed to be addressed and most candidates recognized that either you need to adjust for changes in incurred costs or in completion factors. Candidates were awarded additional points for relevant responses beyond those listed below.

## Part c (2 points)

Calculate the IBNR reserve as of March 31, 2021 using the age-to-ultimate development method. Show your work.

### Explanation

Note for the prior 8 months, claims have been complete at month 4.

Data prior to August 2020 is not used due to the impact of the COVID 19 pandemic on claims.

Paid to Paid factor

![Table, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gh201u-ghfv-2022f-q4-1.png)

| | Inc. and Pd | Age to Ult. | Incurred. | IBNR |
|---|---|---|---|---|
| 12/1/2020 | 387 | 1 | 387 | 0 |
| 1/1/2021 | 464 | 0.980848 | 473 | 9 |
| 2/1/2021 | 413 | 0.839418 | 492 | 79 |
| 3/1/2021 | 194 | 0.426312 | 455 | 261 |

**Total 349**

### Examiner Report

Many candidates received full credit on this part. Common errors included either including January 2020 and February 2020 incurrals in data to develop the completion factor when the payment pattern has clearly changed or basing the completion factors entirely on January 2020 and February 2020 data. Although the answer below uses a link-ratio method, full credit was also given to candidates who based completion factors only on incurred months that were fully complete.

## Part d (1 point)

Evaluate the reasonableness of the reserve from (c) using membership and premium data. Show your work and justify your answer.

### Explanation

| | | |
|---|---|---|
| Average PMPM for complete data after pandemic: | 17.07 | June 2020-November 2020 |
| Average LR for complete data after pandemic: | 71% | June 2020-November 2020 |

Implied Incurred for Incomplete Months

| | PMPM | Loss Ratio |
|---|---|---|
| 1/1/2021 | 17.22 | 72.0% |
| 2/1/2021 | 19.59 | 81.8% |
| 3/1/2021 | 17.93 | 74.3% |
| Average | 18.22 | 75.9% |

The PMPM and loss ratio is reasonably aligned with historical average.

**Therefore, the reserve appears reasonable.**

### Examiner Report

This part was looking for the candidate to do a comparison of both implied PMPMs and implied loss ratios based on the monthly incurred claims calculated in the prior question. Many candidates only performed one of the tests.

## Part e (3 points)

BigCo requests a memorandum outlining your findings, including any limitations. CACC uses the following table to assess compliance with ASOP 23.

| Analysis of Issues and Recommended Practices | Level of Compliance | Recommendation for Improvement |
|---|---|---|
| Selection of Data | | |
| Review of Data | | |
| Use of Data | | |
| Reliance on Data Supplied by Others | | |
| Reliance on Other Information Relevant to the Use of Data | | |
| Confidentiality | | |

(i) (2 points) Assess the level of compliance for each listed consideration. Justify your answer.

(ii) (1 point) Recommend improvements to BigCo for each deficient consideration.

### Explanation

- Selection of Data

Mostly compliant. Given that the data looks complete for the analysis it is the right data, but there is some concern for the lack of data during the closure.

Identify other sources that may help fill in the gap -- potentially historical data for the client or other industry data

- Review of Data

Deficient. The client explicitly indicates no review has been conducted. A review is necessary given the gaps in the data and further analysis will be required.

Review with the client if the lags after the office closure are expected to return to the lags experienced prior to the office closure.

- Use of Data

Mostly compliant. The data is appropriate for the calculation requested. However, there are issues within the data that must be understood, or it could limit the analysis. Validate data to ensure a higher level of appropriateness to complete the reserve calculation.

- Reliance on Data Supplied by Others

Possibly deficient. Much is not known about the data source.

Review the data provided with the client to better understand how the information ties out with the general ledger and reconcile to other sources. Disclose any reliance of the claims data.

- Reliance on Other Information Relevant to the Use of Data

Possibly deficient. The client did not provide any contract or plan/benefit details, which may be relevant to the reserve calculation. The loss ratio appears to have improved since the pandemic, perhaps caused by a change in benefits.

Review with the client if the contract provisions and plan details changed once the pandemic began, or why the client believes the change in loss ratio occurred.

- Confidentiality

i. Compliant, to the extent CACC properly protects the information.

ii. No improvement required

### Examiner Report

Part (e) (i) asked the candidate to apply ASOP 23 to the specific situations described. Most candidates scored some points on the question but few candidates received a full score. Part (e) (ii) asked the candidate to recommend improvements for deficient considerations. The primary improvements to be identified were performing a review of the data and looking for additional data to give some perspective on things such as possible seasonality and whether the slow payment patterns for January 2020 and February 2020 were related to processing issues resulting from Covid shutdowns.
