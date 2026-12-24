---
id: "cia-f3ila-2025s-q10"
exam: "Exam F3ILA"
topic: "Copula"
learning_objective: "Economic capital modelling and aggregation of risks"
difficulty: hard
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Copula
  - Concepts/Risk+Measure
  - Concepts/Risk+Tolerance
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ila
  content_hash: sha256:ce66bbb4088fafdf3e4146e4662d46784e5ac01a31c6a5daa8764aa8129093d4
  sources:
    - "CIA, F3ILA Exam (April 2025), question 10, sha256:ccb39fc544c0db4b2ceba65dd765f9fab55dff260eac3b1fbb8101a706650fb5 (CIA paper archive sha256:917fffafc17fb55c7b3048af239b20fe557064252cb5500047f9f44035966577) — https://www.cia-ica.ca/publications/226019e/"
    - "CIA, April 2025 F3ILA Sample Solutions, question 10, sha256:1ae1c1fee3fa810d1b33c9e48528a6e4c339fb6ed80aa111807e8480b82d1a9e (CIA paper archive sha256:917fffafc17fb55c7b3048af239b20fe557064252cb5500047f9f44035966577) — https://www.cia-ica.ca/publications/226019e/"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ila/cia-f3ila-2025s-q10.md
---

ILA Life introduces its suite of universal life (UL) insurance products, designed to provide flexible coverage with an opportunity for investment growth. UL products combine life insurance with an investment component. These UL products offer policyholders the ability to accumulate cash value over time while adjusting their coverage as their needs change.

The description of each UL product is as follows:

Product #1: UL Core

This product is designed for individuals or families seeking a basic level of permanent life insurance coverage with the added benefit of flexibility in premium payments. Policyholders can adjust premiums and death benefits, depending on their changing needs. This policy is particularly appealing for those who want long-term financial protection with a moderate level of investment growth potential.

Product #2: UL Wealth

This product is designed for individuals seeking to maximize the investment growth of their policy's cash value while also maintaining life insurance coverage. UL Wealth provides policyholders with a range of investment options for the cash value component, including equity funds, bonds and guaranteed interest accounts. This product is tailored for those looking to accumulate wealth while ensuring a tax-efficient death benefit.

Product #3: UL Flex

This product is a more customized option for clients with evolving needs or fluctuating cash flow. It offers a flexible premium structure and death benefit, allowing policyholders to adjust their coverage as their financial situation changes. This product is especially suited for individuals in transition, such as those nearing retirement, who want to optimize their insurance policy while preserving financial flexibility.

Product #4: UL Legacy

This product is designed for high-net-worth individuals and families who wish to leave a significant tax-advantaged legacy to their beneficiaries. With this product, policyholders can take advantage of premium financing options and high contribution limits to maximize their death benefit while simultaneously growing their wealth in a tax-efficient manner. It also provides access to advanced estate-planning tools and customized wealth transfer strategies.

The modelling team examines the various product lines and applies a normal distribution to estimate the expected annual claim loss for each line. The following table presents the key performance metrics for all four products:

| Product | 1 | 2 | 3 | 4 | Total |
|---|---|---|---|---|---|
| Mean (loss) | 17.78 | 42.53 | 50.76 | 47.41 | 158.48 |
| Standard deviation (loss) | 10.27 | 22.37 | 19.57 | 14.89 | 16.08 |

This table outlines the risk tolerance levels for each of the product lines:

| Product | 1 | 2 | 3 | 4 | Total |
|---|---|---|---|---|---|
| Risk tolerance (loss) | 36.27 | 76.04 | 85.90 | 74.77 | 183.64 |

You are provided with the following risk thresholds for insurance risk:

1. For each individual product line and the overall aggregate, the likelihood that the annual claim loss exceeds the risk tolerance limit should not exceed 5%.

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f3ila-2025s-q10-1.png)

across the product lines. The probability that the annual claim loss for at least one of the product lines exceeds the risk tolerance limit should remain less than 10%.

## Part a (1 point)

Calculate the value at risk (VaR) and the conditional tail expectation at 95% confidence level. Show all work. Please use the "F3 ILA 10.a" sheet in the Excel document to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

I assume that the goal of the question is to estimate the VaR and the TVaR at a level of 95 % for each of the products separately and for the whole

portfolio, assuming that the individual risks and the overall risk follow a normal distribution.

| Product 1 |  |  |  |  |
|---|---|---|---|---|
| mu | 17.78 | VaR | 34.67 | So the VaR is 34.67 and the TVaR 38.96 |
| sigma | 10.27 | TVaR | 38.96 |  |
| alpha | 0.95 |  |  |  |

| Product 2 |  |  |  |  |
|---|---|---|---|---|
| mu | 42.53 | VaR | 79.33 | So the VaR is 79.33 and the TVaR 88.67 |
| sigma | 22.37 | TVaR | 88.67 |  |
| alpha | 0.95 |  |  |  |

| Product 3 |  |  |  |  |
|---|---|---|---|---|
| mu | 50.76 | VaR | 82.95 | So the VaR is 82.95 and the TVaR 91.13 |
| sigma | 19.57 | TVaR | 91.13 |  |
| alpha | 0.95 |  |  |  |

