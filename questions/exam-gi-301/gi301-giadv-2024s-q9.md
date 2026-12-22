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
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:850d37dc0e8ab8dae3e9cb4cf55071b2d5adeefab9461db5056a883e24ebebb9
  sources: []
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

Determine whether risk transfer exists in this contract using the Max QP test with αequal to 4.

### Explanation

Calculate F(x) as the cumulative probability at loss amount, x.

F\*(x) = 1 – [1 – F(x)]${}^{1/2}$

P\*(x) values are the incremental values of F\*(x)

![Equation, as the SOA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/gi301-giadv-2024s-q9-1.png)

For this contract, 4 times the RTD of 30.7 is 122.7. This is greater than the premium of 48 so it passes the risk transfer test based on the Max QP test methodology.

### Examiner Report

P(x) is the probability of loss amount x.
