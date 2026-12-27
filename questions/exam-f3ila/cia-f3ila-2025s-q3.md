---
id: "cia-f3ila-2025s-q3"
exam: "Exam F3ILA"
topic: "Risk Capital"
learning_objective: "Capital management"
difficulty: hard
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Risk+Capital
  - Concepts/Economic+Capital
  - Concepts/Risk-Adjusted+Performance
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ila
  content_hash: sha256:11826ae0f9ffd6bec8b72e1aa4b045201c57fcc92033d4a287591255bf78fb74
  sources:
    - "CIA, F3ILA Exam (April 2025), question 3, sha256:ccb39fc544c0db4b2ceba65dd765f9fab55dff260eac3b1fbb8101a706650fb5 (CIA paper archive sha256:917fffafc17fb55c7b3048af239b20fe557064252cb5500047f9f44035966577) — https://www.cia-ica.ca/publications/226019e/"
    - "CIA, April 2025 F3ILA Sample Solutions, question 3, sha256:1ae1c1fee3fa810d1b33c9e48528a6e4c339fb6ed80aa111807e8480b82d1a9e (CIA paper archive sha256:917fffafc17fb55c7b3048af239b20fe557064252cb5500047f9f44035966577) — https://www.cia-ica.ca/publications/226019e/"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ila/cia-f3ila-2025s-q3.md
---

ILA Life launched three distinct whole life insurance products in the market this year: Whole Life (Essential), Whole Life (Flexible) and Whole Life (Premium). Each of these products has been tailored to meet the diverse needs of customers from different financial backgrounds and income levels.

Whole Life (Essential) offers an accessible entry point for customers with its streamlined underwriting process and competitive pricing. This product is ideal for individuals seeking straightforward coverage with the best possible rates.

Whole Life (Flexible) provides a range of underwriting tiers, offering flexibility in pricing to accommodate customers with varying health profiles and risk factors. This option gives consumers the opportunity to select from different rates based on their individual circumstances, making it a versatile choice for many.

Whole Life (Premium) is aimed at customers seeking the highest level of coverage, particularly those purchasing larger policy sizes. It offers the most favourable rates for individuals who require substantial life insurance protection, delivering top-tier benefits and pricing for high-value policies.

The modelling team at ILA Life has conducted a comprehensive analysis of each product's economic capital and the present value of profits (PV(Profits)). To assess the risk exposure associated with each product, the modelling team set the economic capital as conditional tail expectation at a 99% confidence level. The following table summarizes the findings from these assessments.

| Whole Life (product line) | Economic capital | PV(Profits) |
|---|---|---|
| Essential | 239.1 | 25.6 |
| Flexible | 364.4 | 38.9 |
| Premium | 146.5 | 15.5 |

Using the covariance method to aggregate the economic capitals across the products, the modelling team summarizes the results as follows:

| | Economic capital |
|---|---|
| Essential + Flexible | 482.2 |
| Essential + Premium | 296.7 |
| Flexible + Premium | 428.1 |
| Essential + Flexible + Premium | 632.0 |

Based on this data, your associate has calculated the corresponding risk-adjusted return on capital (RAROC) for each product under the stand-alone allocation method and the proportional allocation method. The results are presented as follows:

| Whole Life (product line) | RAROC (stand-alone allocation method) | RAROC (proportional allocation method) |
|---|---|---|
| Essential | 12.71% | 10.71% |
| Flexible | 12.67% | 10.68% |
| Premium | 12.56% | 10.58% |

Before submitting the results to your manager, you find an inconsistency in your associate's calculation.

## Part a (3.5 points)

Recalculate the RAROCs and identify what went wrong. Please use the "F3 ILA 3.a" sheet in the Excel document to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

Proportional allocation method (economic capital allocated to each product):

| Whole Life | Economic capital (proportional allocation) |
|---|---|
| (product line) |  |
| Essential | \$201.48 |
| Flexible | \$307.07 |
| Premium | \$123.45 |

| Recalculated table of RAROC: |  |  |  |
|---|---|---|---|
|  | Whole Life | RAROC | RAROC |
|  | (product line) | (stand-alone allocation method) | (proportional allocation method) |
|  | Essential | 10.71% | 12.71% |
|  | Flexible | 10.68% | 12.67% |
|  | Premium | 10.58% | 12.56% |

The results were reversed in the original table provided, the RAROCs with the stand-alone allocation were provided in the column for the RAROCs with proportional allocation, and vice-versa.

## Part b (4.5 points)

After correcting the error, you meet with your manager to discuss the results. Your manager comments, "The profitability across product lines seems to be nearly identical under the two allocation methods. I expect we will see similar outcomes under the discrete marginal allocation method and the Shapley allocation method. Since the choice of allocation method will impact the RAROCs, we need to be cautious in our selection. Our goal is to choose an allocation method that appropriately allocates the diversification benefits. Once you have calculated the RAROCs for the other two allocation methods, let's compare the results and I would like you to provide a recommendation on which method we should proceed with."

