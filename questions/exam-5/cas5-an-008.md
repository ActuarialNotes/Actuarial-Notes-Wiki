---
id: "cas5-an-008"
exam: "Exam 5"
topic: "Loss Trend"
learning_objective: "Ratemaking"
difficulty: medium
type: fill-in
bloom: apply
wiki_link:
  - Concepts/Loss+Trend
answer: "3.5|1.1471|2,294,200"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:0748de4afaba473175f7f868c6fe9e0a7a246bd5dca60b89684386d60ba58704
  sources:
    - "Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.6, Loss Trend Periods, Ex. 6.15, p.113 (PDF p.125), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-5/cas5-an-008.md
---
Rates will be in effect for annual policies written from January 1, 2026 to December 31, 2026. The experience period is Accident Year 2023, with reported losses developed to ultimate of \$2,000,000. The selected annual loss trend is 4%, and losses occur and policies are written uniformly.

The trend period is {{1}} years, to one decimal place. The trend factor is {{2}}, to four decimal places, and the trended ultimate losses, using that rounded factor, are \${{3}}.

## Explanation

The trend period runs from the average loss date of the experience period to the average loss date of the forecast period. Accident Year 2023's average loss date is July 1, 2023. The policies are written over 2026 and each covers a year, so the forecast period runs from January 1, 2026 to December 31, 2027, and its average loss date is January 1, 2027.

$$
\begin{align*}
\text{Trend period} &= \mathbf{3.5} \text{ years} \\
\text{Trend factor} &= 1.04^{3.5} = \mathbf{1.1471} \\
\text{Trended losses} &= 2{,}000{,}000 \times 1.1471 = \mathbf{2{,}294{,}200}
\end{align*}
$$

**Common wrong entries**

- **3.0** years measures to the average written date, July 1, 2026, instead of the average loss date. Its factor would be $(1.04)^{3} = 1.1249$.
- **4.0** years measures from the start of the accident year, January 1, 2023, instead of its average loss date, giving $(1.04)^{4} = 1.1699$.
