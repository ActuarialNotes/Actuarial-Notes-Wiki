---
id: "cia-f1ila-2025s-q7"
exam: "Exam F1ILA"
topic: "Risk Adjustment for Non-Financial Risk"
learning_objective: "IFRS 17 financial reporting"
difficulty: medium
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Risk+Adjustment+for+Non-Financial+Risk
  - Concepts/Cost+of+Capital
  - Concepts/IFRS+17
points: 6
verification:
  status: in_review
  confidence: null
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:cdc8003c7aab3ed6e0177d7e4276a8f2aaeb46b5c0c707e61bea2e4bbda27fbd
  sources:
    - "CIA, FCIA Exam 1 – Individual Life and Annuities, June 2025 paper and participants' solutions, Q7, sha256:1331621db94a21ad63e3cc2c111f2d714397df42f6b092946669757980b99ef7 — https://www.cia-ica.ca/publications/226013e/"
    - "CIA, IFRS 17 Risk Adjustment for Non-Financial Risk for Life and Health Insurance Contracts (2024), sections 6.1, 6.3.2 and 6.4, sha256:ff7eca10050da6f740f7f06b29aa2e25513d41004ebd51d069c8d23b6ff98950 — https://www.cia-ica.ca/publications/224118e/"
    - "CIA, FCIA Exam 1 – Individual Life and Annuities syllabus, learning objectives, sha256:ff0543bc33cd8d299931b668b66d589ebd03f5bc7595fd11ce67173d4e1a9097 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=848063&fid=848064"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-f1ila/cia-f1ila-2025s-q7.md
---

EFG Life is currently preparing its IFRS 17 reports and disclosures for the fiscal year 2024. EFG Life is required to disclose its risk adjustment for non-financial risk and its corresponding confidence level. The confidence level for disclosure should be directly available from the risk adjustment calculation. Your manager proposes using the cost of capital approach and the quantile approach to calculate the risk adjustment and the confidence level.

You are given the following data and the projection of capital for the calculation:

- The weighted average cost of capital is 11%.
- The rate earned on surplus is 5%.
- The discount rate is 4%.

| Year | Capital |
|---|---|
| 1 | 418 |
| 2 | 473 |
| 3 | 512 |
| 4 | 417 |
| 5 | 367 |
| 6 | 288 |
| 7 | 239 |
| 8 | 198 |
| 9 | 165 |
| 10 | 137 |

## Part a (1 point)

Explain the advantage(s) and disadvantage(s) of using the cost of capital approach to calculate the risk adjustment. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

Advantages:

- Cost of capital is conceptually similar to the definition of RA
- Allows allocation of RA at a more granular level (same granularity that capital is calculated at)
- Relatively simple formulaic approach
- Can be consistent with practical approaches and pricing

Disadvantages:

- Complications may arise when using a capital model that calculates Total Asset Requirements (TAR). If RAis used in the calculation of Ct, then it could lead to circular calculations. For example, under LICAT, available capital subtracts out RA
- No link between confidence level of capital model and confidence level of corresponding RA. Capital models and RA are calibrated differently, so will have different confidence levels. For example, an economic capital model calibrated to cover risks at the 99th percentile over one year is conceptually different to an RA that covers a lifetime horizon.

## Part b (2 points)

Calculate the risk adjustment by using the cost of capital approach. Please use the "F1ILA Q7b" tab in the Excel sheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

| WACC | 11% |
|---|---|
| Earned rate | 5% |
| discount rate | 4% |

CoCt: 6%

Risk adjustment: 162.9

## Part c (1 point)

Your manager has used the Monte Carlo simulation method to project the future cash flows associated with non-financial risks. These cash flows have been aggregated for each scenario, and the distribution of the present value of future cash flows for non-financial risks has been calculated.

The results are shown in the table below:

| Scenario | PV(Future cash flows for non-financial risk) |
|---|---|
| 1 | 107.11 |
| 2 | 117.21 |
| 3 | 95.56 |
| 4 | 85.25 |
| ... | ... |
| 996 | 69.62 |
| 997 | 112.24 |
| 998 | 60.27 |
| 999 | 100.73 |
| 1000 | 90.11 |

Note that all the scenarios are included in tab "F1ILA Q7c."

