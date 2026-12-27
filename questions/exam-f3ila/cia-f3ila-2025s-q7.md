---
id: "cia-f3ila-2025s-q7"
exam: "Exam F3ILA"
topic: "Asset-Liability Management"
learning_objective: "Asset/liability management"
difficulty: medium
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Asset-Liability+Management
  - Concepts/Asset+Allocation
  - Concepts/Risk+Appetite
points: 6
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ila
  content_hash: sha256:628d6795040f1160b0f02db8c59740cf8c0a0860b0cb5c475da707e49181274f
  sources:
    - "CIA, F3ILA Exam (April 2025), question 7, sha256:ccb39fc544c0db4b2ceba65dd765f9fab55dff260eac3b1fbb8101a706650fb5 (CIA paper archive sha256:917fffafc17fb55c7b3048af239b20fe557064252cb5500047f9f44035966577) — https://www.cia-ica.ca/publications/226019e/"
    - "CIA, April 2025 F3ILA Sample Solutions, question 7, sha256:1ae1c1fee3fa810d1b33c9e48528a6e4c339fb6ed80aa111807e8480b82d1a9e (CIA paper archive sha256:917fffafc17fb55c7b3048af239b20fe557064252cb5500047f9f44035966577) — https://www.cia-ica.ca/publications/226019e/"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ila/cia-f3ila-2025s-q7.md
---

ILA Life (ILA) manages a portfolio of universal life insurance policies, which include guaranteed death benefits. In view of market volatility and long-term financial stability, ILA would like to ensure that it can meet its liability obligations while effectively managing its asset portfolio to optimize both returns and risk.

Currently, ILA's investment strategy consists of a 98% allocation to a bond index and 2% to an equity index. This allocation, however, may not fully align with ILA's long-term needs. The senior management has asked you to help with evaluating and determining the optimal mix of these asset classes, using the asset-liability management approach. The goal is to ensure the asset portfolio is appropriately structured to meet future liabilities, while also achieving a balanced risk-return profile to support ILA's financial stability over time.

This table summarizes the details of the asset and liability portfolios:

| | Asset | Liability |
|---|---|---|
| Market value | 100,000,000 | 96,000,000 |
| Duration | 12 | 15 |

This table summarizes the details of the bond index and the equity index:

| | Bond index | Equity index |
|---|---|---|
| Expected return | 5.0% | 10.0% |
| Volatility | 8.0% | 20.0% |

Assumptions

- The risk-free rate is 2.5%.
- The correlation coefficient between bond index and equity index is 0.75.
- The bond index is used as a proxy to model the liability, where the index is levered to match liability duration.
- The duration of the bond index is 12.
- The risk appetite statement for the asset allocation is that the equity allocation should not be more than 7% of the total asset portfolio.

## Part a (1 point)

Calculate the percentage of equity allocation that minimizes the surplus risk given the current portion of assets and liabilities. Please use the "F3 ILA 7.a" sheet in the Excel document to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

To obtain the percentage of equity that minimizes the surplus risk, we can use the following formula:

| So we have |  |  |  |
|---|---|---|---|
| beta | 1.25 | proportion | 0.05 |
| liability | 96,000,000 |  |  |
| asset | 100,000,000 |  |  |
| bond vol | 8.00% |  |  |
| correlation | 0.75 |  |  |
| equity vol | 20.00% |  |  |

The beta is obtained by dividing the duration of the liability by that of the bond index.

The percentage of equity should therefore be 5 %.

> [!quote]- Original answer (French)
>
> Pour obtenir le pourcentage d'actions qui réduit le risque lié à l'excédent, on peut utiliser la formule suivante :
>
> | Ainsi, on a |  |  |  |
> |---|---|---|---|
> | bêta | 1.25 | proportion | 0.05 |
> | passif | 96,000,000 |  |  |
> | actif | 100,000,000 |  |  |
> | vol obligation | 8.00% |  |  |
> | corrélation | 0.75 |  |  |
> | vol équité | 20.00% |  |  |
>
> Le bêta est obtenu en divisant la durée du passif par celle de l'indice obligataire.
>
> Le pourcentage d'actions devrait donc être de 5 %.

