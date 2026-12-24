---
id: "cia-f3ila-2025s-q5"
exam: "Exam F3ILA"
topic: "Extreme Value Theory"
learning_objective: "Economic capital modelling and aggregation of risks"
difficulty: hard
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Extreme+Value+Theory
  - Concepts/Economic+Capital
  - Concepts/Risk+Measure
  - Concepts/Parameter+Risk
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ila
  content_hash: sha256:e87850f1c91c436d3189ef2c5ef782f4173002d6a009d32986e03d7241bd0264
  sources:
    - "CIA, F3ILA Exam (April 2025), question 5, sha256:ccb39fc544c0db4b2ceba65dd765f9fab55dff260eac3b1fbb8101a706650fb5 (CIA paper archive sha256:917fffafc17fb55c7b3048af239b20fe557064252cb5500047f9f44035966577) — https://www.cia-ica.ca/publications/226019e/"
    - "CIA, April 2025 F3ILA Sample Solutions, question 5, sha256:1ae1c1fee3fa810d1b33c9e48528a6e4c339fb6ed80aa111807e8480b82d1a9e (CIA paper archive sha256:917fffafc17fb55c7b3048af239b20fe557064252cb5500047f9f44035966577) — https://www.cia-ica.ca/publications/226019e/"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ila/cia-f3ila-2025s-q5.md
---

KLM Life (KLM) is a Canadian life insurance company offering a wide range of life insurance and annuity products. One of the annuity products KLM offers is a variable annuity with a guaranteed lifetime withdrawal benefit rider. This rider ensures policyholders can withdraw a fixed percentage of their income base each year for the entirety of their lives, irrespective of market conditions or their lifespan. These annuities are particularly attractive to high-net-worth individuals seeking stable income throughout retirement. KLM has experienced considerable growth in its variable annuity portfolio, with more than \$26 billion in total assets under management.

As the portfolio of variable annuity contracts grows, KLM has become increasingly concerned about the financial implications of extreme longevity. In particular, KLM is concerned about the case that a higher-than-expected number of policyholders might live well beyond average life expectancy, resulting in a significant and prolonged financial drain on KLM's reserves. This uncertainty is further exacerbated because the interest rates are in a decreasing trend, which has made it more challenging for KLM to generate returns on the assets supporting the annuity payouts.

To better understand the tail behaviour in the loss distribution, the senior management asks you to develop an extreme value model to quantify this extreme risk exposure and estimate the economic capital needed to cover these extreme losses. The economic capital is defined as the conditional tail expectation (CTE) at a 99% confidence level.

You have gathered 1,000 data points on loss amounts, which have been sorted in order. The table provided highlights the largest 50 losses, measured in millions.

| Order | Loss | Order | Loss | Order | Loss | Order | Loss | Order | Loss |
|---|---|---|---|---|---|---|---|---|---|
| 951 | 14.66 | 961 | 15.30 | 971 | 15.96 | 981 | 16.81 | 991 | 18.00 |
| 952 | 14.77 | 962 | 15.38 | 972 | 16.03 | 982 | 16.82 | 992 | 18.01 |
| 953 | 14.78 | 963 | 15.43 | 973 | 16.05 | 983 | 16.85 | 993 | 18.16 |
| 954 | 14.83 | 964 | 15.46 | 974 | 16.06 | 984 | 16.91 | 994 | 18.33 |
| 955 | 14.84 | 965 | 15.48 | 975 | 16.08 | 985 | 17.25 | 995 | 18.69 |
| 956 | 15.01 | 966 | 15.49 | 976 | 16.17 | 986 | 17.43 | 996 | 19.50 |
| 957 | 15.12 | 967 | 15.53 | 977 | 16.29 | 987 | 17.48 | 997 | 20.51 |
| 958 | 15.16 | 968 | 15.58 | 978 | 16.44 | 988 | 17.57 | 998 | 22.19 |
| 959 | 15.16 | 969 | 15.70 | 979 | 16.58 | 989 | 17.65 | 999 | 24.28 |
| 960 | 15.20 | 970 | 15.89 | 980 | 16.65 | 990 | 17.79 | 1000 | 27.27 |

