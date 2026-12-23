---
id: "cia-f3pc-2025s-q10"
exam: "Exam F3PC"
topic: "Model Validation"
learning_objective: "Risk measurement and assessment"
difficulty: hard
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Model+Validation
  - Concepts/Economic+Capital+Model
  - Concepts/Model+Risk
  - Concepts/Catastrophe+Risk
points: 8
verification:
  status: in_review
  confidence: null
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-cia
  content_hash: sha256:af5b8d7fee5517f424c13ea180decace0063ce99866866ed92b9dcd80ff421d6
  sources:
    - "CIA Exam F3PC April 2025 paper, Q10, pp. 15-16, sha256:a053b7f9f5957bda1ad3e15fe10f0a8b56d9311e85ad8a2eee275bbc177cd768 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=April%202025%20F3PC%20Exam.pdf"
    - "CIA Exam F3PC April 2025 sample solutions, Q10, sha256:1573658ee964da66c94bd5928adc25d04444be98eb3ff215a2e7fec73269e39f — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=April%202025%20F3PC%20Sample%20Solutions.pdf"
    - "CIA Exam F3PC April 2025 sample solutions workbook, Q10 tabs, sha256:3daabf4f3564277062242994d3a47319183838bcd0e67123af7cd50f84a8a7fb — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=741299&fid=741308#member=F3PC%20Sample%20Solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3pc/cia-f3pc-2025s-q10.md
---

You are an actuary working in the risk team for Coast Guard Insurance Company (CGIC), which writes property and marine business in coastal areas. CGIC relies on its economic capital model (ECM) for its own risk and solvency assessment (ORSA), specifically to determine its own value of needed capital. The ECM team is responsible for the parameterization and running of the ECM each year.

For the upcoming fiscal year, the risk team, which is independent of the ECM team, will conduct model validation of the ECM for two components of insurance risk: reserve risk and catastrophe (CAT) risk. The plan is for the risk team to validate the ECM's underwriting risk exclusive of CAT risk next year.

CGIC's risk appetite statement, which is approved by the board of directors, articulates the expectation that economic capital for insurance risk is based on VaR(99%) of its aggregate loss distribution.

As you begin the ECM validation exercise, you observe the following:

- CGIC experienced a significant increase in the number of large CAT property claims in recent years, mostly attributable to hurricanes and other climate-related events.

- The ECM includes large CAT property claims in both reserve risk and CAT risk.

You hold separate meetings with the members of the ECM team responsible for reserve risk and those responsible for CAT risk to learn more about their modelling processes. The notes from these meetings are provided below.

**CGIC ECM team – reserve risk meeting**

- CGIC ECM team performs reserve risk modelling in-house.
- Include development triangles, which are used in the ECM, include all property claims including CAT claims.
- Believe that it is important to include CAT claims to reflect their unique development characteristics.
- The risks of large property claims (including CAT and non-CAT) are included in the calculations of reserving risk.
- view that separate CAT risk modelling for ECM purposes only captures events that are not included in historical data.

**CGIC ECM team – CAT risk meeting**

- CGIC ECM team primarily relies on the results from CAT risk modelling performed externally by the reinsurance broker using the vendor model.
- ECM team also considers a simplified CAT model built in-house.
- Believe that new CAT risks should be captured as part of CAT risk in the ECM as the claims meet CGIC's threshold of large losses and the losses occurred as a result of single CAT events.
- Disagree with the reserving team's belief that CAT risk modelling should only consider events not in historical data.

Due to the increased frequency of CAT claims, the ECM team decided to determine insurance risk capital at VaR(99.5%) instead of VaR(99%) as was the historical practice.

Although it was not mentioned during your meeting with those involved in the modelling work, you decide to conduct research on the third-party CAT model vendor, Tail Risk Analytics (TRA), and discover the following:

- TRA is a CAT modelling company headquartered in Bermuda.
- TRA operates a small office in Bermuda, and employees have the flexibility to work remotely from anywhere, including outside of Bermuda.

- According to TRA's website, it has a long-standing agreement with a consulting firm that regularly reviews and provides feedback on its proprietary models to enhance their quality. While this is public information, CGIC was not explicitly made aware of the relationship.

- TRA offers its clients access to its proprietary models on a read-only basis once every three years, starting from the third year after the beginning of the agreement, to conduct a full risk assessment of the models being used.

## Part a (3 points)

Draft a 300-word report documenting your model validation observations in the textbox in Brightspace. In your report:

**(i)** (1.5 points) Describe two concerns with the model's design and assumptions.

