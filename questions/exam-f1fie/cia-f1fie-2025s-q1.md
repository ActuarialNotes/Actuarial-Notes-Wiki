---
id: "cia-f1fie-2025s-q1"
exam: "Exam F1FIE"
topic: "Merton Model"
learning_objective: "Introduction to credit and liquidity risk"
difficulty: hard
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Merton+Model
  - Concepts/Credit+Risk+Modeling
  - Concepts/Probability+of+Default
  - Concepts/Loss+Given+Default
  - Concepts/Expected+Credit+Loss
points: 5
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:299da05df701f1fc0fe98bd49cf45c34f43023dee0979ad79d276e71ebf6750f
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1fie/cia-f1fie-2025s-q1.md
---

FIE Life is a Canadian life insurance company that provides a variety of life insurance and annuity products. FIE Life holds 81 bonds within its \$34 billion asset portfolio, which supports its insurance offerings. Your team is working with FIE Life to develop a credit risk model to assess the expected loss from credit risk in its asset portfolio and determine the capital requirement for credit risk.

Within the asset portfolio, your manager has identified five issuers whose bonds are rated CCC. Your manager expects that these issuers represent a significant portion of the capital requirement for credit risk.

| | Issuer A | Issuer B | Issuer C | Issuer D | Issuer E |
|---|---|---|---|---|---|
| The asset value of the issuer (in CAD millions) | 82 | 171 | 128 | 91 | 103 |
| Volatility | 23% | 19% | 26% | 22% | 24% |

Suppose each issuer has only one debt security – a one-year bond. The bonds have the following face values:

| | Issuer A | Issuer B | Issuer C | Issuer D | Issuer E |
|---|---|---|---|---|---|
| The face value of the bond (in CAD millions) | 66 | 152 | 104 | 75 | 84 |

Assumptions

- The debt security is the only debt in the firm, and the only other source of financing is equity.
- The current risk-free rate is 5%.

Your associate comments: "In the Merton asset value model, bondholders have a put option on the issuer's assets, meaning they are concerned about the issuer making high-risk investments that could reduce the value of the put option. Conversely, equity holders are in the opposite position."

## Part a (1 point)

Evaluate your associate's comments. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

Bondholders actually hold a short position of the put. Therefore, they would prefer that the volatility is low since their "profit" is limited to the price of the put. Too much volatility might cause them to lose more money.

It is the opposite for equity holders since they are long call, which will gain more money when volatility is higher.

## Part b (2 points)

You are given this table:

| Issuer A | Issuer B | Issuer C | Issuer D | Issuer E |
|---|---|---|---|---|
| Exposure at default (EAD) | | | | |
| Probability of default (PD) | | | | |
| Loss given default (LGD) | | | | |
| Expected loss (EL) | | | | |

Use the Merton asset value model to complete this table. Please use the "F1FIE Q1b" tab in the Excel sheet to provide your answer.

### Explanation

No solutions deemed sufficient were available.

## Part c (2 points)

Your team is calculating the capital requirement for credit risk. FIE Life aims to quantify tail risk and determine the appropriate capital requirement for credit risk. Specifically, FIE Life needs your team to calculate the capital requirement at various levels, including value at risk and conditional tail expectation at the 90%, 95%, 99% and 99.9% levels.

Your manager recommends using the copula approach to aggregate the credit risk of each bond, while your associate proposes using the correlation approach instead.

Determine which approach should be used to calculate the capital requirement of credit risk in this case. Justify your answer. Please use the textbox in Brightspace to provide your answer.

### Explanation

No solutions deemed sufficient were available.
