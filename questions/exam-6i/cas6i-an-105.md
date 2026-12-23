---
id: "cas6i-an-105"
exam: "Exam 6I"
topic: "Risk-Based Capital"
learning_objective: "Solvency"
difficulty: medium
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Risk-Based+Capital
  - Concepts/Capital+Measures
  - Concepts/Economic+Capital
points: 2
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:382a0de6a80ef8efd9884ba342a7f43766f2af480251bbdc6dfc4bc048671dc9
  sources:
    - "IAA, A Global Framework for Insurer Solvency Assessment (2004), ¶3.4-3.6, 7.1-7.7 and PDF pp.46-48, sha256:8fa96eab138b3858cf7e9031e49478e241948df3ebc357e3a44bb4b449c83c3d — https://www.casact.org/sites/default/files/2021-05/6I_IAA_Solvency.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-6i/cas6i-an-105.md
---

Two insurers each write \$1,000 million of premium and each have \$300 million of available capital. The current rule requires capital of 18% of premium. The supervisor plans to replace it with a risk-based requirement that uses these factors:

| Line | Factor on premium | Factor on claim reserves |
| :--- | ---: | ---: |
| Property | 10% | 10% |
| Liability | 25% | 30% |

The charges for the two lines are combined with a correlation of 25%. The insurers' business, in \$ millions, is:

| Insurer | Property premium | Property reserves | Liability premium | Liability reserves |
| :--- | ---: | ---: | ---: | ---: |
| A | 900 | 600 | 100 | 100 |
| B | 200 | 100 | 800 | 900 |

## Part a (0.75 points)

Calculate Insurer B's risk-based capital requirement, in \$ millions to the nearest whole number.

### Answer

478

### Explanation

The charge for each line is the sum of its premium and reserve charges:

$$
\begin{align*}
C_{\text{property}} &= 0.10(200) + 0.10(100) \\
&= 30 \\
C_{\text{liability}} &= 0.25(800) + 0.30(900) \\
&= 470
\end{align*}
$$

The combined requirement is

$$
\sqrt{30^2 + 470^2 + 2(0.25)(30)(470)} = \sqrt{228{,}850} = 478.4
$$

The answer is **478**. Adding the charges gives 500, which assumes a correlation of 1. Leaving out the cross term gives 471, which assumes a correlation of 0.

## Part b (0.5 points)

Insurer A's risk-based requirement is \$172 million. Calculate the capital ratio of each insurer under the current rule and under the planned one.

### Explanation

The current rule requires ${0.18} \times 1{,}000 = 180$ of both insurers, and each has a ratio of ${300}/180 = 167\%$.

Under the planned rule:

- Insurer A has a ratio of ${300}/172 = 174\%$.
- Insurer B has a ratio of ${300}/478 = 63\%$.

## Part c (0.75 points)

Explain how the change brings the regulatory requirement closer to economic capital, and why the two amounts will still differ.

### Explanation

A full-credit answer makes these points:

1. The current rule gives both insurers the same requirement, although Insurer B's liability business and large reserves are much riskier. It gives no reason to weigh risk when choosing business.
2. The planned rule varies with line, reserves and diversification. A decision that adds risk, such as writing more liability business, now needs more regulatory capital, as it does in the insurer's own economic capital model.
3. The two amounts still differ. The regulatory factors are the same for every insurer and tend to be conservative. Economic capital uses the insurer's own data, confidence level and view of correlation, and may include risks the formula leaves out.

**Sample answer.** The current rule sees only premium, so it can't tell the two insurers apart. With the planned rule, Insurer B's requirement is almost three times Insurer A's, and each insurer's management will find that riskier business uses more capital under both the regulatory and the economic measure. The amounts won't be equal, because the formula applies industry factors and one correlation to every insurer, and an internal model reflects the insurer's own portfolio and risk appetite.
