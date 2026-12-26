---
id: "cia-f1ila-2025s-q1"
exam: "Exam F1ILA"
topic: "IFRS 17 Discount Rates"
learning_objective: "IFRS 17 financial reporting"
difficulty: medium
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/IFRS+17+Discount+Rates
  - Concepts/IFRS+17
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-6u-us2
  content_hash: sha256:3e88d7eb3c10bdf43cd3d543d22518cbf0fdd197adac5fb2a4365d63daeb6ce9
  sources:
    - "CIA, FCIA Exam 1 – Individual Life and Annuities, June 2025 paper and participants' solutions, Q1, sha256:1331621db94a21ad63e3cc2c111f2d714397df42f6b092946669757980b99ef7 — https://www.cia-ica.ca/publications/226013e/"
    - "CIA, FCIA Exam 1 – Individual Life and Annuities syllabus, learning objectives, sha256:ff0543bc33cd8d299931b668b66d589ebd03f5bc7595fd11ce67173d4e1a9097 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=848063&fid=848064"
    - "CIA, sample solutions workbook, sha256:d4a88e348e01f4c447adee6470e0d014777c17cf94232f7ddd0f2bd90ceaac13 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=708240&fid=708241#member=F1ILA%20Sample%20Solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ila/cia-f1ila-2025s-q1.md
---

As of the start of the year, ILA Life, a life insurance company located in Ontario, is launching a Term 100 (T100) insurance product that provides coverage until the policyholder turns 100 years old. As part of its obligations under International Financial Reporting Standard 17 (IFRS 17), ILA Life needs to determine the discount rate curve used to calculate the present value of its future insurance contract cash flows. Your team is requested to complete this exercise. To calculate the discount rate curve for this T100 product, you plan to use the hybrid approach under the bottom-up approach in IFRS 17.

Information

- The asset reference portfolio backing the T100 product consists of 10% AAA-rated bonds, 20% AA-rated bonds, 40% A-rated bonds and 30% BBB-rated bonds. These bonds are evenly distributed across the following terms: 1, 2, 3, 5, 7, 10 and 30 years.
- As the asset reference portfolio contains no equity, the market risk premium is assumed to be zero.
- The historical difference between mortgage and private debt spread versus investment grade bonds is 40 basis points.
- The market is under normal conditions.

You are given the following risk-free rate curve as of the start of the year.

| Term | 1 | 2 | 3 | 5 | 7 | 10 | 30 |
|---|---|---|---|---|---|---|---|
| Rate | 3.01% | 2.91% | 2.91% | 3.01% | 3.13% | 3.24% | 3.35% |

This table summarizes the corporate bond curves by credit ratings.

| Term | Corporate bond curves AAA | AA | A | BBB |
|---|---|---|---|---|
| 1 | 3.10% | 3.23% | 3.35% | 3.55% |
| 2 | 3.07% | 3.28% | 3.50% | 3.71% |
| 3 | 3.10% | 3.35% | 3.61% | 3.81% |
| 5 | 3.24% | 3.55% | 3.86% | 4.09% |
| 7 | 3.39% | 3.74% | 4.09% | 4.38% |
| 10 | 3.55% | 3.95% | 4.35% | 4.75% |
| 30 | 3.70% | 4.15% | 4.60% | 5.15% |

Your associate has used the internal model to calculate credit risk adjustments. These credit risk adjustments include the expected and unexpected losses due to credit risk.

| Term | Credit risk adjustment AAA | AA | A | BBB |
|---|---|---|---|---|
| 1 | 0.00% | 0.01% | 0.06% | 0.21% |
| 2 | 0.01% | 0.01% | 0.08% | 0.27% |
| 3 | 0.01% | 0.02% | 0.10% | 0.35% |
| 5 | 0.01% | 0.02% | 0.13% | 0.46% |
| 7 | 0.02% | 0.03% | 0.17% | 0.59% |
| 10 | 0.02% | 0.04% | 0.22% | 0.74% |
| 30 | 0.03% | 0.05% | 0.28% | 0.87% |

## Part a (2 points)

Calculate the spread (curve) of the asset reference portfolio over credit risk adjustments and risk-free rates. Show all work. Please use the "F1ILA Q1a" tab in the Excel worksheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

| Term | Rate of return of the reference portfolio (A) | Credit risk of the portfolio (B) | Risk-Free Rate ( C ) | Spread of the reference portfolio (A-B-C) |
|---|---|---|---|---|
| 1 | 3.361% | 0.089% | 3.010% | 0.262% |
| 2 | 3.476% | 0.116% | 2.910% | 0.450% |
| 3 | 3.567% | 0.150% | 2.910% | 0.507% |
| 5 | 3.805% | 0.195% | 3.010% | 0.600% |
| 7 | 4.037% | 0.253% | 3.130% | 0.654% |
| 10 | 4.310% | 0.320% | 3.240% | 0.750% |
| 30 | 4.585% | 0.386% | 3.350% | 0.849% |

