---
id: "gh201c-ghvrc-2024s-q1"
exam: "Exam GH-201C"
originally_exam: "Exam GHVRC"
topic: "Completion Factor Method"
learning_objective: "Reserving"
difficulty: hard
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Completion+Factor+Method
  - Concepts/Claim+Reserve
  - Concepts/Data+Quality
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:fdc4bb5c23a4d949f87011462436b06e11a7885068a5a51162c75301a352eb9c
  sources:
    - "SOA Exam GH 201-C curated past questions, GH VRC, Spring 2024, Q1, pp. 39-40, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf"
    - "SOA Exam GH 201-C curated past solutions, GH VRC, Spring 2024, Q1, pp. 64-69, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf"
    - "SOA Exam GH 201-C curated workbook, tab GH VRC Spring 24 #1, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx"
    - "SOA Exam GH 201-U curated workbook, tabs LO1 Q14 and LO1 A14, sha256:efc26ed5b6f12be478ed6bd67bcbfbb9dd939b47c9054ceefb3601f011aeded2 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-201c/gh201c-ghvrc-2024s-q1.md
---

You work for a company that added small group commercial health business six months ago, and you are responsible for coming up with the hospital claims reserve. You have three years of detailed hospital claim information for large group commercial health business in the same market. You only have total admits and paid hospital claims by month for the small group business.

The SOA's GH 201-C workbook prints another question under this one's name. The data for this question are in [its GH 201-U workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx), tab *LO1 Q14*.

## Part a (3 points)

(i) Describe four ways you could set a monthly Incurred But Not Reported (IBNR) reserve estimate for small group hospital claims, including the data needed to use each approach.

(ii) Propose a ranking of the four methodologies listed in part (a) (i), with #1 being the best and #4 being the worst in terms of methodologies to use when setting the small group IBNR reserve for hospital claims. Justify your answer.

### Explanation

(i)

- Set the IBNR estimate using the expected loss ratio.
  - Under this approach, the IBNR = Expected Loss Ratio \* Revenue - Paid Claims
  - Data required: Need expected loss ratio through 6/30/202X as the paid claims to date are already provided
- Set the IBNR estimate using the budgeted claims.
  - Under this approach, the IBNR = Budgeted claims \* enrollment – paid claims
  - May need to adjust for population differences from the budget.
  - Data required: Need budgeted claims through 6/30/202X as the paid claims to date are already provided
- Set the IBNR estimate using the traditional completion factor approach with small group hospital paid claims data.
  - Under this approach, completion factors are developed based on the hospital lag triangle and an incurred claim estimate by month is developed as Paid Claims / Completion Factor. IBNR = Estimated Incurred Claims - Paid Claims
  - Data required: Hospital paid data with incurred and paid dates to construct a lag triangle. However, with only 6 months of data it may be difficult to develop appropriate completion factors. Paid claims to date are already provided.
- Set the IBNR estimate using the traditional completion factor approach with proxy completion factors from the large group business.
  - Under this approach, completion factors would not be specific to small group hospital claims; rather based on patterns for hospital claims from another block of business different source of data could be used.
  - The incurred claim estimate by month is developed as Paid Claims / Completion Factor. IBNR = Estimated Incurred Claims - Paid Claims
  - Claim patterns may not be appropriate given differences in seasonality (benefit richness differences between the segments) or delays caused by implementation of claims system.
  - Data required: Hospital paid data with incurred and paid dates to construct a lag triangle from the large group business are needed. Paid claims to date are already provided.
- Set the IBNR estimate using pre-authorizations (or admissions).
  - IBNR = Number of Admissions x Assumed Cost per Admit - Paid Claims
  - Not all pre-authorizations become claims and some claims (e.g. OON) are not subject to pre-authorizations
  - Data required: Need average cost per admission. The other data needed includes number of admits per month, and paid claims by month, which are already provided.

(ii)

1. Set the IBNR using Authorization Data – all the data needed has been provided, so it would be the quickest methodology to use

2. Set the IBNR using the Expected Loss Ratio – all the data to use this method has been provided except for the expected loss ratio. The expected loss ratio is something that the company should have internally and reflects emerging experience in terms of the revenue sold (presumably reflects risk of business is sold)

3. Use large group completion factors. This makes sense if claim patterns are similar for both products and if the system was set up on time for the new block (no delays); if slower set up, may need to add larger higher margin since large group block would be operating at normal speeds

4. Use budget claims. This data is available but it does not reflect any of the emerging data so least useful approach.

### Examiner Report

This question aimed to test candidates on Incurred But Not Reported reserving, including applying two specific methods. Generally, candidates were able to score partial marks throughout, however, in order to get full marks while being mindful of time, there are ways of organizing the provided data to facilitate calculation.

Majority of candidates were able to name four ways to set up Incurred But Not Reported (IBNR) reserves and ranking them, however, candidates whom identified reserving techniques suitable for IBNR and also specifically highlighted data requirements were able to get full marks. Model solution incorporates acceptable methods, however, other methods were also acceptable given that they were described, including the data needed, and ranked with justification. Candidates were required to include subtraction of paid claims to date in order to receive full marks.

## Part b (3 points)

In the Excel spreadsheet, you are provided information on the hospital claims as well as your intern's IBNR reserve estimate of \$29,330,000 as of 6/30/20X2.

(i) Critique the intern's IBNR reserve estimate.

(ii) Recommend the hospital IBNR reserve that you would record at 6/30/20X2. Justify your answer and show your work.