Your manager plans to use the quantile approach to calculate the risk adjustment at conditional tail expectation at the 99% level (CTE(99%)) and develop its corresponding confidence level.

Calculate the risk adjustment at conditional tail expectation at the 99% level (CTE(99%)) by using the quantile approach. Compare the result to the result in part (b). Please use the "F1ILA Q7c" tab in the Excel sheet to provide your answer.

EFG Life is currently preparing its IFRS 17 reports and disclosures for the fiscal year 2024. EFG Life is required to disclose its risk adjustment for non-financial risk and its corresponding confidence level. The confidence level for disclosure should be directly available from the risk adjustment calculation. Your manager proposes using the cost of capital approach and the quantile approach to calculate the risk adjustment and the confidence level.  You are given the following data and the projection of capital for the calculation: -	The weighted average cost of capital is 11%. -	The rate earned on surplus is 5%. -	The discount rate is 4%.

| Scenario | PV(Future cash flows for non-financial risk) |
|---|---|
| 1 | 107.11 |
| 2 | 117.21 |
| 3 | 95.56 |
| 4 | 85.25 |
| 5 | 108.22 |
| 6 | 86.09 |
| 7 | 91.16 |
| 8 | 108.38 |
| 9 | 85 |
| 10 | 91.19 |
| 11 | 66.62 |
| 12 | 95.49 |
| 13 | 50.25 |
| 14 | 42.61 |
| 15 | 68.38 |
| 16 | 117.04 |
| 17 | 87.08 |
| 18 | 110.07 |
| 19 | 125.02 |
| 20 | 61.1 |
| 21 | 93.99 |
| 22 | 57.35 |

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

| 1) Calculate the VaR at 99% |  |
|---|---|
| VaR 99% | 154.1021 |
| 2) Calculate the CTE 99% |  |
| 162.901 |  |
| RA | 162.901 |

The RA obtained with the quantile method is practically identical to the one obtained by the quantile method

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - 162.901 is the conditional tail expectation of the cash flows themselves. The risk adjustment is the excess over their mean of 95.82, which is 67.08.
> - The result is therefore well below the 162.9 of the cost of capital approach in part (b), and not practically identical to it.
> - The last sentence names the quantile method twice. Its comparison is with the cost of capital approach.

> [!quote]- Original answer (French)
>
> | 1) Calculer la VaR à 99% |  |
> |---|---|
> | VaR 99% | 154.1021 |
> | 2) Calculer ECU 99% |  |
> | 162.901 |  |
> | RA | 162.901 |
>
> Le RA obtenue avec la méthode des quantile est pratiquement identique à celui obtenu par la méthode des quantiles

## Part d (1 point)

Suggest which approach EFG Life should use. Justify your answer. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

I would opt for the quantile method, because the main advantage of quantile techniques is that they directly satisfy the IFRS 17 disclosure requirements on the confidence level corresponding to the RA.

> [!quote]- Original answer (French)
>
> J'opterais pour la méthode des quantiles car le principal avantage des techniques des quantiles est qu'elles satisfont directement aux obligations de divulgation d'IFRS 17 concernant le niveau de confiance correspondant à l'AR.

## Part e (1 point)

Your manager decides to choose the risk adjustment suggested in part (d) and then allocates it to the granular (group) level.

Explain how to allocate the risk adjustment to the granular level under IFRS 17. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

No matter which of the 2 methods we choose, we can use the margin method to allocate the aggregate RA to the level of groups of contracts. The margins will be calibrated to obtain the aggregate RA. The margin approach applies "margins" to the best estimate assumptions. We could also allocate the RA using other allocation mechanisms, such as allocation proportional to principal component analysis to assign weights to the main risk factors.

> [!quote]- Original answer (French)
>
> Peut importe quelle méthode on choisit entre les 2, on peut utiliser la méthode des marges pour répartir le RA agrégé au niveau des groupes de contrats. Les marges vont être calibrées pour obtenir le RA agrégé. l'approche par marge applique des "marges" aux hypothèses de meilleures estimations. On pourrait également répartir les RA en utilisant d'autres mécanisme d'allocation comme la répartition proportionnelle à l'analyse en composantes principales pour attribuer des poids aux principaux facteurs de risque.
