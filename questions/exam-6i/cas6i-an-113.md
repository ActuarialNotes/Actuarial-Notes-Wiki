---
id: "cas6i-an-113"
exam: "Exam 6I"
topic: "Expected Reinsurer Deficit"
learning_objective: "International Reinsurance"
difficulty: hard
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/Expected+Reinsurer+Deficit
  - Concepts/Insurance+Premium
answer: "A"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:8c548162a60a8e328374d6c58e744e8918d0115a2c4f138e96babfcc01a402ac
  sources:
    - "Ruhm & Brehm, Risk Transfer Testing of Reinsurance Contracts (Variance 1:1, 2007), p.11, sha256:22459e1588799a2ac9dd8ad1a9ef36b33e54453a97b83f7040b60916c7436da7 — https://www.casact.org/sites/default/files/2021-07/Risk-Transfer-Ruhm-Brehm.pdf"
    - "CAS Research Working Party on Risk Transfer Testing (CAS Forum, Winter 2006), pp.306-307, sha256:4498cd5a1d569c2053bbd9a37154049b31b9770dfb58274f827b9e48ad89a41e — https://www.casact.org/sites/default/files/database/forum_06wforum_06w281.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-an-113.md
---

A catastrophe cover pays \$50 million with probability 2.5% and nothing otherwise. The loss would be paid one year after inception, the premium is paid at inception, and there is no commission. The risk-free rate is 4%.

Calculate the highest premium at which the contract's expected reinsurer deficit is at least 1%, in \$ millions.

- A) 34.3
- B) 35.7
- C) 43.7
- D) 48.1
- E) 120.2

## Explanation

The present value of the loss is ${50}/1.04 = 48.08$. With premium $P$, the reinsurer's net loss in the one losing scenario is ${48.08} - P$, so

$$
\text{ERD} = \frac{0.025\,(48.08 - P)}{P} \geq 0.01
$$

Solving for the premium:

$$
\begin{align*}
0.025 \times 48.08 &\geq 0.035\,P \\
P &\leq \frac{1.2019}{0.035} = 34.3
\end{align*}
$$

The answer is **A**. The expected loss is about \$1.2 million, so any ordinary premium for this cover is far below the limit. The contract fails the 10-10 rule at every premium, because the chance of any loss is only 2.5%.

**Why not the others**

- **B** doesn't discount the loss.
- **C** is the premium at which the reinsurer's loss is 10% of premium, ${48.08}/1.10$. That is half of the 10-10 rule and doesn't involve the ERD.
- **D** is the breakeven premium, where the deficit is zero.
- **E** uses the full loss as the deficit and doesn't deduct the premium, ${1.2019}/0.01$.
