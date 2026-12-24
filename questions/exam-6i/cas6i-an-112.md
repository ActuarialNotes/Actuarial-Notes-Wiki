---
id: "cas6i-an-112"
exam: "Exam 6I"
topic: "10-10 Rule"
learning_objective: "International Reinsurance"
difficulty: medium
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/10-10+Rule
  - Concepts/Insurance+Premium
  - Concepts/Risk+Transfer+Testing
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:fe432867a1e63cf4add20d067a1ccf2068cc8ec6290a8d1874eebc73215be78f
  sources:
    - "CAS Research Working Party on Risk Transfer Testing (CAS Forum, Winter 2006), p.290, sha256:4498cd5a1d569c2053bbd9a37154049b31b9770dfb58274f827b9e48ad89a41e — https://www.casact.org/sites/default/files/database/forum_06wforum_06w281.pdf"
    - "Ruhm & Brehm, Risk Transfer Testing of Reinsurance Contracts (Variance 1:1, 2007), pp.11-14, sha256:22459e1588799a2ac9dd8ad1a9ef36b33e54453a97b83f7040b60916c7436da7 — https://www.casact.org/sites/default/files/2021-07/Risk-Transfer-Ruhm-Brehm.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-an-112.md
---

A reinsurer is pricing an excess of loss contract. The premium is paid at inception, there is no ceding commission, and losses are paid two years after inception. The risk-free rate is 3%. The ceded loss has this distribution:

| Ceded loss (\$ millions) | 0 | 6 | 14 | 40 |
| :--- | ---: | ---: | ---: | ---: |
| Probability | 80% | 8% | 9% | 3% |

Calculate the highest premium at which the contract passes the 10-10 rule, in \$ millions.

- A) 5.1
- B) 12.0
- C) 12.7
- D) 13.2
- E) 34.3

## Explanation

The contract needs at least a 10% chance of a loss of 10% of premium. The \$40 million loss alone has a probability of 3%. Adding the \$14 million loss gives 12%, so the \$14 million loss must be a net loss of at least 10% of the premium $P$.

$$
\frac{14}{1.03^2} - P \geq 0.10P
$$

The present value of the loss is 13.196, so

$$
P \leq \frac{13.196}{1.10} = 12.0
$$

The answer is **B**. A reinsurer that charges more than this has a contract that fails the rule, although the risk it has taken on is the same.

**Why not the others**

- **A** requires the \$6 million loss to qualify too. The 20% probability that gives is more than the rule needs.
- **C** doesn't discount the loss, ${14}/1.10$.
- **D** is the premium at which the \$14 million loss breaks even. The rule needs a loss of 10% of premium.
- **E** uses the \$40 million loss, which has only a 3% probability.
