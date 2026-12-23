---
id: "ila201u-ilalfmu-2024s-q2"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "GAAP"
learning_objective: "U.S. Financial Reporting Requirements"
difficulty: hard
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/GAAP
  - Concepts/Reserve
  - Concepts/Deferred+Acquisition+Cost
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:23460c6c57eeb14499366bd3838d9a9c69b149b08a8498af64eb2e2311396d4a
  sources:
    - "SOA ILA 201U Curated Past Exam Questions, pp. 23-25, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf"
    - "SOA ILA 201U Curated Past Exam Solutions, pp. 34-39, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf"
    - "SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2024s-q2.md
---

You are a valuation actuary at QWE Life, a company that recently entered into the market for long term care (LTC) products.

*Part (b) is no longer on this exam and left out.*

## Part a (4 points)

For the new LTC product, you are given:

**Claim projections**

| Incurral Year | Projection Year 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| 1 | 2,500 | 2,250 | - | - | - |
| 2 | | 6,063 | 5,456 | - | - |
| Total | 2,500 | 8,313 | 5,456 | - | - |

**Corporate Bond Yield Curve**

| Moody's rating | Curve | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Prime | Spot | 5.00% | 5.50% | 5.25% | 4.50% | 4.00% |
| High Grade | Spot | 5.25% | 5.25% | 5.00% | 4.75% | 4.50% |
| Upper Medium | Spot | 5.50% | 6.00% | 5.50% | 5.00% | 4.75% |
| Prime | Forward | 5.00% | 6.00% | 4.75% | 2.25% | 2.00% |
| High Grade | Forward | 5.25% | 5.25% | 4.50% | 4.00% | 3.50% |
| Upper Medium | Forward | 5.50% | 6.50% | 4.50% | 3.50% | 3.75% |

(i) Calculate the claim reserve under US GAAP for year 1 and 2 using the spot rate locked in at issue. Show all work.

(ii) Calculate the claim reserve under US GAAP for year 1 and 2 using the forward rate locked in at issue. Show all work.

### Explanation

Claim reserves under US GAAP are equal to the present value of future projected claims discounted back to the beginning of the desired claim projection year using the upper medium interest rates.

CV(x,y) = Claim Reserve at the beginning of projection year x for claims incurred in year y associated with claim payments being made in year y and later. Claims are assumed to be paid at the end of the year.

(i)

Total Claim Reserve at Beginning of Projection Year 1 = CV(1,1) + CV(1,2)

CV(1,1) = 2,500 / (1+.055)^1 + 2,250 / (1+.06)^2

= 2,369.67 + 2,002.49 = 4,372.16

CV(1,2) = 6,063 / (1+.06)^2 + 5,456 / (1+.055)^3

= 5,396.05 + 4,646.40 = 10,042.45

Total Claim Reserve at Beginning of Projection Year 1 = 4,372.16 + 10,042.45 = 14,414.61

Total Claim Reserve at Beginning of Projection Year 2 = CV(2,1) + CV(2,2)

CV(2,1) = 2,250 / (1+.06)^1 = 2,122.64

CV(2,2) = 6,063 / (1+.06)^1 + 5,456 / (1+.055)^2

= 5,719.81 + 4,901.96 = 10,621.77

Total Claim Reserve at Beginning of Projection Year 2 = 2,122.64 + 10,621.77 = 12,744.41

(ii)

Total Claim Reserve at Beginning of Projection Year 1 = CV(1,1) + CV(1,2)

CV(1,1) = 2500 / (1+.055) + 2250 / (1+.065) /(1+.055)

= 2,369.67 + 2,002.54 = 4,372.21

CV(1,2) = 6,063 / (1+.065) / (1+.055) + 5,456 / (1+.045) / (1+.065) / (1+.055)

= 5,396.17 + 4,646.82 = 10,042.99

Total Claim Reserve at Beginning of Projection Year 1 = 4,372.21 + 10,042.99 = 14,415.20

Total Claim Reserve at Beginning of Projection Year 2 = CV(2,1) + CV(2,2)

CV(2,1) = 2,250 /(1+.065) = 2,112.68

