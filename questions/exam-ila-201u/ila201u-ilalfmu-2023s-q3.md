---
id: "ila201u-ilalfmu-2023s-q3"
exam: "Exam ILA-201U"
originally_exam: "Exam ILALFMU"
topic: "Deferred Acquisition Cost"
learning_objective: "U.S. Financial Reporting Requirements"
difficulty: hard
type: multi-part
year: 2023
session: Spring
wiki_link:
  - Concepts/Deferred+Acquisition+Cost
  - Concepts/GAAP
points: 10
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:e35cca0d8ef82ab1fc4437449ec82b115a97004b7df61167ce5ccf30c39a3243
  sources:
    - "SOA ILA 201U Curated Past Exam Questions, pp. 60-62, sha256:165de131024afcc426e38b4bb02ff3648f6fd1f34c48efd40dc627ffc35f4657 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ila-201u-questions.pdf"
    - "SOA ILA 201U Curated Past Exam Solutions, pp. 94-96, sha256:3f746970ef53565202457b9014c5f0866b92cc02da78922bafecc29f107de27c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201u-solutions.pdf"
    - "SOA ILA 201U Syllabus, 2026-2027, learning objectives, sha256:daa04ce74955f3f9410aa18ae501d020420272b16de1fe550a788bf89c1d4e87 — https://www.soa.org/globalassets/assets/files/edu/2026/ila-201u/2026-2027-ila-201u-syllabus.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-ila-201u/ila201u-ilalfmu-2023s-q3.md
---

You have been asked to develop a DAC asset schedule for a new level-premium 5-year renewable term product to be issued on January 1, 2024.

You are given the following:

| Number of policies issued on January 1, 2024 | 10,000 |
|---|---|
| Average premium per thousand of insurance issued | 1.75 |
| Average policy size | 250,000 |
| Commissionable policy fee | 50 |
| Inflation per year | 2.25% |
| Percentage of successful sales | 40% |

For simplicity assume no mortality.

| Duration | Termination Rate | Commission as % of Premium | Commission Override as % of Commission | Premium Tax |
|---|---|---|---|---|
| 1 | 20% | 90% | 100% | 2% |
| 2 | 10% | 20% | 25% | 2% |
| 3 | 5% | 10% | 10% | 2% |
| 4 | 5% | 10% | 10% | 2% |
| 5 | 100% | 5% | 10% | 2% |

| Duration | Marketing and Advertising Expenses Per Policy | Issue Expense Per Policy | Underwriting Expense per 1000 of Insurance | Maintenance Expenses Per Policy | Overhead Expense Per Policy |
|---|---|---|---|---|---|
| 1 | 45 | 50 | 15 | 50 | 75 |
| 2 | 0 | 0 | 0 | 50 | 75 |
| 3 | 0 | 0 | 0 | 50 | 75 |
| 4 | 0 | 0 | 0 | 50 | 75 |
| 5 | 0 | 0 | 0 | 50 | 75 |

## Part a (2 points)

Calculate the deferrable acquisition expenses per individual policy.

### Explanation

Premium per policy = premium per 1000 x average size / 1000 + policy fee

Deferrable Commission = (annual rate – ultimate rate) x (1+override) x premium

Underwriting expense is incurred per applications, but only 40% are issued. This is a per 1000 expense so it has to be multiplied by the average size in thousands.

Maintenance and marketing are not deferrable.

| Duration | Premium | Deferrable Commission | Issue Expense Per Policy | Underwriting Expense | Total Deferrable Expense |
|---|---|---|---|---|---|
| 1 | \$487.50 | \$828.75 | \$50.00 | \$1,500 | \$2,378.75 |
| 2 | \$487.50 | \$91.41 | \$0.00 | \$0 | \$91.41 |
| 3 | \$487.50 | \$26.81 | \$0.00 | \$0 | \$26.81 |
| 4 | \$487.50 | \$26.81 | \$0.00 | \$0 | \$26.81 |
| 5 | \$487.50 | \$0.00 | \$0.00 | \$0 | \$0.00 |

### Examiner Report

