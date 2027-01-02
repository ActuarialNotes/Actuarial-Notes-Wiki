---
id: "cas5-an-012"
exam: "Exam 5"
topic: "Loss Cost"
learning_objective: "Ratemaking"
difficulty: medium
type: fill-in
bloom: apply
wiki_link:
  - Concepts/Loss+Cost
  - Concepts/Complement+of+Credibility
  - Concepts/Credibility
answer: "355.20|258.00"
points: 1
verification:
  status: verified
  confidence: high
  last_checked: 2027-01-02
  last_checked_by: agent:validate-v1
  content_hash: sha256:5bb588dd1ad19dcda1242a1fc9055298a00e93fa1b6492974e5c997c12d260b1
  sources:
    - "Werner & Modlin, Basic Ratemaking (CAS, 5th ed. May 2016), Ch.12, complements from a larger related group and from its rate change, pp.226-227 (PDF pp.238-239); credibility-weighted estimate, p.223 (PDF p.235), sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/old/studynotes_werner_modlin_ratemaking.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-5/cas5-an-012.md
---

An actuary is setting the loss cost for a class whose own experience has a credibility of 40%. A larger related group of classes is available for the complement.

| | Subject class | Larger related group |
|---|---|---|
| Current loss cost | \$250 | \$400 |
| Indicated loss cost | \$240 | \$432 |

If the complement is the larger group's indicated loss cost, the credibility-weighted loss cost is \${{1}}. If the complement is instead the larger group's indicated rate change applied to the subject class's current loss cost, it is \${{2}}. Give both to two decimal places.

## Explanation

The subject class's indicated loss cost gets the credibility $Z = 0.40$ as its weight, and the complement gets the remaining 0.60.

With the larger group's loss cost as the complement:

$$
\begin{align*}
0.40 (240) + 0.60 (432) &= 96.00 + 259.20 \\
&= \mathbf{355.20}
\end{align*}
$$

With the larger group's rate change as the complement:

$$
\begin{align*}
C &= 250 \times \frac{432}{400} \\
&= 270.00 \\
0.40 (240) + 0.60 (270) &= 96.00 + 162.00 \\
&= \mathbf{258.00}
\end{align*}
$$

The larger group's loss costs are well above the subject class's, so its loss cost is a biased complement here. Applying its rate change to the subject class's own loss cost removes most of that bias.

**Common wrong entries**

- **316.80** in the first blank gives the 40% weight to the complement and 60% to the subject class.
- **246.00** in the second blank uses the subject class's current loss cost, 250, without the larger group's 8% change.
