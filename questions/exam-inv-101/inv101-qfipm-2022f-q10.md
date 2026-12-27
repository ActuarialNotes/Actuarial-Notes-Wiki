---
id: "inv101-qfipm-2022f-q10"
exam: "Exam INV-101"
originally_exam: "Exam QFIPM"
topic: "Credit Risk"
learning_objective: "Credit Risk Management"
difficulty: medium
type: multi-part
year: 2022
session: Fall
wiki_link:
  - Concepts/Credit+Risk
points: 0
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:a3def323704b4f976f1b905d8d9a8bfb5a41792d15a353c3f516dd8e122cd92a
  sources:
    - "SOA, INV 101 Curated Past Exam Questions, question 10, pp. 178-179, sha256:eef88e7e54c48f1479665e7659216541b24c91f0a4521e0ab738f312c7d61ea7 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-101-questions.pdf"
    - "SOA, INV 101 Curated Past Exam Solutions, question 10, pp. 313-315, sha256:6cee3f1c2bcd1ddd9d379a1ae28c7eba056f5db471b057e0003d6881aeaf5b53 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-inv-101-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-inv-101/inv101-qfipm-2022f-q10.md
---

You are an actuary working for ABC Life Insurance Company, which is domiciled in Country S. ABC currently holds US\$100M in assets backing its liabilities, and these assets solely consist of sovereign bonds issued by Country S.

ABC uses a simplified internal rating system where A\* includes all S&P ratings from A to AAA, similarly B\* and C\* includes all S&P ratings B to BBB, CC to CCC respectively. D means defaulted.

Country S sovereign bonds are currently rated BBB by S&P.

The one-year transition rates of the sovereign bonds are assumed to be the following:

| From/To | A\* | B\* | C\* | D |
|---|---|---|---|---|
| A\* | 97.0% | 2.5% | 0.5% | 0.0% |
| B\* | 4.0% | 93.0% | 2.5% | 0.5% |
| C\* | 0.0% | 33.0% | 50.0% | 17.0% |
| D | 0.0% | 0.0% | 0.0% | 100.0% |

You make the following simplified assumptions for the sovereign bonds:

At the end of each year,

- If the rating is upgraded to A\*, the bond price will increase by 10%.
- If the rating is downgraded to C\*, the bond price will decrease by 20%.
- If the rating is unchanged, the bond price will remain unchanged.
- The recovery rate in the event of default is 30%.

## Part a

Identify the credit risk exposures of ABC Life Insurance.

### Explanation

ABC Life is exposed to the credit risks of holding the sovereign bonds of Country S. ABC Life's portfolio will incur loss when Country S's credit rating is downgraded or defaults. The net exposure of the credit risk is \$100M.

### Examiner Report

This question tests the fundamentals of credit risk management. Overall, the candidates performed as expected on this question. Most candidates received at least partial marks.

The candidates performed below average on this section. Less than half of the candidates pointed out the net exposure is \$100M.

## Part b

Calculate the expected loss of ABC Life Insurance at the end of 1 year.

### Explanation

E[Loss | Default] = 0.5% \* 100M \* (1 – 30%) = 0.35M

E[Loss | Downgrade to C\*] = 2.5% \* 100M \* 20% = 0.5M

E[L] = E[L|D] + E[L|C\*] = 0.85M

### Examiner Report

The candidates performed below average on this section. Some candidates correctly calculated E[Loss | Default], but only a few candidates calculated the total expected loss correctly.

## Part c

Calculate the probability of bond defaulting at any point during the first 2 years.

### Explanation

In year 1:

Probability of A\* = 4%, Probability of B\* = 93%,

Probability of C\* = 2.5%, Probability of D\* = 0.5%

Cumulative, at end of the year 2:

Probability of D\* = 4% \* 0% + 93% \* 0.5% + 2.5% \* 17% + 0.5% \* 100% = 1.39%

### Examiner Report

The candidates performed above average on this section. Most candidates calculated the correct cumulative probability.