CV(2,2) = 6,063 / (1+.065) + 5,456 / (1+.045) / (1+.065)

= 5,692.96 + 4,902.40 = 10,595.36

Total Claim Reserve at Beginning of Projection Year 2 = 2,112.68 + 10,595.36 = 12,708.04

### Examiner Report

This part of the question tested the candidates' understanding of U.S. GAAP valuation principles and methods.

For this part of the question, candidates were required to determine GAAP claim reserves for a new long-term care product by discounting claims in their year of incurred to the beginning of the first two claim projection years using given spot and forward interest rates.

Candidates generally calculated the GAAP claim reserves accurately. However, candidates had difficulty with distinguishing the projection year from year of incurred or that claims incurred in a particular projection year may be associated with additional claim payments in a later projection year and would be included in the calculation of the GAAP claim reserve for the earlier projection year. Many candidates only calculated GAAP claim reserves as of the beginning of projection year 1 and did not calculate the GAAP claim reserve at the beginning of projection year 2. Another common error was the derivation of the discounted interest rates. In most cases, candidates derived the projection year 1 values correctly, but when calculating the projection year 2 values candidates used the same discount rates used in their projection year 1 calculations. The solution is based on the spot and forward rates provided in the question. Typically, spot and forward rates are directly related. It is this relationship which should result in identical results. However, that relationship does not exist in the spot and forward rates for this question. Candidates who realized and demonstrated this concept received full credit.

## Part c (4 points)

To boost competitiveness for the LTC product, QWE's chief marketing officer has decided to increase the commission on the LTC products. The agents selling the policies have proposed the following commission schedules:

- Schedule A: 10% commission on first year premium only
- Schedule B: 1% commission on all premium collected
- Schedule C: fixed cost per year regardless of sales. Cost is approximately 8% of projected first year premium

The expected life of the policy is 30 years.

Identify the commission schedule that:

(i) Results in the least statutory surplus strain at issue.

(ii) Results in the highest GAAP net income.

(iii) Results in the least mismatch between statutory income and GAAP income.

Justify your answer.

### Explanation

(i) The commission schedule which results in the least statutory surplus strain at issue is the commission schedule which produces the least amount of expenses in the first year. Expenses are expensed as incurred in a statutory income statement. Thus, Schedule B with its 1% of commission on all premium collected will produce the least amount of expenses among the three schedules in the first year.

(ii) The commission schedule which results in the highest GAAP income is Schedule A because its commissions are deferrable and amortized over 30 years since its commissions are in excess of 0% ultimate commissions. Annually such expenses would be amortized (expensed) in a GAAP income statement as 1/3% of premiums in each year on a straight-line basis for 30 years. The commissions for both Schedules B and C are not deferrable and would be expensed as incurred. The amortized expenses for Schedule A are lower than the expenses incurred by Schedules B and C and results in the least expense reduction of the three schedules.

(iii) The commission schedules that result in the least mismatch between statutory income and GAAP income are Schedules B and C. Schedule B's commissions are not deferrable since its commission schedule are a level percent of premium without a lower ultimate commission and thus, its expenses are identically expensed as incurred in both Statutory and GAAP income statements. Schedule C's commissions are classified as fixed expenses since they do not directly vary with sales and as a result, are not deferrable and thus, as similar to Schedule B, its expenses are identically expensed as incurred in both Statutory and GAAP income statements. This is not true for Schedule A since its commissions are deferrable and therefore, its expenses in a GAAP income statement will not match the expenses in a Statutory income statement.

### Examiner Report

Candidates generally did well on this part of the question. Many candidates demonstrated their knowledge of which commission schedule had expenses which were eligible for deferral into a DAC asset and available for amortization. Candidates also demonstrated their understanding how deferability of an expense or lack of deferability impacts statutory surplus, GAAP net income, and the relationship between statutory and GAAP income statements. For part (iii) candidates received full credit if they answered Schedule B, Schedule C, or Schedules B and C.

For this part of the question, candidates were required to evaluate the impact of three proposed commission scales to GAAP and statutory income statements.
