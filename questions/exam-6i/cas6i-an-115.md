---
id: "cas6i-an-115"
exam: "Exam 6I"
topic: "10-10 Rule"
learning_objective: "International Reinsurance"
difficulty: medium
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/10-10+Rule
  - Concepts/Expected+Reinsurer+Deficit
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:071e81d2a581ecb997ce6cc218b45929b5e489a863583bc9ee97b9d4957db8cd
  sources:
    - "Ruhm & Brehm, Risk Transfer Testing of Reinsurance Contracts (Variance 1:1, 2007), pp.11-14, sha256:22459e1588799a2ac9dd8ad1a9ef36b33e54453a97b83f7040b60916c7436da7 — https://www.casact.org/sites/default/files/2021-07/Risk-Transfer-Ruhm-Brehm.pdf"
    - "CAS Research Working Party on Risk Transfer Testing (CAS Forum, Winter 2006), pp.290, 306-307, sha256:4498cd5a1d569c2053bbd9a37154049b31b9770dfb58274f827b9e48ad89a41e — https://www.casact.org/sites/default/files/database/forum_06wforum_06w281.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-an-115.md
---

The premium on each contract below is paid at inception, and all net losses are present values. Determine which of the following statements are true.

- I. A contract with a 30% chance of a net loss of 4% of premium, and no larger loss, fails the 10-10 rule and passes an expected reinsurer deficit (ERD) test with a 1% threshold.
- II. Two contracts have the same distribution of losses up to the 95th percentile. If the 90th percentile is a net loss of 15% of premium, both contracts pass the 10-10 rule, even if one has a much larger maximum loss.
- III. Using a discount rate above the risk-free rate makes a contract look as if it transfers more risk.

- A) I only
- B) I and II only
- C) I and III only
- D) II and III only
- E) The answer is not given by (A), (B), (C), or (D)

## Explanation

- **I is true.** No loss reaches 10% of premium, so the contract fails the 10-10 rule. Its ERD is ${30}\% \times 4\% = 1.2\%$, which is above 1%.
- **II is true.** The rule checks the loss at the 90th percentile and ignores everything beyond it. The ERD would be higher for the contract with the larger maximum loss.
- **III is false.** Losses are paid after the premium. A higher rate lowers their present value, which makes net losses smaller and less likely. The contract looks as if it transfers less risk.

The answer is **B**.
