---
id: "cia-f3ila-2025s-q9"
exam: "Exam F3ILA"
topic: "Credit Risk"
learning_objective: "Risk categories and risk identification"
difficulty: medium
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Credit+Risk
  - Concepts/Counterparty+Risk
  - Concepts/Market+Risk
  - Concepts/Risk+Mitigation
  - Concepts/Risk+Measure
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ila
  content_hash: sha256:d07a43776f0bb8507dd8f286100e2c8ab193013eae4855ea35edc71cba79aafe
  sources:
    - "CIA, F3ILA Exam (April 2025), question 9, sha256:ccb39fc544c0db4b2ceba65dd765f9fab55dff260eac3b1fbb8101a706650fb5 (CIA paper archive sha256:917fffafc17fb55c7b3048af239b20fe557064252cb5500047f9f44035966577) — https://www.cia-ica.ca/publications/226019e/"
    - "CIA, April 2025 F3ILA Sample Solutions, question 9, sha256:1ae1c1fee3fa810d1b33c9e48528a6e4c339fb6ed80aa111807e8480b82d1a9e (CIA paper archive sha256:917fffafc17fb55c7b3048af239b20fe557064252cb5500047f9f44035966577) — https://www.cia-ica.ca/publications/226019e/"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ila/cia-f3ila-2025s-q9.md
---

VWX Life is a leading life insurance company based in Canada. With a well-diversified and sizable portfolio consisting mainly of long-term bonds and other fixed-income securities, VWX Life follows a strong investment strategy. In managing its exposure to market risks, particularly those associated with its insurance liabilities and its asset portfolios, VWX Life has engaged in several derivative transactions with three major banks (Bank A, Bank B and Bank C). These derivative contracts, including interest rate swaps, options and other instruments, are intended to hedge against market fluctuations and reduce risk.

Currently, VWX Life has entered into a total of 10 derivative contracts with the three banks, each with different maturities and notional amounts. The market values of these contracts are calculated and updated, with the latest valuations provided in the table below:

| Contract | Market value (contract) Bank A | Bank B | Bank C |
|---|---|---|---|
| 1 | -18.24 | -22.63 | -4.77 |
| 2 | 7.33 | -28.78 | 3.34 |
| 3 | -13.58 | 37.29 | -33.94 |
| 4 | 14.63 | 29.55 | 16.82 |
| 5 | -7.39 | -19.32 | -18.13 |
| 6 | 3.52 | -42.35 | 27.85 |
| 7 | 5.72 | 7.54 | 8.76 |
| 8 | 25.61 | 16.36 | 5.50 |
| 9 | 0.78 | 7.73 | 0.06 |
| 10 | 8.57 | 14.94 | 5.24 |

The positive values are the amounts the bank owes to VWX Life. The negative values are the amounts VWX Life owes to the bank.

In view of the recent downturn in the equity markets, VWX Life is becoming more concerned about the potential credit risks associated with these three banks.

## Part a (2 points)

Explain how market risk triggers credit risk. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

Credit and market risks are strongly linked. In a context of falling markets, the investment values of companies decrease (and the collateral too) and the companies' activities are negatively affected, notably with decreases in revenue. For example, a company's market capitalization can fall sharply, consumers and customers are less inclined to spend with the company, and cash flows are therefore affected. There can then be a decrease in credit quality that causes losses, or certain commitments may not be met because of a lack of funds.

> [!quote]- Original answer (French)
>
> Les risques de crédit et de marché sont fortement reliés. Dans un contexte de baisse des marchés, les valeurs de placement des compagnies diminuent (et les collatéraux également) et les activités des compagnies sont affectées négativement, notamment avec des baisses de revenu. Par exemple, la capitalisation boursière d'une compagnie peut fortement chuter, les consommateurs et la clientèle sont moins enclins à dépenser auprès de la compagnie et les flux monétaires sont donc impactés. Il peut alors y avoir une diminution de la qualité du crédit qui causent des pertes ou bien certains engagements peuvent ne pas être respectés en raison de manque de fonds.

## Part b (2.5 points)

To address these concerns, VWX Life is in active discussions with all three banks to implement netting arrangements for the derivative contracts.

Calculate the net exposures with and without netting. Analyze your result. Please use the "F3 ILA 9.b" sheet in the Excel document to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

1. Exposure without netting

The exposure without netting is the total amount that the banks owe to VWX Life.

