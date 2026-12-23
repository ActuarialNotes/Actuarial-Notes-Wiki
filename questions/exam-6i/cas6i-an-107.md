---
id: "cas6i-an-107"
exam: "Exam 6I"
topic: "Solvency Standard"
learning_objective: "Solvency"
difficulty: medium
type: multiple-choice
bloom: analyze
wiki_link:
  - Concepts/Solvency+Standard
  - Concepts/Capital+Measures
answer: "E"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:ce0376e96ae3eddf8bbb620ca89ca640c7fa2bb4c6d5702922e2beeb88ed346f
  sources:
    - "Reserve Bank of New Zealand, Review of Insurance Solvency Standards: Structure and IFRS 17 (Nov 2020), p.35, ¶135-138, sha256:94acf3ee44c616100050740303237d1500528053a99729ca93ae16e8a10145c2 — https://www.casact.org/sites/default/files/2021-05/6I_New_Zealand.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-an-107.md
---

An insurer has net assets of \$420 million, including \$90 million of intangible assets. Under the current solvency standard, intangible assets are deducted in full from actual solvency capital, and minimum solvency capital is \$220 million.

The supervisor will change the standard. Intangible assets will no longer be deducted, and minimum solvency capital will instead include a charge of 100% of their value. Nothing else changes.

Determine the insurer's solvency margin and solvency ratio after the change.

- A) Margin of \$20 million and ratio of 106%
- B) Margin of \$20 million and ratio of 135%
- C) Margin of \$110 million and ratio of 150%
- D) Margin of \$200 million and ratio of 191%
- E) Margin of \$110 million and ratio of 135%

## Explanation

After the change, actual solvency capital is 420 and minimum solvency capital is ${220} + 90 = 310$:

$$
\begin{align*}
\text{Margin} &= 420 - 310 = 110 \\
\text{Ratio} &= \frac{420}{310} \\
&= 135\%
\end{align*}
$$

The answer is **E**. Before the change, the margin was ${330} - 220 = 110$ and the ratio was ${330}/220 = 150\%$. The margin stays the same, and the ratio falls because 90 is added to both the numerator and the denominator.

**Why not the others**

- **A** deducts the intangible assets and charges for them as well, ${330} - 310$ and ${330}/310$.
- **B** has the right ratio and takes the margin from the deducted figure.
- **C** is the position before the change. Only the margin carries over.
- **D** removes the deduction and leaves out the new charge, ${420} - 220$ and ${420}/220$.

Source: Reserve Bank of New Zealand, *Review of Insurance Solvency Standards: Structure and IFRS 17* (2020), paragraph 138.
