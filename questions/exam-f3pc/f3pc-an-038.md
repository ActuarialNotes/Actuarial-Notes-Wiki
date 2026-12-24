---
id: "f3pc-an-038"
exam: "Exam F3PC"
topic: "Probability of Ruin"
learning_objective: "Risk measurement and assessment"
difficulty: medium
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/Probability+of+Ruin
  - Concepts/Risk+Measure
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-new3
  content_hash: sha256:db589c7557bfaf7d75a3669562ef3346afe1516886fe15ba5b95523518d29f6b
  sources:
    - "CAS, Overview of Enterprise Risk Management (2003), p. 19, sha256:f433c8300785640b2f4fd168d3b38878d1bfbc9b9f8f74c08e43de8e98982efd — https://www.casact.org/pubs/forum/03sforum/03sf099.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3pc/f3pc-an-038.md
---

Two insurers each have a one-year probability of ruin of 0.5%. If ruined, Insurer P would be short by $\$3$ million on average, and Insurer Q by $\$90$ million. Which conclusion is correct?

- A) The two are equally safe for policyholders, because their probabilities of ruin are equal.
- B) Insurer Q must hold more capital than Insurer P at a 0.5% probability of ruin.
- C) The average shortfalls show that Insurer Q's true probability of ruin is above 0.5%.
- D) A measure that includes the size of the shortfall would rank Insurer Q as the riskier.

## Explanation

The probability of ruin counts how often capital runs out and ignores by how much. A measure of severity, such as Tail Value at Risk or the expected policyholder deficit, separates the two. The answer is **D**.

Source: Casualty Actuarial Society, *Overview of Enterprise Risk Management* (2003), on solvency-related measures.

**Why not the others**

- **A** — The chances are equal, but Insurer Q's policyholders would lose thirty times as much when ruin happens.
- **B** — The facts do not give the insurers' premiums or losses. Each already holds the capital that gives 0.5%.
- **C** — The size of a shortfall has no bearing on how often one occurs.
