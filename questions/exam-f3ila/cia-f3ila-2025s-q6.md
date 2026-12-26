---
id: "cia-f3ila-2025s-q6"
exam: "Exam F3ILA"
topic: "Performance Measurement"
learning_objective: "Asset/liability management"
difficulty: medium
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Performance+Measurement
  - Concepts/Asset-Liability+Management
  - Concepts/Asset+Allocation
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ila2
  content_hash: sha256:8116630e00cb294187857ebe8676e5ca664ba60eacdf4acaedcc75b1bcc0340f
  sources:
    - "CIA Exam F3ILA April 2025 paper, Q6, sha256:ccb39fc544c0db4b2ceba65dd765f9fab55dff260eac3b1fbb8101a706650fb5 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=F3ILA%20Exam.pdf"
    - "CIA April 2025 F3ILA sample solutions, Q6, sha256:1ae1c1fee3fa810d1b33c9e48528a6e4c339fb6ed80aa111807e8480b82d1a9e — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=April%202025%20F3ILA%20Sample%20Solutions.pdf"
    - "CIA F3ILA sample solutions workbook, tabs for Q6, sha256:708e69259ea179bbb7eae8b35af22b8367f71d26564ec9bfc13b8d39d0e5cf9f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=F3ILA%20Sample%20Solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ila/cia-f3ila-2025s-q6.md
---

DEF Life has offered a wide range of life insurance and annuity products in Canada for nearly four decades. It specializes in single-premium immediate annuities, which offer retirees a secure and predictable income stream in exchange for a lump-sum premium payment. These products are designed to help retirees manage the risk of outliving their savings and to provide them with a guaranteed income for life.

With the growing demand for annuities as a retirement solution, especially among those approaching or in retirement, DEF Life has experienced a surge in sales of this product. In view of this, DEF Life focuses on optimizing the asset portfolio to support its liability effectively.

To address these concerns, DEF Life's senior management has consulted with you to discuss potential strategies. After reviewing the situation, your associate has proposed two portfolio options for consideration: Portfolio A and Portfolio B.

Current portfolio: This portfolio allocates 95% to bonds, with the duration of the bonds matched to the duration of the liability. This strategy minimizes interest rate risk and ensures alignment with future cash needs. The remaining 5% is invested in equities, focusing on traditional sectors such as utilities, consumers and health care. These sectors are known for their stable returns and low volatility, providing steady growth while maintaining a conservative risk profile.

Portfolio A: This portfolio allocates 90% to bonds, with the duration tailored to match the liability duration. This bond allocation provides stability and predictable cash flows. The remaining 10% is invested in equities, primarily focusing on value and growth sectors. These sectors offer high return potential but come with higher volatility. The goal of this portfolio is to achieve robust capital appreciation by targeting sectors with significant growth opportunities, accepting increased risk for potentially higher returns.

Portfolio B: This portfolio allocates 92% to bonds, with the bond duration aligned to the liability duration, minimizing the duration risk. The remaining 8% is invested in equities, with a focus on a mix of value and growth sectors. These sectors aim for moderate returns with normal volatility. The equity allocation provides potential for capital appreciation while maintaining a balanced risk profile, offering steady growth without exposing the portfolio to excessive market fluctuations.

This table summarizes the details of the portfolios:

| Market value (year-end) | Current portfolio \$180 million | Portfolio A \$180 million | Portfolio B \$180 million |
|---|---|---|---|
| Expected return rate | 6.0% | 7.5% | 6.5% |
| Standard deviation of return rate | 10.0% | 12.5% | 12.0% |

This table shows the correlation coefficient of the portfolios:

| | Current portfolio | Portfolio A | Portfolio B |
|---|---|---|---|
| Correlation coefficient (between portfolio and liability) | 0.35 | 0.12 | 0.78 |

This table exhibits the details of the liability:

| Market value (year-end) | Liability \$150 million |
|---|---|
| Expected return rate | 5.0% |
| Standard deviation of return rate | 10.0% |

Assumptions

- The annual risk-free rate is 4%.
- The benefit payout ratio is 6%.

## Part a (1 point)

Calculate the Sharpe ratio for all portfolios and determine which portfolio DEF Life should choose. Please use the "F3 ILA 6.a" sheet in the Excel document to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

Risk free · 4% · 4% · 4%

