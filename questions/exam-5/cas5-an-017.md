---
id: "cas5-an-017"
exam: "Exam 5"
topic: "Risk"
learning_objective: "Estimating Claim Liabilities (Reserving)"
difficulty: medium
type: multiple-choice
bloom: apply
wiki_link:
  - Concepts/Risk
  - Concepts/Self-Insured+Retention
  - Concepts/Expected+Loss+Method
answer: "D"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:e1dd91ab5eaf2ef5bfdcc734c091e99134e8537a6df25b2debe6fb2bec383dcb
  sources:
    - "Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS), Ch.8, expected claims for self-insurers, pp.132 and 134 (PDF pp.138, 140), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf"
    - "Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS), Ch.3, Table 1, p.35 (PDF p.41), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-5/cas5-an-017.md
---

A delivery company buys no automobile liability insurance. It retains the risk and pays every claim itself. An actuary estimates the company's unpaid claims for accident year 2025 with the expected claims method, using the number of vehicles as the exposure base:

| | Accident year 2025 |
|---|---|
| Vehicles | 1,200 |
| Selected pure premium per vehicle | \$850 |
| Paid claims to date | \$310,000 |
| Case outstanding | \$180,000 |

Calculate the company's total unpaid claims for accident year 2025, including IBNR.

- A) \$0
- B) \$180,000
- C) \$530,000
- D) \$710,000
- E) \$1,020,000

## Explanation

A company that retains its own risk owes the claims an insurer would have paid, so it needs an estimate of unpaid claims too. It collects no premium, so expected claims are the exposure times a pure premium:

$$
\begin{align*}
\text{Expected claims} &= 1{,}200 \times 850 \\
&= 1{,}020{,}000 \\
\text{Unpaid claims} &= 1{,}020{,}000 - 310{,}000 \\
&= \mathbf{710{,}000}
\end{align*}
$$

The answer is **D**.

**Why not the others**

- **A** assumes that a company with no insurance policies has no claim liabilities. It retained the risk, so it pays the claims.
- **B** is the case outstanding alone, and leaves out IBNR.
- **C** subtracts reported claims, \$490,000, instead of paid claims. The result is the IBNR, not the total unpaid claims.
- **E** is the expected ultimate claims, before subtracting what has been paid.