This question tested the candidates' knowledge of US GAAP DAC principles.

This part of the question tested the candidates' understanding of expenses, the different drivers (premium, policy size, policy count) and which expenses are deferrable. Many candidates struggled with the policy fee, which are part of the premium, not an expense for the insurer. Many candidates did not know how to use the override. Some candidates calculated the total expenses for the block instead of the deferred acquisition expenses per individual policy. Some candidates did not include the overrides. Many candidates included marketing expenses in deferrable acquisition costs. Many candidates calculated underwriting expense incorrectly.

## Part b (6 points)

Determine the DAC asset to be reported for this block of business at the end of each of the next five years, under the following:

(i) Individual Contract Approach

(ii) Grouped Contract Approach

### Explanation

Individual approach:

| Duration | Persistency | Total Deferrable Expense | DAC Amortization | End-of-Year DAC Asset | End-of-Year Number of Policies Inforce | Total End-of-Year DAC Asset |
|---|---|---|---|---|---|---|
| 0 | 1 | | | \$2,379 | 10,000 | \$23,787,500 |
| 1 | 0.8 | \$2,378.8 | \$617.2 | \$1,762 | 8,000 | \$14,092,017 |
| 2 | 0.72 | \$91.4 | \$519.4 | \$1,333 | 7,200 | \$9,601,101 |
| 3 | 0.684 | \$26.8 | \$476.9 | \$883 | 6,840 | \$6,042,588 |
| 4 | 0.6498 | \$26.8 | \$466.8 | \$443 | 6,498 | \$2,881,514 |
| 5 | 0 | \$0.0 | \$443.4 | \$0 | 0 | \$0.00 |

DAC Amortization = (Prior year DAC + Current Year Deferrable expense) x current survivorship factor / (sum of current and future survivorship factors)

DAC Asset at EoY = Prior year DAC Asset – Amortization + Current Year Deferrable Expense

Total DAC Asset = End of year number of policies x DAC Asset per policy

Grouped approach:

| Duration | Number of Policies Inforce | Sum of Current and Future Inforce | Total Deferrable Expense Incurred | DAC Amortization | End-of-Year DAC Asset |
|---|---|---|---|---|---|
| 0 | 10,000 | 38,538 | | | \$23,787,500 |
| 1 | 8,000 | 28,538 | \$23,787,500 | \$6,172,479 | \$17,615,021 |
| 2 | 7,200 | 20,538 | \$731,250 | \$5,142,973 | \$13,203,298 |
| 3 | 6,840 | 13,338 | \$193,050 | \$4,696,353 | \$8,699,994 |
| 4 | 6,498 | 6,498 | \$183,398 | \$4,555,586 | \$4,327,806 |
| 5 | 0 | 0 | \$0 | \$4,327,806 | \$0 |

Take per policy deferrable expense and multiply by the number of policies inforce to get the aggregate deferrable expense.

### Examiner Report

This part of the question tested the candidates' understanding of the two DAC approaches and the differences between them. The first method requires calculation of the DAC per policy, then aggregating that by multiplying with the expected policies in force. It requires an understanding of capitalization and amortization (the latter updated under US GAAP LDTI). The second method requires aggregating the deferrable expenses before applying the amortization.

Many candidates knew to add current year capitalized expenses to the prior year DAC balance before applying the amortization percentage.

## Part c (2 points)

Recommend an approach for calculating the DAC asset. Justify your answer

### Explanation

I recommend the group approach.

Under the individual contract approach, the entire DAC asset is written off, which results in faster amortization. This is not true under the grouped contract approach where terminations are built into the amortization schedule and no additional write-off happens because DAC is not explicitly allocated to the individual contract. The grouped approach amortizes DAC more slowly than the individual approach, which results in more GAAP income being reported sooner.

### Examiner Report

This part of the question tested the candidates' understanding of DAC and its relevance to insurers. DAC is used to defer expenses, which allows an insurer to recognize earnings even in the early years of a policy. While ease of use is one criterion for choosing a method, the impact on earnings is the key to this question, which many candidates struggled to recognize.