Calculate the RAROCs under the discrete marginal allocation method and the Shapley allocation method. Recommend which allocation method your manager should use. Justify your answer. Please use the "F3 ILA 3.b" sheet in the Excel document to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

Discrete marginal allocation method:

*I am assuming the order for the discrete marginal allocation method is: Essential, Flexible, Premium.

| Whole Life | Economic capital | RAROC |
|---|---|---|
| (product line) | Discrete marginal allocation |  |
| Essential | 239.1 | 10.71% |
| Flexible | 243.1 | 16.00% |
| Premium | 149.8 | 10.35% |
| Total | 632 | 12.66% |

Shapley allocation method:

| Whole Life | Economic capital | Economic capital | Economic capital | Economic capital | Economic capital | Economic capital | Economic capital | RAROC |
|---|---|---|---|---|---|---|---|---|
| (product line) | ORDER: Essential, Flexible, Premium | ORDER: Essential, Premium, Flexible | ORDER: Flexible, Essential, Premium | ORDER: Flexible, Premium, Essential | ORDER: Premium, Essential, Flexible | ORDER: Premium, Flexible, Essential | Shapley allocation method (mean of all allocations from all orderings) |  |
| Essential | 239.1 | 239.1 | 117.8 | 203.9 | 150.2 | 203.9 | 192.3333333 | 13.31% |
| Flexible | 243.1 | 335.3 | 364.4 | 364.4 | 335.3 | 281.6 | 320.6833333 | 12.13% |
| Premium | 149.8 | 57.6 | 149.8 | 63.7 | 146.5 | 146.5 | 118.9833333 | 13.03% |
| Total | 632 | 632 | 632 | 632 | 632 | 632 | 632 | 12.66% |

I recommend using the Shapley method for the allocation. The discrete marginal method depends on the unit we start with (I used essential here, but the RAROC results would have been different otherwise), so I do not recommend it. Since we have only 3 units, this allocation, more complex than the discrete marginal, is still simple to carry out. It gives more coherent results, because it meets 3 of the 4 allocation criteria. In short, the Shapley allocation allocates the capital better according to the risk of each unit, which is ultimately what we want when allocating capital.

Also, the proportional allocation does not reflect the diversification between the product lines. The stand-alone allocation assumes that each line is distinct, which does not represent reality. In short, these 2 methods are not ideal.

> [!quote]- Original answer (French)
>
> Discrete marginal allocation method:
>
> *I am assuming the order for the discrete marginal allocation method is: Essential, Flexible, Premium.
>
> | Whole Life | Economic capital | RAROC |
> |---|---|---|
> | (product line) | Discrete marginal allocation |  |
> | Essential | 239.1 | 10.71% |
> | Flexible | 243.1 | 16.00% |
> | Premium | 149.8 | 10.35% |
> | Total | 632 | 12.66% |
>
> Shapley allocation method:
>
> | Whole Life | Economic capital | Economic capital | Economic capital | Economic capital | Economic capital | Economic capital | Economic capital | RAROC |
> |---|---|---|---|---|---|---|---|---|
> | (product line) | ORDER: Essential, Flexible, Premium | ORDER: Essential, Premium, Flexible | ORDER: Flexible, Essential, Premium | ORDER: Flexible, Premium, Essential | ORDER: Premium, Essential, Flexible | ORDER: Premium, Flexible, Essential | Shapley allocation method (mean of all allocations from all orderings) |  |
> | Essential | 239.1 | 239.1 | 117.8 | 203.9 | 150.2 | 203.9 | 192.3333333 | 13.31% |
> | Flexible | 243.1 | 335.3 | 364.4 | 364.4 | 335.3 | 281.6 | 320.6833333 | 12.13% |
> | Premium | 149.8 | 57.6 | 149.8 | 63.7 | 146.5 | 146.5 | 118.9833333 | 13.03% |
> | Total | 632 | 632 | 632 | 632 | 632 | 632 | 632 | 12.66% |
>
> Je recommande d'utiliser la méthode Shapley pour la répartition. La méthode marginale discrète dépend de l'unité avec laquelle on débute (j'ai utilisé essentiel ici, mais les résultats des RAROC auraient été différents sinon) donc je ne la recommande pas. Puisqu'on a que 3 unités, cette allocation plus com-plexe que la marginale discrète est quand même simple à effectuer. Elle donne des résultats plus cohé- rents, car elle répond à 3 des 4 critères d'alloc. Bref, l'alloc Shapley permet de mieux allouer le capital en fonction du risque de chaque unité, ce qui est ultimement souhaité lorsqu'on alloue le capital.
>
> Aussi, l'alloc proportionnelle ne reflète par la diversification entre les branches de produits. L'alloc auto-nome assume que chaque branche est distincte ce qui ne représente pas la réalité. Bref, ces 2 mé- thodes ne sont pas idéales.