**(ii)** (1.5 points) Recommend two improvements to the model's design and assumptions.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

My first concern about the model is that catastrophe claims appear to be counted twice (once in catastrophe risk and once in reserve risk). This seems problematic to me because the total would reflect a situation worse than reality. I think it would be relevant for the two teams to take the time to determine which catastrophe claims will be used for which model.

Also, not including events that do not appear in the historical data is a problem because the modelling excludes real risks even if they have never occurred so far. The environment changes, so it is important to take emerging risks into account

> [!quote]- Original answer (French)
>
> Ma première préoccupation par rapport au modèle est que les réclamations de catastrophes semblent être comptées deux fois (une fois dans le risque de catastrophe et une fois dans le risque de réserve). Cela me semble problématique parce que le total reflèterait une situation pire que la réalité. Je pense qu'il serait pertinent que les deux équipes prennent le temps de déterminer les réclamations de catastrophes seront utilisées pour quel modèle.
>
> Aussi, le fait de ne pas inclure les événements ne figurant pas dans les données historiques est un problème parce que la modélisation exclut des risques réels même s'ils ne se sont jamais produits jusqu'à présent. L'environnement change alors il est important de prendre en compte les risques émergents

## Part b (3 points)

To prepare for documenting your validation work:

**(i)** (1 point) Identify four considerations from the CIA educational note Use of Models and describe their relevance to your work. Please use the textbox in Brightspace to provide your answer.

**(ii)** (2 points) Explain how these aspects of the educational note are considered in your documentation process. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

**(i)**

- Validation of input data: During the validation work, it will be important to validate the data that are used for the models (sufficiency, reliability, ...)
- Validation of results: It will also be important to validate whether the results correspond to what is expected (in number of errors, in order of magnitude, ...)
- Periodic validation: A model with a higher risk rating would be validated more often. It seems that the models are not reviewed often enough, so the validation should recommend a period after which a new validation should be carried out.
- Documentation of the model's limitations: The validation documentation should clearly indicate the model's limitations and why these limitations are encountered and cannot be worked around

**(ii)**

A section of the documentation should be reserved for the data (the quantity, the sources, the important trends, the errors present, ...)

A section of the documentation should be reserved for the results, whether they correspond to what is expected, etc.

The current and recommended validation frequencies should be documented

The validation documentation should clearly indicate the model's limitations and why these limitations are encountered and cannot be worked around

> [!quote]- Original answer (French)
>
> **(i)**
>
> - Validation des données d'entrées : Lors du travail de validation, il sera important de valider les données qui sont utilisées pour les modèles (suffisance, fiabilité, ...)
> - Validation des résultats : Il sera aussi important de valider si les résultats correspondent à ce qui est attendu (en nombre d'erreur, en échelle de grandeur, ...)
> - Validation périodique : Un modèle dont la cote de risque est plus élevée serait validé plus souvent. Il semble que les modèles ne soient pas révisés assez souvent, la validation devrait donc recommander un délai après lequel une nouvelle validation devrait être effectuée.
> - Documentation des limites du modèle : La documentation de la validation devrait indiquer clairement les limites du modèle et pourquoi ces limites sont rencontrées et ne peuvent pas être contournées
>
> **(ii)**
>
> Une section de la documentation devrait être résevée aux données (la quantité, les sources, les tendances importantes, les erreur présentes, ...)
>
> Une section de la documentation devrait être réservée aux résultats, s'ils correspondent à ce qui est attendu etc.
>
> Les fréquences de validation actuelles et recommandées devraient être documentées
>
> La documentation de la validation devrait indiquer clairement les limites du modèle et pourquoi ces limites sont rencontrées et ne peuvent pas être contournées

## Part c (2 points)

Considering the recent significant CAT claims, CGIC senior management is considering the purchase of a new excess of loss (XoL) reinsurance treaty. Before proceeding, senior management would like to model the impact of an XoL program at different thresholds.

Outline and describe the application of the model validation steps necessary for modifying the existing ECM and ensuring the success of this model change as part of the model management lifecycle. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

If a new XoL treaty is added, we need to modify the model to account for this. Since it can be significant, I recommend going over the Section 2 of the educational note. With this new treaty, we can review the specification of the model. After, we will validate the implementation of the model, especially if the new XoL treaty is rightfully implemented. Third, we will disclose any new limitations with the modified model, if any. Also, we can backtest the model to see if the claims saving with the new XoL treaty is what we expected. Finally, document all these changes, the rationale and the process that was done of validating.
