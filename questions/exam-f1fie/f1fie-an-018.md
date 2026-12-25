---
id: "f1fie-an-018"
exam: "Exam F1FIE"
topic: "Liability-Termination Provision"
learning_objective: "Introduction to credit and liquidity risk"
difficulty: medium
type: free-entry
bloom: apply
wiki_link:
  - Concepts/Liability-Termination+Provision
answer: "5.11"
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1fie-c
  content_hash: sha256:0d330eb416e3cc01f23ec0a9fa9491d8d17217031116510d396830cbb3abdc00
  sources:
    - "Surrender Charge | Investor.gov, definition, sha256:49392ccf30771e29d7e3bd023f667319726d1677f52a8129112bdbafd4ce2952 — https://www.investor.gov/introduction-investing/investing-basics/glossary/surrender-charge"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/f1fie-an-018.md
---

An annuity contract is credited 3.5% a year for the next 4 years. A client who leaves now receives the account value less a surrender charge of 6%. The charge will be zero in 4 years.

Calculate the lowest yearly rate that a competitor must pay for 4 years for the client to be no worse off by leaving now. Give the answer as a percentage, to 2 decimal places (for example, 1.23).

## Explanation

For each dollar of account value the client can stay and have ${}1.035^4$ in 4 years, or leave with 0.94 and earn $j$. The two are equal when

$$0.94(1+j)^4 = 1.035^4$$

$$j = \frac{1.035}{0.94^{1/4}} - 1 = \mathbf{5.11\%}$$

So a rise of about 1.6 points in market rates makes the charge too small to hold the client. As the charge falls and the term shortens, the rise needed changes, and it is zero once the charge has gone.

**Common wrong entries**

- **5.00** adds a quarter of the charge to the credited rate, which ignores compounding.
- **9.50** adds the whole charge to one year's rate.
- **10.11** spreads the charge over a single year.

Source: Investor.gov, *Surrender Charge* ([glossary](https://www.investor.gov/introduction-investing/investing-basics/glossary/surrender-charge)), for a charge that falls to zero. The rest is worked from the contract terms given. The figures are illustrative.
