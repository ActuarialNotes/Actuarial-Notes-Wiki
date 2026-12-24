---
id: "cia-f3ila-2025s-q4"
exam: "Exam F3ILA"
topic: "Tail Value at Risk"
learning_objective: "Risk measurement and assessment"
difficulty: hard
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Tail+Value+at+Risk
  - Concepts/Value+at+Risk
  - Concepts/Capital+Allocation
  - Concepts/Economic+Capital
  - Concepts/Risk-Adjusted+Performance
points: 7
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:27d83affef28365b343dbdd7415f95b52d78bf4df4136f49bae6d52bb3120482
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ila/cia-f3ila-2025s-q4.md
---

Your manager has a scheduled meeting with the chief actuary tomorrow to discuss the profitability of three specific product lines within EFG Life. As part of the preparation for this meeting, you use the internal model provided by the modelling team to analyze these product lines. In order to estimate profitability, your team is focusing on how to allocate the total economic capital across the three product lines and calculate their respective risk-adjusted returns on capital (RAROCs).

To conduct this analysis, you have generated 10,000 simulations of annual claim losses for each of these three product lines using the internal model. The results from these simulations, along with the totals, are summarized in the following table.

| Simulation | Product A | Product B | Product C | Total |
|---|---|---|---|---|
| 1 | 6 | 49 | 55 | 110 |
| 2 | 11 | 229 | 4 | 244 |
| 3 | 18 | 5,881 | 1,111 | 7,010 |
| 4 | 24 | 1,152 | 230 | 1,406 |
| 5 | 26 | 1,272 | 737 | 2,035 |
| ... | ... | ... | ... | ... |
| 9,996 | 4,529,375 | 644,703 | 460,861 | 5,634,939 |
| 9,997 | 4,902,866 | 3,787,704 | 1,103,804 | 9,794,374 |
| 9,998 | 5,191,703 | 2,969,754 | 720,107 | 8,881,564 |
| 9,999 | 5,815,001 | 1,713,425 | 1,053,352 | 8,581,778 |
| 10,000 | 7,559,340 | 13,767,116 | 7,683,707 | 29,010,163 |

Note: All the numbers are available in the spreadsheet.

Currently, EFG Life sets its total economic capital based on the value at risk (VaR) of the annual loss at a 99% confidence level. The company uses the co-VaR allocation method to allocate the total economic capital to the individual products and then calculates the corresponding RAROCs to assess the profitability of each product line.

For tomorrow's meeting, your manager is planning to propose two key changes: (1) replacing the VaR with the conditional tail expectation (CTE) of the annual loss at a 99% confidence level as the risk metric for determining the total economic capital and (2) adopting the co-CTE allocation method for allocating the total economic capital to the products. Your manager has requested that you calculate the following figures to support these proposed adjustments.

| | Product A | Product B | Product C | Total |
|---|---|---|---|---|
| Risk-adjusted profit | 217,412 | 331,762 | 95,621 | 644,795 |
| VaR(99.0%) | | | | |
| VaR(99.5%) | | | | |
| CTE(99.0%) | | | | |
| CTE(99.5%) | | | | |
| $\mathrm{RAROC}_{VaR(99.0\%)}$ | | | | |
| $\mathrm{RAROC}_{VaR(99.5\%)}$ | | | | |
| $\mathrm{RAROC}_{CTE(99.0\%)}$ | | | | |
| $\mathrm{RAROC}_{CTE(99.5\%)}$ | | | | |

F3ILA Question 4 (7 points)

| Simulation | A | B | C | Total |
|---|---|---|---|---|
| 1 | 6 | 49 | 55 | 110 |
| 2 | 11 | 229 | 4 | 244 |
| 3 | 18 | 5881 | 1111 | 7010 |
| 4 | 24 | 1152 | 230 | 1406 |
| 5 | 26 | 1272 | 737 | 2035 |
| 6 | 26 | 13075 | 1457 | 14558 |
| 7 | 30 | 2685 | 2192 | 4907 |
| 8 | 31 | 15799 | 473 | 16303 |
| 9 | 39 | 2712 | 306 | 3057 |
| 10 | 50 | 8695 | 458 | 9203 |
| 11 | 54 | 528 | 814 | 1396 |
| 12 | 71 | 1013 | 112 | 1196 |
| 13 | 75 | 31 | 6 | 112 |
| 14 | 82 | 99 | 28 | 209 |
| 15 | 87 | 104 | 36 | 227 |
| 16 | 92 | 1 | 0 | 93 |
| 17 | 96 | 5 | 0 | 101 |
| 18 | 106 | 54795 | 9336 | 64237 |
| 19 | 117 | 134326 | 127766 | 262209 |
| 20 | 121 | 219 | 146 | 486 |
| 21 | 124 | 6729 | 1369 | 8222 |
| 22 | 128 | 199 | 33 | 360 |
| 23 | 128 | 6523 | 1093 | 7744 |
| 24 | 133 | 125 | 5 | 263 |
| 25 | 133 | 267 | 4 | 404 |
| 26 | 139 | 18713 | 4317 | 23169 |
| 27 | 140 | 1682 | 246 | 2068 |
| 28 | 145 | 18246 | 6577 | 24968 |
| 29 | 149 | 11244 | 128 | 11521 |
| 30 | 153 | 6697 | 1795 | 8645 |
| 31 | 161 | 126 | 29 | 316 |

