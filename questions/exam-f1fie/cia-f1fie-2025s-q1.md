---
id: "cia-f1fie-2025s-q1"
exam: "Exam F1FIE"
topic: "Credit Risk Modeling"
learning_objective: "Introduction to credit and liquidity risk"
difficulty: hard
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Credit+Risk+Modeling
  - Concepts/Expected+Credit+Loss
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-f1fie-c
  content_hash: sha256:1542ba7a08c22e3629d3160540ec97f9566dffd13cb30a2a70da71f3e26f6ddb
  sources:
    - "CIA, Exam F1FIE, Spring 2025: exam paper p.2-3; sample solutions p.5, sha256:dde2407670398a7e80efb8021b603402c811a95526756b8de17d89c1386d4c75 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=850021&fid=850022"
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

| | Issuer A | Issuer B | Issuer C | Issuer D | Issuer E |
|---|---|---|---|---|---|
| Exposure at default (EAD) | | | | | |
| Probability of default (PD) | | | | | |
| Loss given default (LGD) | | | | | |
| Expected loss (EL) | | | | | |

Use the Merton asset value model to complete this table. Please use the "F1FIE Q1b" tab in the Excel sheet to provide your answer.

### Explanation

No solutions deemed sufficient were available.

*Solution by Actuarial Notes (not yet checked by a person). The CIA published no answer to this part. Its figures are computed from the question's own data, not typed.*

In the Merton model the issuer defaults when its assets are worth less than the face value of the debt at maturity. With assets $V$, face value $F$, volatility $\sigma$, risk-free rate $r$ and $T = 1$:

$$d_1 = \frac{\ln(V/F) + r + \sigma^2/2}{\sigma}, \qquad d_2 = d_1 - \sigma$$

- **EAD** is the face value $F$, which is all owed at the end of the year.
- **PD** is $N(-d_2)$, the risk-neutral probability that $V$ ends below $F$.
- **LGD** is $1 - \dfrac{V e^{r} N(-d_1)}{F\,N(-d_2)}$, one minus the average share recovered when there is a default.
- **EL** is EAD × PD × LGD.

|  | Issuer A | Issuer B | Issuer C | Issuer D | Issuer E |
|---|---|---|---|---|---|
| $d_1$ | 1.2762 | 0.9781 | 1.1209 | 1.2162 | 1.1780 |
| $d_2$ | 1.0462 | 0.7881 | 0.8609 | 0.9962 | 0.9380 |
| EAD (CAD millions) | 66 | 152 | 104 | 75 | 84 |
| PD | 14.77% | 21.53% | 19.46% | 15.96% | 17.41% |
| LGD | 10.76% | 9.91% | 12.81% | 10.51% | 11.61% |
| EL (CAD millions) | 1.049 | 3.244 | 2.593 | 1.258 | 1.698 |

For Issuer A, $d_1 = 1.2762$ and $d_2 = 1.0462$, so PD is $N(-1.0462) = 0.1477$. In default the bondholders recover 58.90 of the 66 owed on average, so LGD is 0.1076 and EL is 66 × 0.1477 × 0.1076 = 1.049 million.

The expected losses add up to 9.84 million. They are losses at the end of the year. Discounting one for a year gives today's value of the put option on the issuer's assets, which is 0.998 million for Issuer A. The PDs are risk-neutral because the assets grow at the risk-free rate. A real-world PD would use the assets' expected return instead.

## Part c (2 points)

Your team is calculating the capital requirement for credit risk. FIE Life aims to quantify tail risk and determine the appropriate capital requirement for credit risk. Specifically, FIE Life needs your team to calculate the capital requirement at various levels, including value at risk and conditional tail expectation at the 90%, 95%, 99% and 99.9% levels.

Your manager recommends using the copula approach to aggregate the credit risk of each bond, while your associate proposes using the correlation approach instead.

Determine which approach should be used to calculate the capital requirement of credit risk in this case. Justify your answer. Please use the textbox in Brightspace to provide your answer.

### Explanation

No solutions deemed sufficient were available.

*Solution by Actuarial Notes (not yet checked by a person). The CIA published no answer to this part.*

**Use the copula approach.** The capital requirement depends on the tail of the total loss, up to the 99.9% level, and a correlation coefficient doesn't describe the tail.

- **What the correlation approach assumes.** It combines the stand-alone capital of each bond with a correlation matrix, as if the losses were jointly normal (or another elliptical distribution). Only then do the correlations and the stand-alone figures determine the VaR of the total.
- **Why that doesn't fit here.** A bond either pays in full or loses part of its face value, so its loss is zero in most outcomes and large in a few. These losses are far from normal. Two portfolios with the same loss distribution for each bond and the same correlations can have different VaRs at 99.9%.
- **What a copula adds.** It keeps each bond's own PD and loss distribution, and joins them with a separate model of dependence. Simulating from it gives the full distribution of the portfolio's loss, so the VaR and the conditional tail expectation can be read at all four levels from the same run.
- **Which copula.** Defaults cluster in a recession, so the model needs tail dependence. A Gaussian copula has none when the correlation is below 1: far enough into the tail, defaults become almost independent. A Student's $t$ copula has tail dependence and gives more capital at the 99% and 99.9% levels.

The copula approach needs more work and more judgment. There is little data on joint defaults, so the choice of copula and its parameters can't be tested well, and it needs a large number of simulations at 99.9%. FIE Life should test other copulas and stronger dependence. The correlation approach is quicker and easier to explain, and can be kept as a check on the result.

Sources: [Embrechts, McNeil and Straumann, Correlation and Dependency in Risk Management: Properties and Pitfalls](https://people.math.ethz.ch/~embrecht/ftp/pitfalls.pdf), sections 2, 4.4 and 5.
