---
id: "cia-f3ret-2025s-q7"
exam: "Exam F3RET"
topic: "Immunization"
learning_objective: "Mathematics of financial risks"
difficulty: hard
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Immunization
  - Concepts/Duration
  - Concepts/Convexity
  - Concepts/Risk+Measure
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret2
  content_hash: sha256:8be47525091924c5070552e032876e3b3547041f39db8096a0660d7217045804
  sources:
    - "CIA, April 2025 F3RET exam, sample solutions and workbook (zip), sha256:694e6fc1ebae4ad9914b58ae9a7563b59a6298d5924bd04fe4e452aa3567d43d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=816706&fid=816707"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ret/cia-f3ret-2025s-q7.md
---

To value and estimate the risk management metrics of a fixed-income security or a liability stream of cash flows, the actuary uses the pricing equation below:

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f3ret-2025s-q7-1.png)

Where:

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f3ret-2025s-q7-2.png)

And

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f3ret-2025s-q7-3.png)

A pension fund has a following liability stream of cash flows:

| Liability | Amount | Time |
|---|---|---|
| 1 | 190.528 | 1.5 |
| 2 | 120.548 | 3.5 |

Two assets are available to invest in:

| Asset | Maturity | Annual coupon rate |
|---|---|---|
| A | 2 | 6% |
| B | 4 | 0 |

Assume the following:

- Asset A trades at par.
- The face amount of asset A and asset B is \$100.00.
- The total amount to invest in these assets is such that initially, there is no surplus.
- Duration and convexity are used to manage the exposure to risk.

## Part a (3 points)

Find the allocation for asset A and the allocation for asset B such that the asset portfolio has the same duration as the liability's duration. Please use the attached Excel file – tab Q7a to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)**

| i | 6% |  | Asset a | Asset b |
|---|---|---|---|---|
| Liabilities | 272.89036 | t |  |  |
|  |  | 1 | 5.660377358 | 0 |
|  |  | 2 | 94.33962264 | 0 |
| i | 5% | 3 | 0 | 0 |
| Liabilities | 278.7064557 | 4 | 0 | 100 |
|  |  |  | 100 |  |

| i | 7% |  |  |  |  |  |
|---|---|---|---|---|---|---|
| Liabilities | 267.2703772 |  | Weight | Duration | Bond duration | 2.095361392 |
|  |  | A | 95.23% | 2 |  |  |
| Liab duration | 2.095361392 | B | 4.77% | 4 |  |  |

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - The weights use two measures of duration. The 2.095 for the liabilities is their modified duration, found by moving the interest rate by one point each way. The 2 and 4 for the assets are maturities, and asset A pays a coupon after one year, so its Macaulay duration is 1.943. With Macaulay durations throughout, the liabilities are at 2.220, A is at 1.943 and B is at 4. The weights are then 86.53% in A (236.1 of the 272.9) and 13.47% in B (36.8). Modified durations throughout give the same weights. With the published weights, the assets would be 1.00 less than the liabilities if rates fell to 4%, and 0.85 more if they rose to 8%.

## Part b (3 points)

Calculate the convexity of the asset portfolio obtained in question (a):

**(i)** (1 point) Calculate the convexity of the asset portfolio. Please use the attached Excel file – tab Q7bi to provide your answer.

**(ii)** (1 point) Calculate the convexity of the liability portfolio. Please use the attached Excel file – tab Q7bii to provide your answer.

**(iii)** (1 point) Explain the implication of the relative convexities of the asset and liability portfolios. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)** No solutions deemed sufficient were available.

**(ii)** No solutions deemed sufficient were available.

*Solution by Actuarial Notes (not yet checked by a person). The answer the CIA published stops before this point. Its figures are computed from the question's own data, not typed.*