|  | Product A | Product B | Product C | Total |
|---|---|---|---|---|
| Risk-adjusted profit | 217,412 | 331,762 | 95,621 | 644,795 |
| VaR(99.0%) |  |  |  |  |
| VaR(99.5%) |  |  |  |  |
| CTE(99.0%) |  |  |  |  |
| CTE(99.5%) |  |  |  |  |
| RAROCVaR(99.0%) |  |  |  |  |
| RAROCVaR(99.5%) |  |  |  |  |
| RAROCCTE(99.0%) |  |  |  |  |
| RAROCCTE(99.5%) |  |  |  |  |

## Part a (4.5 points)

Calculate the numbers in the table and analyze the results. Please use the "F3 ILA 4.a" sheet in the Excel document to provide your answer.

### Explanation

No solutions deemed sufficient were available.

## Part b (1.25 points)

Based on your calculations in part (a), recommend which risk metric and which allocation method EFG Life should use. Justify your answer. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

I recommend using the TVaR and the co-TVaR allocation method. The TVaR is a better risk measure because it takes into account the losses above the given percentile (e.g. 99th percentile), whereas the VaR gives only the maximum loss at a given probability. Also, the TVaR meets all the criteria for risk measures. The co-TVaR allocation method should therefore be used with this risk measure. This allocation method gives good results and satisfies all the criteria for allocation measures, unlike the co-VaR allocation, which does not satisfy the no undercut (so it can give less coherent results).

> [!quote]- Original answer (French)
>
> Je recommande d'utiliser la TVaR et la méthode d'alloc co-TVaR. La TVaR est une meilleure mesure de risque car elle prend en compte les perte au dessus du centile donnée (ex. 99e centile) alors que la VaR donne seulement la perte maximale selon une probabilité donnée. Aussi, la TVaR rencontre tous les critères des mesures de risque. Il faut donc utilisé la méthode d'alloc co-TVaR avec cette mesure de risque. Cette méthode d'alloc donne de bons résultats et satisfait tous les critères des mesures d'alloc contrairement à l'alloc co-VaR qui ne satisfait pas le no undercut (peut donc donner des résultats moins cohérents).

## Part c (1.25 points)

Suppose the weighted average cost of capital is 12%. Use your manager's proposal and determine which product lines generate positive economic value. Explain your answer. Please use the "F3 ILA 4.c" sheet in the Excel document to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

|  | Product A | Product B | Product C | Total |
|---|---|---|---|---|
| Risk-adjusted profit | 217412 | 331762 | 95621 | 644795 |
| CTE(99,0 %) | 2147701.98 | 2330084.33 | 829835.05 | 4792015.76 |
| RAROCCTE(99,0 %) | 10.12% | 14.24% | 11.52% | 13.46% |

| allocated capital | 2,147,702 | 2,330,084 | 829,835 |
|---|---|---|---|
| average cost of capital | 12% | 12% | 12% |
| EVA | -40,312 | 52,152 | -3,959 |

Line B is the only one that generates positive economic value.

> [!quote]- Original answer (French)
>
> |  | Produit A | Produit B | Produit C | Total |
> |---|---|---|---|---|
> | Bénéfice ajusté en fonction du risque | 217412 | 331762 | 95621 | 644795 |
> | ECU(99,0 %) | 2147701.98 | 2330084.33 | 829835.05 | 4792015.76 |
> | Rendement du capital corrigé du risqueECU(99,0 %) | 10.12% | 14.24% | 11.52% | 13.46% |
>
> | capital alloué | 2,147,702 | 2,330,084 | 829,835 |
> |---|---|---|---|
> | coût moyen capital | 12% | 12% | 12% |
> | EVA | -40,312 | 52,152 | -3,959 |
>
> La branche B est la seule qui génère une valeur économique positive.
