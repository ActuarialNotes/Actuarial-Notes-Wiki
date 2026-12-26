---
id: "cas6i-an-117"
exam: "Exam 6I"
topic: "Capital and Surplus"
learning_objective: "International Reinsurance"
difficulty: medium
type: multiple-choice
bloom: apply
wiki_link:
  - Concepts/Capital+and+Surplus
answer: "C"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:cef7ecb0d248dc6ce0cb324569651392ddd2de8221f054bbaed13d0edfe05270
  sources:
    - "Blanchard & Klann, Basic Reinsurance Accounting: Selected Topics (2012), Example 2 (PDF pp.6-7), sha256:bc9100944b2b3d88029260f049b846bb3d8c733385cfd85e085bf4ddac932474 — https://www.casact.org/sites/default/files/2021-05/6I_Blanchard_and_Klann.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-an-117.md
---

An insurer starts the year with surplus of \$500 million and has gross written premium of \$800 million. It buys a catastrophe treaty with these terms:

- The premium is 4% of gross written premium.
- The reinsurer pays the part of an event's losses above 10% of gross written premium, up to \$300 million.
- A reinstatement premium of 2% of gross written premium is due if the treaty is triggered.

One catastrophe costs the insurer \$330 million before reinsurance. Before the catastrophe and the treaty, the insurer's income for the year would have been \$40 million. There are no taxes, dividends or other changes in surplus.

Calculate surplus at the end of the year, in \$ millions.

- A) 210
- B) 372
- C) 412
- D) 428
- E) 492

## Explanation

The insurer keeps 10% of \$800 million, or \$80 million, and the reinsurer pays ${330} - 80 = 250$, which is below the limit of 300.

$$
\begin{align*}
\text{Treaty premium} &= 0.04 \times 800 \\
&= 32 \\
\text{Reinstatement premium} &= 0.02 \times 800 \\
&= 16 \\
\text{Income} &= 40 - 330 + 250 - 32 - 16 \\
&= -88 \\
\text{Surplus} &= 500 - 88 = 412
\end{align*}
$$

The answer is **C**.

**Why not the others**

- **A** is surplus without the treaty, ${500} + 40 - 330$.
- **B** leaves out the \$40 million of other income.
- **D** leaves out the reinstatement premium.
- **E** assumes that the reinsurer pays the whole \$330 million, with no retention.

Source: Blanchard and Klann, *Basic Reinsurance Accounting: Selected Topics* (2012), Example 2, for the effect of a catastrophe treaty on surplus.