**Basis.** Convexity is $\dfrac{1}{P}\dfrac{d^2P}{dy^2} = \dfrac{1}{P}\sum \dfrac{T(T+1)\,C_T}{(1+y)^{T+2}}$, with $y = 6\%$ because asset A trades at par. This solution matches Macaulay durations: 2.220 for the liabilities, 1.943 for asset A and 4 for asset B. That puts 86.5% (\$236.1) in A and 13.5% (\$36.8) in B. The published answer to part (a) used other durations for the assets and got 95.23% in A, so its result is shown as well.

**(i) Assets**

- Asset A: $5.138$
- Asset B: $17.800$
- Portfolio: $0.8653 \times 5.138 + 0.1347 \times 17.800 = 6.84$

With the published weights, the convexity of the portfolio is 5.74.

**(ii) Liabilities**

The payments are worth \$272.89 in total, and their convexity is $7.18$.

**(iii) What this means**

The present values and the durations match, but the assets have **less** convexity than the liabilities, with either set of weights. The third condition for immunization fails. After a small change in interest rates in either direction, the assets are worth less than the liabilities:

| Interest rate | Surplus |
|---:|---:|
| 4% | -0.020 |
| 6% | 0.000 |
| 8% | -0.018 |

The amounts are tiny here, because the two convexities are close. The cause is that most of asset A's value is paid at one time, year 2, while the liabilities are spread between 1.5 and 3.5 years. To fix it, the fund could use assets that are spread more widely around the liabilities' duration, such as a one-year bond with a longer bond than asset B. It would also have to rebalance as time passes and rates change.

## Part c (3 points)

Consider the following risk measure:

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f3ret-2025s-q7-4.png)

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f3ret-2025s-q7-5.png)

is the variance of the loss. For any two losses X and Y with variances that exist, you are given:

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f3ret-2025s-q7-6.png)

For the given risk measure ρ(Z), explain how it performs according to each of the four criteria of a coherent risk measure. Please use the Brightspace textbox to provide your answer.

### Explanation

No solutions deemed sufficient were available.

*Solution by Actuarial Notes (not yet checked by a person). The CIA published no answer to this part.*

The measure adds a multiple of the standard deviation to the expected loss. It meets three of the four criteria, so it **isn't coherent**. Let $c$ be a constant, and write $\sigma$ for the standard deviation.

1. **Translation invariance: met.** Adding a certain loss $c$ raises the measure by $c$. The mean rises by $c$ and the variance doesn't change:
$$\rho(Z + c) = E(Z) + c + a\,\sigma_Z = \rho(Z) + c$$

2. **Positive homogeneity: met.** For $c > 0$, multiplying the loss by $c$ multiplies the measure by $c$:
$$\rho(cZ) = c\,E(Z) + a\sqrt{c^2\,Var(Z)} = c\,\rho(Z)$$

3. **Subadditivity: met.** The measure for two losses together is never more than the sum of the two measures. The means add up exactly, so only the standard deviations matter. If $X$ and $Y$ are independent, $\sigma_{X+Y} = \sqrt{Var(X) + Var(Y)}$, and the inequality given in the question finishes the proof. In general, the covariance is at most $\sigma_X\sigma_Y$, so
$$Var(X + Y) \le \sigma_X^2 + 2\sigma_X\sigma_Y + \sigma_Y^2 = (\sigma_X + \sigma_Y)^2$$

4. **Monotonicity: not met.** If one loss is never larger than another, its measure shouldn't be larger. A counterexample is enough. Let $Y$ be a certain loss of 1, so $\rho(Y) = 1$. Let $X$ be 1 with probability $1 - p$ and 0 with probability $p$, so $X \le Y$ in every case. Then
$$\rho(X) = 1 - p + a\sqrt{p(1 - p)}$$
This is more than 1 whenever $a\sqrt{p(1 - p)} > p$, which holds when $p < \dfrac{a^2}{1 + a^2}$. Such a $p$ exists for every positive $a$.

The reason is that the standard deviation treats good and bad surprises alike. $X$ is penalized for the chance that the loss is smaller. A pension fund that used this measure could be led to prefer a certain large loss to an uncertain one that is never larger.