To calculate A and B: Use the weighting that is given and multiply by the corresponding spread rates

> [!quote]- Original answer (French)
>
> | Échéance | Taux de rendmeent du portefeuille de référence (A) | Risque de crédi du portefeuille (B) | Taux Sans Risque ( C ) | Écart du portefeuille de référence (A-B-C) |
> |---|---|---|---|---|
> | 1 | 3.361% | 0.089% | 3.010% | 0.262% |
> | 2 | 3.476% | 0.116% | 2.910% | 0.450% |
> | 3 | 3.567% | 0.150% | 2.910% | 0.507% |
> | 5 | 3.805% | 0.195% | 3.010% | 0.600% |
> | 7 | 4.037% | 0.253% | 3.130% | 0.654% |
> | 10 | 4.310% | 0.320% | 3.240% | 0.750% |
> | 30 | 4.585% | 0.386% | 3.350% | 0.849% |
>
> Pour calculer A et B: Il faut utiliser le la pondération qui est indiqué et mulitplier par les taux de spread correspondant

## Part b (2 points)

Suppose you are given three fixed percentages (r): 20%, 70% and 90%. Your manager is reviewing your calculation and would like to create two scenarios:

Scenario #1: The constant of the illiquid premium is set as zero.

Scenario #2: The constant of the illiquid premium is set as 40 basis points.

| Illiquidity premium | r | | |
|---|---|---|---|
| Term | 20% | 70% | 90% |
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 5 | | | |
| 7 | | | |
| 10 | | | |
| 30 | | | |

Calculate the illiquidity premiums and the discount rate curves under these two scenarios. Show all work. Please use the "F1ILA Q1b" tab in the Excel worksheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

Illiquidity premium that varies with the reference portfolio

Multiplied the portfolio's return calculated in A * r%

| Illiquidity premium | r |  |  |
|---|---|---|---|
| Term | 0.2 | 0.7 | 0.9 |
| 1 | 0.05% | 0.18% | 0.24% |
| 2 | 0.09% | 0.32% | 0.41% |
| 3 | 0.10% | 0.35% | 0.46% |
| 5 | 0.12% | 0.42% | 0.54% |
| 7 | 0.13% | 0.46% | 0.59% |
| 10 | 0.15% | 0.53% | 0.68% |
| 30 | 0.17% | 0.59% | 0.76% |

Illiquidity premium for each option =  r*spread of the reference portfolio + constant illiquidity premium

| Option 1: No constant illiquidity premium |  |  |  |
|---|---|---|---|
| Illiquidity premium | r |  |  |
| Term | 0.2 | 0.7 | 0.9 |
| 1 | 0.05% | 0.18% | 0.24% |
| 2 | 0.09% | 0.32% | 0.41% |
| 3 | 0.10% | 0.35% | 0.46% |
| 5 | 0.12% | 0.42% | 0.54% |
| 7 | 0.13% | 0.46% | 0.59% |
| 10 | 0.15% | 0.53% | 0.68% |
| 30 | 0.17% | 0.59% | 0.76% |

| Option 2: Illiquidity premium of 40 bps |  |  |  |
|---|---|---|---|
| Illiquidity premium | r |  |  |
| Term | 0.2 | 0.7 | 0.9 |
| 1 | 0.45% | 0.58% | 0.64% |
| 2 | 0.49% | 0.72% | 0.81% |
| 3 | 0.50% | 0.75% | 0.86% |
| 5 | 0.52% | 0.82% | 0.94% |
| 7 | 0.53% | 0.86% | 0.99% |
| 10 | 0.55% | 0.93% | 1.08% |
| 30 | 0.57% | 0.99% | 1.16% |

Option  1: Interest rate curve

Interest rate curve (Added the risk-free rate to the illiquidity premium)

|  | r |  |  |
|---|---|---|---|
| Term | 0.2 | 0.7 | 0.9 |
| 1 | 3.06% | 3.19% | 3.25% |
| 2 | 3.00% | 3.23% | 3.32% |
| 3 | 3.01% | 3.26% | 3.37% |
| 5 | 3.13% | 3.43% | 3.55% |
| 7 | 3.26% | 3.59% | 3.72% |
| 10 | 3.39% | 3.77% | 3.92% |
| 30 | 3.52% | 3.94% | 4.11% |

Option  2: Interest rate curve

Interest rate curve (Added the risk-free rate to the illiquidity premium)

|  | r |  |  |
|---|---|---|---|
| Term | 0.2 | 0.7 | 0.9 |
| 1 | 3.46% | 3.59% | 3.65% |
| 2 | 3.40% | 3.63% | 3.72% |
| 3 | 3.41% | 3.66% | 3.77% |
| 5 | 3.53% | 3.83% | 3.95% |
| 7 | 3.66% | 3.99% | 4.12% |
| 10 | 3.79% | 4.17% | 4.32% |
| 30 | 3.92% | 4.34% | 4.51% |

