---
id: "cia-f3ila-2025s-q4"
exam: "Exam F3ILA"
topic: "Risk Measure"
learning_objective: "Risk measurement and assessment"
difficulty: hard
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Risk+Measure
  - Concepts/Risk+Capital
  - Concepts/Economic+Capital
  - Concepts/Risk-Adjusted+Performance
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ila2
  content_hash: sha256:16ec0b142051741c96d6e0c9b6e664e0f3a34dab3b23d96eb9a80ecb05c48c39
  sources:
    - "CIA Exam F3ILA April 2025 paper, Q4, sha256:ccb39fc544c0db4b2ceba65dd765f9fab55dff260eac3b1fbb8101a706650fb5 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=F3ILA%20Exam.pdf"
    - "CIA April 2025 F3ILA sample solutions, Q4, sha256:1ae1c1fee3fa810d1b33c9e48528a6e4c339fb6ed80aa111807e8480b82d1a9e — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=April%202025%20F3ILA%20Sample%20Solutions.pdf"
    - "CIA F3ILA sample solutions workbook, tabs for Q4, sha256:708e69259ea179bbb7eae8b35af22b8367f71d26564ec9bfc13b8d39d0e5cf9f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=F3ILA%20Sample%20Solutions.xlsx"
    - "CIA F3ILA answer sheet workbook, sheet F3ILA 4.c (all 10,000 simulations), sha256:e30f4d9ea57fceba41dfd09abf33a8d118cefd6b6440334b63cb1f4e8301f4b3 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=715114&fid=715116#member=MemberID-F3ILA-Answer%20Sheet.xlsx"
  open_findings: 1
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

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - The answer allocates each product its stand-alone CTE. The three amounts add up to 5,307,621, more than the total of 4,792,016. The manager proposed the co-CTE method, which averages each product's loss over the 100 simulations with the largest total loss.
> - The co-CTE amounts are 1,956,964 for A, 2,126,316 for B and 708,736 for C. The returns on them are 11.11%, 15.60% and 13.49%. With a cost of capital of 12%, the economic value is -17,424 for A, 76,604 for B and 10,573 for C, so B and C both add value.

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
