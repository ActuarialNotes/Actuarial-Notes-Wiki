---
id: "gh201c-ghfvc-2022s-q2"
exam: "Exam GH-201C"
originally_exam: "Exam GHFVC"
topic: "Claim Reserve"
learning_objective: "Reserving"
difficulty: medium
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Claim+Reserve
  - Concepts/Disability+Income+Insurance
  - Concepts/Seasonality
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:8c672f8a0147f7ef35fa96607baecb5a1f0b29100072c5b2c5850bb55f16a2aa
  sources:
    - "SOA Exam GH 201-C curated past questions, GH FVC, Spring 2022, Q2, pp. 22-24, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf"
    - "SOA Exam GH 201-C curated past solutions, GH FVC, Spring 2022, Q2, pp. 32-36, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf"
    - "SOA Exam GH 201-C curated workbook, tab GH FVC Spring 22 #2, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx"
  open_findings: 2
  open_critical: 0
  log: .verify/questions/exam-gh-201c/gh201c-ghfvc-2022s-q2.md
---

## Part a (3 points)

You are an actuarial manager at a Long Term Disability (LTD) insurer. You receive the following email from your direct report.

Hi, I was asked to help calculate the pending reserve for one of our members, age 40. We were informed of the claim one month after the end of the three-month elimination period. This member has a \$1000 monthly benefit payable for six months. I used our normal assumptions (interest rate at 4%, pending factor of 60%) and came up with a pending reserve of \$2747.27. Can you help review this to make sure I'm coming up with the correct answer?

(i) Critique the accuracy of your direct report's calculated pending reserve using your own estimate from the continuance table provided. Show your work.

| Claim Duration (months) | Age 40 at Claim |
|---|---|
| 0 | 1000 |
| 1 | 960 |
| 2 | 920 |
| 3 | 880 |
| 4 | 845 |
| 5 | 815 |
| 6 | 790 |
| 7 | 765 |
| 8 | 745 |
| 9 | 725 |
| 10 | 0 |

You receive a follow-up email from your direct report.

Hi, it turns out I had it backwards on when we were informed of the claim. Rather than one month after the end of the elimination period, it's supposed to be one month before the end of the elimination period. Sorry about that!

(ii) Evaluate how the pending reserves may change based on the follow-up email.

### Explanation

![Exhibit, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gh201c-ghfvc-2022s-q2-1.png)

For pending claims that have completed the elimination period, the claim reserve may be computed as the product of the pending factor and the sum of (a) the tabular reserve at the current claim distribution, and (b) the accumulated value of past claim payments that have not yet been made since the claim is not yet approved.

For pending claims that are still in the elimination period, the claim reserve may be computed as the product of the pending factor and the tabular claim reserve at the end of the elimination period.

The correction means that the pending reserve comes down, as there are not yet any accumulated claims to pay out.

### Examiner Report

Commentary listed underneath question component.

Part (i) was very well answered by most candidates. Where most candidates went wrong, they didn't assume payments occurred mid-point. Points were still provided if their assumptions for beginning or end of month were clearly stated. Some candidates forgot to provide critique on the analyst's results after performing the calculations. Some candidates did not properly use the continuance factors at time 4, but rather another time period. Some candidates confused the pending reserve with the tabular reserves.

For Part (ii), most candidates had a good understanding as to the impact this change would have on the pending reserve. Some candidates provided contradictory statements without explicitly stating the impact on the pending reserve.

## Part b (4 points)

Your direct report has put together the table below listing considerations for each of short and long term reserves.

| Consideration | Long Term Reserves | Short Term Reserves |
|---|---|---|
| 1. Seasonality | X | |
| 2. Internal staff practices | | X |
| 3. Economic conditions | X | |
| 4. Claim Expenses | X | |
| 5. Reserve cells | X | |
| 6. Policy provisions | X | X |
| 7. Data integrity | | X |
| 8. Insurance characteristics | X | |

(i) (2 points) Describe each consideration listed in the table above.

(ii) (2 points) Critique the accuracy of each row in the table above.

### Explanation

(i) FALSE, seasonality is a short term consideration. Claims may increase or decrease significantly at various times of the year.

(ii) TRUE, internal company practices are a short term consideration. Fluctuating payment patterns can be caused by staffing practices and staffing events (vacations, layoffs, unusual weather), changes in computer systems, and other company specific practices.

(iii) FALSE, economic conditions are a short term consideration. Recessions will affect claims for elective treatments but cause an increase in incidences and durations of claim where people fear the loss of coverage.

(iv) TRUE, Claim Expenses are a short term consideration. However, they are also a long term consideration. Short Term – Accounting standards require recognition of a liability for the administrative expenses related to the incurred but not paid claims. Long Term – Insurers must also make provision for the expenses related to the management and payment of claims.

(v) FALSE, reserve cells are a short term consideration. For medical benefits, reserves for hospital benefits may be estimated separately from those for physician benefits. Can be set up by group size, by medically underwritten vs guaranteed issue, by over 65 vs under 65, by deductible size, by network, or by region.

(vi) TRUE, policy provisions are both short term and long term considerations. Short Term – The types of benefits, utilization incentives, or disincentives, claim sizes in general, and other policy provisions, can dramatically affect the pattern of claim payments. One must consider the frequency of claim payment, as well as the severity of claims. Long Term – Inclusions such as COLA, Partial and Residual Benefits, Survivor Benefits, Benefit Integration, Benefit Limitation, Waiver of Premium, Non-Level Daily Benefits.

(vii) FALSE, data integrity is both short term and long term consideration. Unlike the aggregate reserves computed for short-term health benefits, tabular reserves for long-term benefits are heavily dependent on the underlying seriatim claim data. Regular audits should be performed.

(viii) FALSE, insurance characteristics are a short term consideration. In general, new plans will typically have long lags initially, but will typically become shorter after the initial period after issue has passed. Severity of claims may also impact lag.

### Examiner Report

In general, Part (i) was well answered. Insurance characteristics in particular was not answered very well. In some cases, the descriptions were repetitive and didn't clearly outline the consideration itself.

In general, Part (ii) was not very well answered. Most candidates thought all considerations impacted both long term and short term reserves, without going into detail or providing support. Some candidates only stated a true/false without supporting arguments. Some candidates only called out what was wrong in the table, without confirming the correct elements of the table.

## Part c (1 point)

List and describe considerations of short term and long term reserves not identified above.

### Explanation

Short Term Considerations

- Controls and Reconciliation – Ensure the data being used by the actuary reconciles and is consistent with the data and reporting practices used by the accounting department.
- External Influences – Environmental influences like epidemics, governmental mandates, new laws.

Long Term Considerations

- Morbidity Assumptions – The determination of the appropriate morbidity basis (continuance table) depends on the type of benefit being reserved, and on the purpose for which the reserves are being computed.
- Interest Rates – Rates for statutory reserves are generally specified by law. Rates for GAAP reserves are generally equal to a company's expected investment income rate on the assets backing its claim reserves.

### Examiner Report

Several candidates provided a list of considerations without describing. Several candidates restated considerations that were outlined in the earlier question, without providing new considerations. Very few candidates answered this portion strongly. Additional credit was awarded for relevant answers not identified in the list below.