> [!quote]- Original answer (French)
>
> Prime d'illiquidité qui varie en fonction du portefeuille de référence
>
> Multiplié le rendement du portefeuille calculer en A * r%
>
> | Prime d'illiquidité | r |  |  |
> |---|---|---|---|
> | Échéance | 0.2 | 0.7 | 0.9 |
> | 1 | 0.05% | 0.18% | 0.24% |
> | 2 | 0.09% | 0.32% | 0.41% |
> | 3 | 0.10% | 0.35% | 0.46% |
> | 5 | 0.12% | 0.42% | 0.54% |
> | 7 | 0.13% | 0.46% | 0.59% |
> | 10 | 0.15% | 0.53% | 0.68% |
> | 30 | 0.17% | 0.59% | 0.76% |
>
> Prime d'illiquidité pour chaque option =  r*spread du portefeuille de référence + Pirme d'illiquidité constante
>
> | Option 1: Pas de prime d'illiquidité constante |  |  |  |
> |---|---|---|---|
> | Prime d'illiquidité | r |  |  |
> | Échéance | 0.2 | 0.7 | 0.9 |
> | 1 | 0.05% | 0.18% | 0.24% |
> | 2 | 0.09% | 0.32% | 0.41% |
> | 3 | 0.10% | 0.35% | 0.46% |
> | 5 | 0.12% | 0.42% | 0.54% |
> | 7 | 0.13% | 0.46% | 0.59% |
> | 10 | 0.15% | 0.53% | 0.68% |
> | 30 | 0.17% | 0.59% | 0.76% |
>
> | Option 2: Prime d'illiquidité de 40 bps |  |  |  |
> |---|---|---|---|
> | Prime d'illiquidité | r |  |  |
> | Échéance | 0.2 | 0.7 | 0.9 |
> | 1 | 0.45% | 0.58% | 0.64% |
> | 2 | 0.49% | 0.72% | 0.81% |
> | 3 | 0.50% | 0.75% | 0.86% |
> | 5 | 0.52% | 0.82% | 0.94% |
> | 7 | 0.53% | 0.86% | 0.99% |
> | 10 | 0.55% | 0.93% | 1.08% |
> | 30 | 0.57% | 0.99% | 1.16% |
>
> Option  1: Courbe de taux d'intérêt
>
> Courbe de taux d'intérêt (Ajouté le taux sans risque au prime d'illiquidité)
>
> |  | r |  |  |
> |---|---|---|---|
> | Échéance | 0.2 | 0.7 | 0.9 |
> | 1 | 3.06% | 3.19% | 3.25% |
> | 2 | 3.00% | 3.23% | 3.32% |
> | 3 | 3.01% | 3.26% | 3.37% |
> | 5 | 3.13% | 3.43% | 3.55% |
> | 7 | 3.26% | 3.59% | 3.72% |
> | 10 | 3.39% | 3.77% | 3.92% |
> | 30 | 3.52% | 3.94% | 4.11% |
>
> Option  2: Courbe de taux d'intérêt
>
> Courbe de taux d'intérêt (Ajouté le taux sans risque au prime d'illiquidité)
>
> |  | r |  |  |
> |---|---|---|---|
> | Échéance | 0.2 | 0.7 | 0.9 |
> | 1 | 3.46% | 3.59% | 3.65% |
> | 2 | 3.40% | 3.63% | 3.72% |
> | 3 | 3.41% | 3.66% | 3.77% |
> | 5 | 3.53% | 3.83% | 3.95% |
> | 7 | 3.66% | 3.99% | 4.12% |
> | 10 | 3.79% | 4.17% | 4.32% |
> | 30 | 3.92% | 4.34% | 4.51% |

## Part c (2 points)

Suggest which discount curve ILA Life should choose. Justify your answer. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

Since market conditions are normal, I propose using a multiple of the portfolio's return of 70%. In Canada, this is the percentage used in normal market activity. In addition, the T100 is an illiquid product and the bonds in the market would be considered more liquid (the market bonds that make up the reference portfolio). I therefore propose using the constant liquidity premium of 40 bps to represent the different liquidity characteristics of the T100 product and the reference portfolio. I would therefore use a curve that corresponds to the equation: Risk-free rate + 70% of the return portfolio's spread + Constant liquidity premium of 40 bps.

> [!quote]- Original answer (French)
>
> Comme les conditions du marché sont normales, je proposer d'utiliser un multiple du rendement du portefeuille de 70%. Au Canada, il s'agit du poucentage qui est utilisé dans le cadre des activité normales du marché. De plus, le T100 est un produit illiquide et les obligations du marché serait considéré comme plus liquide (obligation du marché qui compose le portefeuille de référence). De ce fait , je propose d'utiliser la prime constante de liquidité de 40 bps afin de représenter les caractéristiques de liquidité différente entre le produit T100 et le portefeuille de référence. J'utiliserais donc une courbe qui correspond à l'équation: Taux sans risque + 70% de l'écart du portefeuille de rendement + Prime constante de liquidité de 40 bps.