You explain to your associate that the generalized Pareto distribution (GPD) will be used to model only the excess claims that exceed a defined threshold. Using the dataset, your associate estimates the threshold (d) for extreme claims at 19 million, considering all claims exceeding this threshold as extreme. After applying the GPD to this subset of claims, your associate estimates the shape parameter to be -0.60 and the scale parameter to be 0.76.

## Part a (2.25 points)

Evaluate your associate's parameter setting. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

The estimated scale parameter is -0.6. This means that the distribution is a generalized beta distribution that is bounded on the left and on the right. Since we are interested in the extreme risk posed by the annuities, a distribution bounded on the right does not seem the best choice. The parameter should be reviewed so that it is greater than 0.

The parameter d, for its part, is the bound above which we can model the distribution with a generalized Pareto. Comparing the bound of 19 M\$ with the simulations carried out, it seems extreme enough for the Pareto distribution to be properly applied. Indeed, we have to go to simulation 996 of the 1000 to exceed the bound.

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - The -0.60 is the shape parameter, not the scale parameter.
> - The answer accepts a threshold of 19 million. Only 5 of the 1,000 losses are above it, which is too few to estimate two parameters well.

> [!quote]- Original answer (French)
>
> Le paramètre d'échelle estimé est de -0.6. Cela signifie que la distribution est une distribution bêta gé- néralisée qui est bornée à gauche et à droite. Puisque l'on s'intéresse au risque extrême posé par les rentes, une distribution bornée à droite ne semble pas le meilleur choix. Il faudrait revoir le paramètre pour qu'il soit supérieur à 0.
>
> Le paramètre d est pour sa part la borne à partir de laquelle on peut modéliser la distribution avec une pareto généralisée. En comparant la borne de 19 M\$ avec les simulations réalisées, celle-ci semble suf-fisament extrême pour que la distribution pareto soit bien appliquée. En effet, il faut aller à la 996 simu-lations sur les 1000 pour dépasser la borne.

## Part b (2.25 points)

Explain how the threshold affects the CTE estimate. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

The choice of threshold is very important, because it will have an impact on the results. If the chosen threshold is too low, we risk including observations that are not extreme enough. If the threshold is too high, we will have fewer observations to fit the distribution, which may affect the estimation error of the shape and scale parameters.

> [!quote]- Original answer (French)
>
> Le choix du seuil est très important, car il aura de l'impact sur les résultats. Si le seuil choisi est trop bas on risque d'inclure des observations pas assez extrêmes. Si le seuil est trop élevé on aura moins d'observations pour faire le fit de la distribution, ce qui risque d'impacter sur l'erreur d'estimation des paramètres de forme et d'échelle.

## Part c (3.5 points)

In a revision, you adjust the parameters as follows: the threshold (d) is modified to 17 million, the shape parameter is set to 0.91, and the scale parameter remains at 0.76.

Use the GPD to calculate the economic capital. Show all work. Please use the "F3 ILA 5.c" sheet in the Excel document to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

To calculate the economic capital, we can take the following formula:

The calculations are therefore as follows for the CTE at a level of 99%

| Sx(d) | 0.016 | VaR | 17.44575333 |
|---|---|---|---|
| epsilon | 0.91 | TVaR | 30.39725921 |
| beta | 0.76 |  |  |
| d | 17 |  |  |
| alpha | 0.99 |  |  |

For information, the value of the survival function is obtained by taking the number of values above 17 divided by the total number

of observations (16/1000 = 0.016).

The CTE(99) is therefore 30.4 M\$.

> [!quote]- Original answer (French)
>
> Pour calculer le capital économique, on peut prendre la formule suivante :
>
> Les calculs sont donc les suivants pour l'Ecu à un niveau de 99%
>
> | Sx(d) | 0.016 | VaR | 17.44575333 |
> |---|---|---|---|
> | epsilon | 0.91 | TVaR | 30.39725921 |
> | bêta | 0.76 |  |  |
> | d | 17 |  |  |
> | alpha | 0.99 |  |  |
>
> À titre informatif, la valeur de la fonction de survie est obtenu en faisant le nombre de valeurs supérieures à 17 divisé par le nombre total
>
> d'observations (16/1000 = 0.016).
>
> L'ECU(99) est donc de 30.4 M\$.
