---
id: "f2fie-an-254"
exam: "Exam F2FIE"
topic: "Reinforcement Learning"
learning_objective: "Machine learning, neural networks, application of blockchain on insurance"
difficulty: medium
type: multi-part
bloom: apply
wiki_link:
  - Concepts/Reinforcement+Learning
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f2fie-b
  content_hash: sha256:8bfdfc9b7e18f69dd4166b237b284e46f9f834f37de7e432f1765be252373380
  sources:
    - "Sutton and Barto, Reinforcement Learning: An Introduction, second edition, section 3.3, sha256:2dd0d71d9ee883fbeb99f9b888c65ac3255fae2512203d11b18e838befffe9a6 — http://incompleteideas.net/book/RLbook2020.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2fie/f2fie-an-254.md
---

An insurer trains an agent to decide what to do with suspicious claims. It has two policies to compare. The rewards, in thousands of dollars, are:

| Policy | Now | Next step | Step after |
| :--- | ---: | ---: | ---: |
| Settle quickly | 6 | 3 | 0 |
| Investigate first | -2 | 9 | 8 |

## Part a (2 points)

Calculate the discounted return of each policy with a discount rate $\gamma$ of 0.9.

### Answer

Settle 8.7, investigate 12.58

### Explanation

- Settle: ${}6 + 0.9(3) = 8.7$
- Investigate: $-2 + 0.9(9) + 0.81(8) = 12.58$

## Part b (2 points)

Repeat with $\gamma = 0.5$, and explain what $\gamma$ says about the agent.

### Answer

Settle 7.5, investigate 4.5

### Explanation

- Settle: ${}6 + 0.5(3) = 7.5$
- Investigate: $-2 + 0.5(9) + 0.25(8) = 4.5$

A low $\gamma$ gives little weight to later rewards, so the agent avoids a cost now even if it pays well later. The setting is a choice made by the designers and changes what the agent learns to do.

## Part c (2 points)

Explain why this is a reinforcement learning problem, and how a supervised model would treat the same claims.

### Explanation

**Sample answer**

The agent chooses an action, its choice affects what happens next, and the reward for it comes later. Nobody tells it which action was right.

A supervised model would learn from past claims that are labelled as fraud or not, and would predict a label for a new claim. It wouldn't decide what to do, and its prediction wouldn't change the claim.

**What earns credit:** actions with later rewards, against prediction from labelled examples.

Source: Sutton and Barto, [*Reinforcement Learning: An Introduction*](http://incompleteideas.net/book/RLbook2020.pdf), second edition, on returns and discounting. The figures are the solution's own.