|  | Jan 20X2 | Feb 20X2 | Mar 20X2 | Apr 20X2 | May 20X2 | Jun 20X2 | Total |
|---|---|---|---|---|---|---|---|
| Members | 410 | 430 | 480 | 600 | 650 | 675 | 3,245 |
| Pre-authorized admissions | 2 | 4 | 5 | 4 | 7 | 7 | 29 |
| Revenue | \$328,000 | \$346,150 | \$388,800 | \$489,000 | \$529,750 | \$573,750 | \$2,655,450 |
| Physician paid claims | \$104,676 | \$124,546 | \$186,527 | \$235,091 | \$284,077 | \$190,300 | \$1,125,217 |
| Hospital paid claims | \$64,913 | \$129,879 | \$161,629 | \$128,651 | \$220,025 | \$208,007 | \$913,104 |

The intern's estimate of the small group hospital IBNR at 6/30/20X2:

| Item | Amount |
|---|---|
| Cost per admission | \$58,000 |
| x Average member months | 540.83 |
| Total incurred claims | \$31,368,333 |
| - Total paid claims | \$2,038,321 |
| Hospital IBNR | \$29,330,012 |

### Explanation

(i)

- The INTERN is drastically overstating the IBNR estimate, with an IBNR estimate of over \$29M when compared to revenue and/or claims paid.
- Average hospital claim cost per admit can be calculated by reviewing hospital paid claims data and pre-authorized admission, with the earlier months (more complete) of January and February averaging about \$32,500
- When calculating IBNR based on admits, the intern should have multiplied by the number of pre-authorized admits, not average member months
- Paid claims being subtracted should only be hospital paid claims; it should not include physician paid claims
- The INTERN should consider including explicit conservatism in their estimate. Apply an additional percentage load to the IBNR to account for the additional uncertainty due to normal claims volatility as well as the fact that the calculation of average hospital claims per admit data may not yet be complete. An additional load between 5% and 20% could be reasonable.

(ii) IBNR = [Cost per Admit] x [# admits] – [Total Paid Hospital Claims]

Although Jan and Feb are not 100% complete, the cost per admission is around \$32,500, so using \$33,000 would be a reasonable assumed cost per admit.

(A cost per admit between \$32,500 and \$40,000 would be reasonable)

IBNR = [33,000] x [29] – [\$913,104]

IBNR = \$957,000 - \$913,104

IBNR = \$43,896

Due to potential claims volatility of the new business, an explicit load of 10%, or \$4,390 (Additional load between 5% and 20% could be reasonable, depending on the candidate's assumed cost per admit. For example, if they are assuming a cost per admit of \$40,000 including 20% explicit conservatism would be too conservative).

### Examiner Report

Majority of candidates were able to identify that the intern's estimate incorrectly used average member months instead of number of admits, that paid claims incorrectly included physician claims, and that the source of the cost per admit assumption was unclear. In order to get full marks, candidates were required to identify that the current estimate is overstated (as a result of any of the identified errors above, or by a reasonableness check), derive an appropriate average hospital claim cost per admit, and include an appropriate explicit load to take into account that the paid claims data used to derive cost per admit may not yet be complete. Candidates who used the same cost per admit as the intern but explicitly questioned where it came from were awarded partial credit.

## Part c (3 points)

In the Excel spreadsheet, Exhibits 1 and 2 provide enrollment and a history of paid claims by month for a block of small group dental business that has been declining in enrollment over the last few years. Assume claims are fully complete by 18 months from incurred date.

Calculate the unpaid claim liabilities as of 8/1/20X2 using a development method that addresses the enrollment decline for the following completion ratios. Show your work.

(i) 3-month average completion ratios

(ii) 6-month average completion ratios

(iii) 9-month average completion ratios

### Explanation

Leveraging the provided claims triangle and enrollment, PMPM claims triangle is calculated.

| Completion factor by run-out | 3-month average | 6-month average | 9-month average |
|---|---|---|---|
| 0 months | 0.171 | 0.158 | 0.152 |
| 1 month | 0.566 | 0.536 | 0.524 |
| 2 months | 0.741 | 0.714 | 0.704 |
| 3 months | 0.840 | 0.817 | 0.804 |
| **Unpaid claim liability** | **\$1,133,159,387** | **\$1,291,548,662** | **\$1,368,079,682** |

The SOA's full working is in [its GH 201-U workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-excel.xlsx), tab *LO1 A14*.

### Examiner Report

Candidates generally were able to do well in this question, however, there are certain ways to organize the data to facilitate the calculations faster. This revolves around the idea of being able to drag formulae as opposed to having to change formulae manually. Candidates were also asked to address the enrollment decline. Candidates were able to use either a PMPM approach prior to deriving completion ratios or a weighted average approach to calculating the average completion ratios. While the PMPM approach doesn't impact the final result (due to each successive incurral month's completion ratio derivation from cumulative claims being based on the same headcount), candidates were required to at least address the enrollment in some way.

## Part d (1 point)

Recommend which completion ratios to use in your final estimate. Justify your answer.

### Explanation

Many responses are acceptable, which may include some of the below:

The 6-month average because the claims are completing more quickly in recent months. 9-month average estimates are higher because there is less ability to react to recent changes. 3-month may be too reactive.

The 6-month average because it strikes a good balance between a stable and credible answer while still incorporating some of the speed up in claims for recent months.

The 3-month average has the advantage of using more current data that reflets current trends in payment patterns unlike longer periods which would smooth those out (bury the current trends).

The 6-month or 9-month average because I don't want to give too much credit to the recent speed up, it may be a false sign.

The 9-month average smooths things which is consistent with a desire to recognize change slowly and not over-react to changes.

The 9-month average is typically smoother, but may bury recognition of more current trends in payment patterns.

### Examiner Report

Candidates were generally awarded points if they were able to justify their answer appropriately. In order to get full marks, candidates generally had to present multiple reasons for their recommendation.
