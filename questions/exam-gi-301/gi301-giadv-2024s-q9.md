---
id: "gi301-giadv-2024s-q9"
exam: "Exam GI-301"
originally_exam: "Exam GIADV"
topic: "Risk Transfer Testing"
learning_objective: "Reinsurance"
difficulty: medium
type: multi-part
year: 2024
session: Spring
wiki_link:
  - Concepts/Risk+Transfer+Testing
  - Concepts/Reinsurance
points: 4
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:5d7ae31e1a2dcab72d170ef8cc8abc52b7e477a05e1ae6699d99f8e9ade95055
  sources:
    - "SOA Exam GI 301 curated past questions, GIADV, Spring 2024, Q9, p. 153, sha256:7521c2de8acd53b0c7ef3ef96ac84cccd96f31346cb4cd7cde1cda5d3879bb92 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-301-questions.pdf"
    - "SOA Exam GI 301 curated past solutions, GIADV, Spring 2024, Q9, pp. 199-200, sha256:c3a06025a5ee806bf771799880a7439b32ef843931e745f01f641f58bb6eb09e — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-solutions.pdf"
    - "SOA Exam GI 301 curated Excel questions, tab S24ADVQ09, sha256:61d0ea12f82b37b6abb1d8138cc5abf8f8a80e2bffe526e58b1451fd4df7d1f6 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-questions.xlsx"
    - "SOA Exam GI 301 curated Excel solutions, tab S24ADVQ09, sha256:a754ad8c7f753a1c10c842b0d6c25ac666856cd8111b19ebbf4949e085ea3106 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-301/gi301-giadv-2024s-q9.md
---

## Part a (0.5 points)

Describe two examples of contracts where the risk transfer is "reasonably self-evident."

### Explanation

- Straight quota share with fixed terms
- Fixed premium per-risk excess of loss

### Examiner Report

This question tested a candidate's understanding of methods to measure the existence of risk transfer. This question required the candidate to respond in Excel. An example of a full credit solution is in the Excel solutions spreadsheet. The solution in this file is for explanatory purposes only.

The SOA's model solution is in [its workbook](https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-301-excel-solutions.xlsx), tab *S24ADVQ09*.

The model solution is an example of a full credit solution.

## Part b (1 point)

The metrics expected reinsurer deficit (ERD) and risk coverage ratio (RCR) have been presented as being superior to other metrics such as value-at-risk (VaR) or tail value-at-risk (TVaR) for gauging risk transfer.

Describe two advantages of using ERD and RCR versus using VaR and TVaR.

### Explanation

- ERD and RCR do not rely on a fixed (arbitrary) selection of a percentile. TVaR and VaR rely on a selection of a percentile.
- ERD and RCR capture all capital-destroying loss events, while TVaR and VaR generally do not.

### Examiner Report

The model solution is an example of a full credit solution.

## Part c (2.5 points)

Another metric used in the testing of risk transfer is right-tailed deviation (RTD). A risk transfer test called maximum qualified premium (Max QP) has been proposed in which the test uses a multiple, α, of RTD.

You are to use the Max QP test to determine whether risk transfer exists in a reinsurance contract given the following information:

- A catastrophe excess of loss reinsurance contract for the layer 300 million excess of 400 million.
- The reinsurance premium is a fixed amount of 48 million payable to the reinsurer at inception of the contract.

| Reinsured losses (millions) | Probability |
|---|---|
| 0 | 94.0% |
| 50 | 3.3% |
| 100 | 1.6% |
| 200 | 0.8% |
| 300 | 0.3% |

Determine whether risk transfer exists in this contract using the Max QP test with α equal to 4.

### Explanation

Calculate F(x) as the cumulative probability at loss amount, x.

F\*(x) = 1 – [1 – F(x)]${}^{1/2}$

P\*(x) values are the incremental values of F\*(x)

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2024s-q9-1.png)

For this contract, 4 times the RTD of 30.7 is 122.7. This is greater than the premium of 48 so it passes the risk transfer test based on the Max QP test methodology.

### Examiner Report

P(x) is the probability of loss amount x.