|  | Current portfolio | Portfolio A | Portfolio B |
|---|---|---|---|
| Sharpe Ratio | 0.2 | 0.28 | 0.2083333333 |

The company should choose the portfolio with the highest Sharpe ratio, that is, portfolio A

> [!quote]- Original answer (French)
>
> Risk free · 4% · 4% · 4%
>
> |  | Portefeuille actuel | Portefeuille A | Portefeuille B |
> |---|---|---|---|
> | Sharpe Ratio | 0.2 | 0.28 | 0.2083333333 |
>
> La compagnie devrait choisir le portefeuille avec le Sharpe ratio le plus élevé, soit le portfeuille A

## Part b (2 points)

Calculate the risk-adjusted change in surplus for all portfolios and determine which portfolio DEF Life should choose. Please use the "F3 ILA 6.b" sheet in the Excel document to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

|  |  |  |  | risk-free | 0.04 |
|---|---|---|---|---|---|
|  | Current portfolio | Portfolio A | Portfolio B |  |  |
| asset return | 190.8 | 193.5 | 191.7 |  |  |
| Liability return | 157.5 | 157.5 | 157.5 |  |  |
| surplus return | 31.2 | 31.2 | 31.2 |  |  |

variance (A + L) · 0.013 · 0.022625 · 0.00568

risk-adjusted change in surplus (RACS) · 18.42 · 31.91 · 39.81

the company should choose portfolio B, since it offers the best RACS and so the surplus will on average grow faster with ptf B. This is mainly due to the fact that the

correlation of ptf B with the liability is high.

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - The numerator is in millions of dollars, but the variance is of rates of return and leaves out the sizes of the assets (180) and the liability (150). With both in millions, the standard deviations of the surplus are 18.97, 25.50 and 13.64, and the ratios are 0.11, 0.19 and 0.22. Portfolio B is still the best of the three.

> [!quote]- Original answer (French)
>
> |  |  |  |  | risk-free | 0.04 |
> |---|---|---|---|---|---|
> |  | Portefeuille actuel | Portefeuille A | Portefeuille B |  |  |
> | rendement actif | 190.8 | 193.5 | 191.7 |  |  |
> | rednement Passif | 157.5 | 157.5 | 157.5 |  |  |
> | rednement surplus | 31.2 | 31.2 | 31.2 |  |  |
>
> variance (A + P) · 0.013 · 0.022625 · 0.00568
>
> variation de l'excédent ajusté (RACS) · 18.42 · 31.91 · 39.81
>
> la compagnie devrait choisir le portfeuille B puisqu'il offre le meilleur RACS et donc le surplus va croitre en moyenne pus rapidement avec le ptf B. Cela est principalement du au fait que la
>
> correlation du ptf B avec le passif est élevée.

## Part c (3 points)

Evaluate and compare your answers in parts (a) and (b). Based on results, determine which portfolio DEF Life should choose. Justify your answer. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

In a, we established that ptf A is the optimal ptf for growing the assets. However, when we are in a context where we also want to match ourselves with the liability, the Sharpe ratio does not provide the necessary information. This is why we must adjust to take the liability into consideration. Portfolio B therefore has the best RACS among the three ptfs. This is mainly due to the fact that the correlation between the liability and the ptf is higher, which allows us to hedge better against the liability.

> [!quote]- Original answer (French)
>
> En a, nous avons établie que les ptf A présente le ptf optimal pour faire croitre l'actif. Cependant, lorsque nous sommes dans un contexte ou nous voulons aussi nous matcher avec le passif, le sharpe ratio ne fourni pas l'information nécéssaire. C'est pourquoi nous devons ajuster pour prendre en considération le passif. Le portefeuille B présente donc le meilleure RACS parmi les trois ptf. Cela est principalement du au fait que la correlation entre le passif et le ptf est plus élevée ce qui permet de mieux nous hedger face au passif.

## Part d (1 point)

Calculate the expected funding ratio next year based on your decision in part (c). Please use the "F3 ILA 6.d" sheet in the Excel document to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote partly in French; their answer as the CIA published it is below.*

Benefit ratio :: 0.06

Assets (t+1): 182.25

Liabilities (t+1): 148.05

funding ratio =: 123%

> [!quote]- Original answer (French)
>
> Ratio de prestations :: 0.06
>
> Actif (t+1): 182.25
>
> Passif (t+1): 148.05
>
> ratio de capitalisation =: 123%
