---
id: "cas6i-an-106"
exam: "Exam 6I"
topic: "Capital Measures"
learning_objective: "Solvency"
difficulty: medium
type: multiple-choice
bloom: apply
wiki_link:
  - Concepts/Capital+Measures
answer: "B"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:d7877f80fab97e6955dab2021fd4f81726e84be4f644cc63b03d588bbbb8473d
  sources:
    - "Geneva Association, Modernising Insurance Solvency Regimes: Key Features of Selected Markets (2016), p.21 (PDF 27), sha256:c51dcf571b8c608a6cbf08f8c04e188192f3bfd59d88a83c2caa0a1d32ad3e51 — https://www.casact.org/sites/default/files/2021-05/6I_Geneva.pdf"
    - "Reserve Bank of New Zealand, Review of Insurance Solvency Standards: Structure and IFRS 17 (Nov 2020), p.54, sha256:94acf3ee44c616100050740303237d1500528053a99729ca93ae16e8a10145c2 — https://www.casact.org/sites/default/files/2021-05/6I_New_Zealand.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-an-106.md
---

An insurer reports the following, in \$ millions:

| Item | Amount |
| :--- | ---: |
| Equity | 520 |
| Goodwill, included in equity | 60 |
| Deferred tax assets that can't be realised, included in equity | 20 |
| Subordinated debt issued | 260 |
| Required capital | 400 |

Its solvency regime deducts goodwill and unrealisable deferred tax assets from Tier 1 capital. Subordinated debt is Tier 2 capital, which counts up to 40% of required capital.

Calculate the ratio of available capital to required capital.

- A) 110%
- B) 150%
- C) 170%
- D) 175%
- E) 195%

## Explanation

Tier 1 capital is equity after the deductions:

$$
520 - 60 - 20 = 440
$$

Tier 2 capital is limited to ${0.40} \times 400 = 160$, so \$100 million of the debt doesn't count. The ratio is

$$
\frac{440 + 160}{400} = 150\%
$$

The answer is **B**.

**Why not the others**

- **A** leaves out Tier 2 capital altogether, ${440}/400$.
- **C** doesn't take out goodwill and the deferred tax assets, $(520 + 160)/400$.
- **D** counts all of the subordinated debt, $(440 + 260)/400$.
- **E** makes neither the deductions nor the Tier 2 adjustment, $(520 + 260)/400$.