## Part b (2.5 points)

Recommend the minimum percentage of equity allocation needed if the goal is to estimate the right mix of asset classes to prevent the surplus from shrinking. Provide calculations where necessary. Show all your work. Please use the "F3 ILA 7.b" sheet in the Excel document to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

To determine the percentage for equities, we can use the following formula

| bond return | 5.00% | proportion | 0.08 |
|---|---|---|---|
| beta | 1.25 |  |  |
| liability | 96,000,000 |  |  |
| asset | 100,000,000 |  |  |
| rf | 0.025 |  |  |
| equity return | 10.00% |  |  |

The beta is obtained by dividing the duration of the liability by that of the bond index.

So, to prevent a decrease in the surplus, a minimum proportion of 8 % must be kept in equities.

However, we note that this percentage is higher than the one stated in the risk appetite, so the maximum allowed of 7 % should be used.

> [!quote]- Original answer (French)
>
> Pour déterminer le pourcentage pour les actions, on peut utiliser la formule suivante
>
> | rendement oblig | 5.00% | proportion | 0.08 |
> |---|---|---|---|
> | bêta | 1.25 |  |  |
> | passif | 96,000,000 |  |  |
> | actif | 100,000,000 |  |  |
> | rf | 0.025 |  |  |
> | rendement équité | 10.00% |  |  |
>
> Le bêta est obtenu en divisant la durée du passif par celle de l'indice obligataire.
>
> Ainsi, pour prévenir une diminution de l'excédent, il faut conserver une proportion minimale dans les actions de 8 %.
>
> Cependant, on constate que ce pourcentage est supérieur à celui énoncé dans la propension à prendre des risques, il faudrait donc utiliser le maximum admissible de 7 %.

## Part c (2.5 points)

Your associate has the following comments:

#1: The current interest rate is relatively high, but it is anticipated to decline over the next year. As a result, ILA Life should consider increasing its bond allocation, as bond prices tend to rise when interest rates fall.

#2: The asset-only approach is straightforward to implement. By focusing on optimizing asset return, ILA Life can achieve the highest possible asset growth.

Evaluate your associate's comments, including any supporting calculations. Please use the "F3 ILA 7.c" sheet in the Excel document to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote partly in French; their answer as the CIA published it is below.*

1st comment: Although it is true that bond prices tend to rise when interest rates fall, increasing bond allocation is not necessarily the proper response. The first step would be to look at the duration of assets and liabilities, as this will dictate how the interest rate drop will impact ILA Life. If the duration of assets is higher than that of liabilities, it is likely that ILA Life will benefit from the interest rate drop with their current allocation. Otherwise, it may indeed be preferable to increase the bond allocation position, although this will also depend on the correlation of bonds and equity, as it is generally not preferable to lose all diversification effects of having both types of asset

No 2

It is true that an approach focused only on the assets is simple to carry out. However, it is not recommended, because the goal is to match the assets and the liabilities well. By focusing only on the return on the assets, we don't take into account the risks tied to the liabilities, and we don't make sure that the assets will be able to cover the liabilities to meet our future obligations, in normal times as in a crisis.

> [!quote]- Original answer (French)
>
> 1st comment: Although it is true that bond prices tend to rise when interest rates fall, increasing bond allocation is not necessarily the proper response. The first step would be to look at the duration of assets and liabilities, as this will dictate how the interest rate drop will impact ILA Life. If the duration of assets is higher than that of liabilities, it is likely that ILA Life will benefit from the interest rate drop with their current allocation. Otherwise, it may indeed be preferable to increase the bond allocation position, although this will also depend on the correlation of bonds and equity, as it is generally not preferable to lose all diversification effects of having both types of asset
>
> No 2
>
> C'est vrai qu'une apporche axée seulement sur les actis est simple à exécuter. Par contre, ce n'est pas recommander car le but est de bien apparié les actifs et les passifs. En focalisant seulement sur le rendement des actifs, on ne prend en compte les risques liés aux passifs et on ne s'assure pas que les actifs vont être en mesure de couvrir les passifs pour rencontrer nos obligations futures en période normale comme de crise.
