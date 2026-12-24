---
id: "gh201c-ghfvc-2022s-q4"
exam: "Exam GH-201C"
originally_exam: "Exam GHFVC"
topic: "Reserve"
learning_objective: "Reserving"
difficulty: hard
type: multi-part
year: 2022
session: Spring
wiki_link:
  - Concepts/Reserve
  - Concepts/Claim+Reserve
  - Concepts/Premium+Deficiency
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:25d8db7c4fcef78bc81dc9a0edd4a6257c6c3eda4819b3848d8c92c0959ee56b
  sources:
    - "SOA Exam GH 201-C curated past questions, GH FVC, Spring 2022, Q4, pp. 28-29, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf"
    - "SOA Exam GH 201-C curated past solutions, GH FVC, Spring 2022, Q4, pp. 37-40, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf"
    - "SOA Exam GH 201-C curated workbook, tab GH FVC Spring 22 #4, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx"
    - "FASB, Accounting Standards Update No. 2018-12, Targeted Improvements to the Accounting for Long-Duration Contracts, p. 2, sha256:bf0f479fa68098b0ea9fffa32854a174da74c15c378fb1cd32698cdef3165c4d — https://storage.fasb.org/ASU%202018-12.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-201c/gh201c-ghfvc-2022s-q4.md
---

You are the lead reserving actuary at Family Insurance Company (FIC), a small health insurance company whose primary market is selling Affordable Care Act (ACA)-compliant insurance.

Recently, a new type of head lice has emerged which causes more severe reactions due to secondary infections. Most kids infected need to be treated with antibiotics, while a few have also required hospitalization. Unfortunately, there is no treatment to stop the spread of these lice, and schools across the country have switched to remote learning. As a result, many parents have also been required to switch to working from home.

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx), tab *GH FVC Spring 22 #4*.

## Part a (1 point)

Describe three different ways to incorporate conservatism into Incurred But Not Reported (IBNR) estimates.

### Explanation

- Implicit Conservatism
  - Apply actuarial judgement within the IBNR calculation to reflect higher than normal claim costs in the most recent months due to the lice outbreak.
- Explicit Conservatism
  - Apply an additional percentage load to the IBNR to account for the additional uncertainty due the lice outbreak. This would be above any normal explicit conservatism that is applied each period.
- Case Reserve
  - Establish a fixed dollar amount reserve outside the normal IBNR which is calculated by taking the number of expected incurred lice claims times the average amount paid minus the claims paid to date.

### Examiner Report

Many candidates did quite well in identifying ways to incorporate conservatism into IBNR reserves but needed to better apply knowledge correctly to the scenario provided.

Candidates generally did well on this part of the question. Additional credit may be earned for relevant descriptions not identified in the list below.

## Part c (1 point)

Your team has compiled the following information about the ACA business.

| | Year 1 | Year 2 | Year 3 |
|---|---|---|---|
| Premium PMPM | \$598 | \$600 | \$626 |
| Claims PMPM | \$481 | \$540 | \$513 |
| Marketing Expense PMPM | \$55 | \$50 | \$52 |
| Claims Department Expense PMPM | \$15 | \$25 | \$26 |
| FIC's Salaries | \$47,640,000 | \$60,150,000 | \$67,080,000 |
| Discount Rate | 0% | 0% | 0% |
| Number of Members | 198,500 | 200,500 | 215,000 |

Calculate the Premium Deficiency Reserve (PDR) that should be recorded at 12/31/Year 2. Show your work.

### Explanation

PDR for 12/31/2021 is based on the 2022 forecast

PDR = Claims + Expenses – Premium

PDR = [Claims PMPM] \* Members\*12 +[Marketing Expense PMPM] \* Members\*12+ [Claims Department PMPM] \* Members \*12 + Salaries – [Premium PMPM] \* Members \*12

PDR = \$513\*215,000\*12 + \$52\* 215,000\*12 + \$26\* 215,000\*12 + \$67,080,000 -\$626\* 215,000\*12

= (\$23,220,000)

A PDR less than 0 means no PDR is needed.

Recorded PDR at 12/31/2021 = \$0

### Examiner Report

Many candidates failed to annualize numbers or incorporate salaries into the calculation.
