---
id: "gi301-giadv-2023f-q9"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Risk Transfer Testing"
learning_objective: "Reinsurance"
difficulty: medium
type: multi-part
year: 2023
session: Fall
wiki_link:
  - Concepts/Risk+Transfer+Testing
  - Concepts/Reinsurance
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:fd04f8db3784adece7d662573ef6456c5ffb423d1b2a2602d416fabbecc73c24
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Fall 2023, Q9, p. 149, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Fall 2023, Q9, pp. 192-193, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab F23ADVQ9, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab F23ADVQ9, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2023f-q9.md
---

The SOA's workbook for this question is [here](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx), tab *F23ADVQ9*.

## Part a (0.5 points)

Explain why the "10% - 10% rule" is often not considered appropriate for determining the existence of sufficient risk transfer in a reinsurance agreement.

### Explanation

It does not capture risk transfer in many valid types of reinsurance, such as those with a high loss amount offsetting a low probability of loss.

### Examiner Report

This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *F23ADVQ9*.

## Part b (1 point)

Define the expected reinsurer deficit (ERD) metric as used for determining the existence of sufficient risk transfer in a reinsurance agreement.

### Explanation

The ERD measure is derived from the probability distribution of net economic outcomes. ERD = pT/P where p = probability of net income loss, T = average severity of net economic loss when it occurs, and P = expected premium.

## Part c (1.5 points)

You are given the following information regarding an annual aggregate excess of loss reinsurance agreement for UVW Insurance by X-Re:

- The aggregate excess loss layer is 800 million excess of 200 million.
- The annual after-tax investment yield is 3.5%.
- The reinsurance with X-Re is for 85% of the aggregate loss layer (i.e., participation by UVW of 15% in the aggregate excess layer).
- Reinsured losses are assumed to be settled two years after expiration of the agreement.

| UVW Direct Losses (millions) | Probability |
|---|---|
| 100 | 91.35% |
| 225 | 1.85% |
| 275 | 1.60% |
| 350 | 1.35% |
| 450 | 1.25% |
| 550 | 0.70% |
| 650 | 0.55% |
| 750 | 0.40% |
| 850 | 0.35% |
| 950 | 0.60% |

The reinsurance premium paid by UVW to X-Re results in an ERD of 5%.

Determine the reinsurance premium. [Using Excel's Goal Seek function is an acceptable method for determining this amount.]

### Explanation

For each row in the table, we need to calculate the following:

- Layer Loss = Min[800 and Max[0 and (UVW Direct Loss minus 200)]]
- Reinsured Amount = Layer Loss times 0.85
- PV of RD = Max[0 and - (P - Reinsured Amount/(1.035^3))]
- Probability of RD = Probability if PV of RD > 0, else 0%

Set up cells with P, p, T, ERD and (ERD – 5%).

- P is the value that is changed by goal seek so that the target cell of (ERD – 5%) is equal to 0. Any reasonable starting value should work. The model solution used a starting value of 250.
- p is the sum of the column for Probability of RD.
- T is the sum of the product of PV of RD times Probability of RD divided by p.
- ERD is pT/P.
- The target cell is ERD – 5% with a goal of 0 by changing P.

### Examiner Report

The model solution was set up to be solved using Excel's Goal Seek function. However, it was also acceptable to solve this problem using trial and error by changing P such that it provides an ERD of 5%.

Amounts in millions.

Min = minimum of, Max = maximum of, RD = reinsurer deficit

## Part d (1 point)

Explain why UVW would likely not need to test for risk transfer with respect to this reinsurance agreement.

### Explanation

Testing for risk transfer is not required when risk transfer is self-evident. Risk transfer in most excess of loss reinsurance contracts is self-evident. This aggregate excess of loss reinsurance agreement is priced such that it is exposed to significant risk.