| Bank | A | B | C | total |
|---|---|---|---|---|
| Exposure | 66.16 | 113.41 | 67.57 | 247.14 |

2. Exposure with netting

The exposure with netting is the sum of the exposures, both positive and negative. To end its obligations, the counterparty must give up

| the amounts owed to it. |  |  |  |  |  |
|---|---|---|---|---|---|
| Bank | A | B | C | total |  |
| Exposure | 26.95 | 0.33 | 10.73 | 38.01 | 209.13 |

3. Analysis

From a no-netting point of view, VWX Life still has a large exposure to credit risk. It is mainly exposed to bank

B, while banks A and C have similar exposures.

From a netting point of view, the total exposure is greatly reduced. Bank B, which was the one with the largest exposure, becomes the one with

the smallest exposure. The exposure is reduced by 209 with netting.

It would therefore indeed be relevant to put netting in place, mainly for bank B.

> [!quote]- Original answer (French)
>
> 1. Exposition sans compensation
>
> L'exposition sans compensation est le montant total que les banques doivent à VWX Vie.
>
> | Banque | A | B | C | total |
> |---|---|---|---|---|
> | Exposition | 66.16 | 113.41 | 67.57 | 247.14 |
>
> 2. Exposition avec compensation
>
> L'exposition avec compensation est la somme des expositions, tant positives que négatives. Pour mettre fin à ses obligations, la contrepartie doit abandonner
>
> | les sommes qui lui sont dues. |  |  |  |  |  |
> |---|---|---|---|---|---|
> | Banque | A | B | C | total |  |
> | Exposition | 26.95 | 0.33 | 10.73 | 38.01 | 209.13 |
>
> 3. Analyse
>
> D'un point de vue sans compensation, VWX Vie a tout de même une forte exposition au risque de crédit. Elle est principalement exposée à la banque
>
> B, alors que les banques A et C ont des expositions similaires.
>
> D'un point de vue avec compensation, l'exposition totale est fortement réduite. La banque B qui était celle avec la plus grande exposition devient celle avec
>
> la plus faible exposition. L'exposition est réduite de 209 avec la compensation.
>
> Il serait donc effectivement pertinent de mettre en place de la compensation, principalement pour la banque B.

## Part c (2.5 points)

Furthermore, VWX Life has proposed that each bank establish a collateral, stipulating that the collateral amount will be set at 5% of the value at risk at the 99% confidence level. This collateral requirement is designed to offer additional protection against the risk of potential defaults. The results of the credit exposure modelling by your team have been summarized in the table below:

| Credit exposure | Bank A | Bank B | Bank C |
|---|---|---|---|
| Mean | 4.35 | 10.24 | 5.10 |
| Volatility | 6.14 | 9.09 | 4.87 |

Calculate the collateral amount that each bank should establish and assess the appropriateness of the proposal. Recommend another risk measure based on your assessment. Please use the "F3 ILA 9.c" sheet in the Excel document to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

I assume that each distribution follows a normal distribution where the VaR(0.99) must be established

| Bank | A | B | C |
|---|---|---|---|
| VaR(0.99) | 18.63377595 | 31.38650218 | 16.42931415 |
| Collateral | 0.9316887973 | 1.569325109 | 0.8214657073 |

The proposal may be relevant to reduce the risk. However, using netting seems more adequate. The method for determining

the collateral amount is subjective and may not represent the real risk.

To establish the risk, it could be more relevant to take the TVaR to know up to what amount the loss can rise. In addition, it would be relevant

to add factors such as the dependence with market risk and the dependence between the banks.

> [!quote]- Original answer (French)
>
> Je suppose que chaque distribution obéit à une loin normale où il faut établir la VaR(0.99)
>
> | Banque | A | B | C |
> |---|---|---|---|
> | VaR(0.99) | 18.63377595 | 31.38650218 | 16.42931415 |
> | Garantie | 0.9316887973 | 1.569325109 | 0.8214657073 |
>
> La proposition peut être pertinente pour diminuer le risque. Cependant, utiliser de la compensation semble plus adéquat. La méthode pour déterminer
>
> le montant de la garantie est subjective et ne représente peut-être pas le risque réel.
>
> Pour établir le risque, il pourrait être plus pertinent de prendre la TVaR pour savoir jusqu'à quel montant la perte peut s'élever. De plus, il serait pertinent
>
> d'ajouter des facteurs comme la dépendance avec le risque de marché et la dépendance entre les banques.