| Product 4 |  |  |  |  |
|---|---|---|---|---|
| mu | 47.41 | VaR | 71.90 | So the VaR is 71.9 and the TVaR 78.12 |
| sigma | 14.89 | TVaR | 78.12 |  |
| alpha | 0.95 |  |  |  |

| Total |  |  |  |  |
|---|---|---|---|---|
| mu | 158.48 | VaR | 184.93 | So the VaR is 184.93 and the TVaR 191.65 |
| sigma | 16.08 | TVaR | 191.65 |  |
| alpha | 0.95 |  |  |  |

> [!quote]- Original answer (French)
>
> Je suppose que le but de la question est d'estimer la VaR et la TVaR à un niveau de 95 % pour chacun des produits séparément et pour l'ensemble du
>
> portefeuille, et ce, en supposant que les risques individuels et que le risque global obéit à une loi normale.
>
> | Produit 1 |  |  |  |  |
> |---|---|---|---|---|
> | mu | 17.78 | VaR | 34.67 | Donc, la VaR est de 34.67 et la TVaR de 38.96 |
> | sigma | 10.27 | TVaR | 38.96 |  |
> | alpha | 0.95 |  |  |  |
>
> | Produit 2 |  |  |  |  |
> |---|---|---|---|---|
> | mu | 42.53 | VaR | 79.33 | Donc, la VaR est de 79.33 et la TVaR de 88.67 |
> | sigma | 22.37 | TVaR | 88.67 |  |
> | alpha | 0.95 |  |  |  |
>
> | Produit 3 |  |  |  |  |
> |---|---|---|---|---|
> | mu | 50.76 | VaR | 82.95 | Donc, la VaR est de 82.95 et la TVaR de 91.13 |
> | sigma | 19.57 | TVaR | 91.13 |  |
> | alpha | 0.95 |  |  |  |
>
> | Produit 4 |  |  |  |  |
> |---|---|---|---|---|
> | mu | 47.41 | VaR | 71.90 | Donc, la VaR est de 71.9 et la TVaR de 78.12 |
> | sigma | 14.89 | TVaR | 78.12 |  |
> | alpha | 0.95 |  |  |  |
>
> | Total |  |  |  |  |
> |---|---|---|---|---|
> | mu | 158.48 | VaR | 184.93 | Donc, la VaR est de 184.93 et la TVaR de 191.65 |
> | sigma | 16.08 | TVaR | 191.65 |  |
> | alpha | 0.95 |  |  |  |

## Part b (4.5 points)

Evaluate each product line and the overall total according to the two risk thresholds for insurance risk. Show all work, including any supporting calculations. Please use the "F3 ILA 10.b" sheet in the Excel document to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

1. The VaR(0.95) of the risk of each line and of the total calculated must not be higher than the risk tolerance.

| Product | 1 | 2 | 3 | 4 | total |
|---|---|---|---|---|---|
| VaR | 34.67 | 79.33 | 82.95 | 71.90 | 184.93 |
| Tolerance | 36.27 | 76.04 | 85.90 | 74.77 | 183.64 |

So the first threshold is met for products 1, 3 and 4, but it is not for product 2 and the total.

2. We start by evaluating the distribution function of the 4 products at the level of the risk tolerance

| Product | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Distribution | 0.9641004199 | 0.9329318649 | 0.9637213612 | 0.9669300845 |

Next, we use the Clayton copula to model the probability that all the risks are below their tolerance

theta · 2 · C · 0.854

The probability that at least one of the products exceeds the risk tolerance is equal to 1 minus the probability that all the products respect their risk tolerance

prob: 0.146

Since this probability is higher than 10 %, the second threshold is not met

> [!quote]- Original answer (French)
>
> 1. Il ne faut pas que la VaR(0.95) du risque de chaque branche et du total calculé soit supérieur à la tolérance au risque.
>
> | Produit | 1 | 2 | 3 | 4 | total |
> |---|---|---|---|---|---|
> | VaR | 34.67 | 79.33 | 82.95 | 71.90 | 184.93 |
> | Tolérance | 36.27 | 76.04 | 85.90 | 74.77 | 183.64 |
>
> Ainsi, le premier seuil est respecté pour les produits 1, 3 et 4, mais il ne l'est pas pour le produit 2 et le total.
>
> 2. On commence par évaluer la fonction de répartition des 4 produits au niveau de la tolérance au risque
>
> | Produit | 1 | 2 | 3 | 4 |
> |---|---|---|---|---|
> | Répartition | 0.9641004199 | 0.9329318649 | 0.9637213612 | 0.9669300845 |
>
> Ensuite, on utilise la copule de clayton pour modéliser la probabilité que tous les risques soient inférieurs à leur tolérance
>
> theta · 2 · C · 0.854
>
> La probabilité qu'au moins un des produits dépasse la tolérance au risque est égale à 1 moins la probabilité que tous les produits respectent leur tolérance au risque
>
> prob: 0.146
>
> Puisque cette probabilité est supérieure à 10 %, le deuxième seuil n'est pas respecté

## Part c (2.5 points)

Based on the results in part (b), recommend two solutions to adhere to the risk tolerance limit. Justify your answer. Please use the "F3 ILA 10.c" sheet in the Excel document to provide your answer.

### Explanation

No solutions deemed sufficient were available.
