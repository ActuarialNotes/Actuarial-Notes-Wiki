---
id: "cia-f1pc-2025s-q4"
exam: "Exam F1PC"
topic: "Generalized Linear Model"
learning_objective: "Pricing – segmentation"
difficulty: medium
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Generalized+Linear+Model
  - Concepts/Link+Function
  - Concepts/Rating+Variable
  - Concepts/Classification+Ratemaking
  - Concepts/Adverse+Selection
points: 10
verification:
  status: in_review
  confidence: null
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-cia
  content_hash: sha256:8a4e53709278a7887c4a6b7a7d9ba3ef091131c7e2b47b695764795a491b8324
  sources:
    - "CIA Exam F1PC June 2025 paper, Q4, pp. 7-8, sha256:f94c120b34326f11e6385a78cf6f0206ac1592f6e51b6dc203d5a8a2d09e650b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=June%202025%20F1PC%20Exam.pdf"
    - "CIA Exam F1PC June 2025 sample solutions, Q4, sha256:ee512534f15a9c93d2466ac284bc35e628252d8039e959bf57c1f8f92503ae8b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=June%202025%20F1PC%20Sample%20Solutions.pdf"
    - "CIA Exam F1PC June 2025 sample solutions workbook, Q4 tabs, sha256:c0c390c1e06dde81171a113c0be7ab548a888de129475b8eef723d50671d6df6 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=F1PC%20Sample%20Solutions.xlsx"
    - "CIA, Standards of Practice (effective April 1, 2026), sections 1500-1700, sha256:cc9fedc79c4d758a081d75d157071edef0b26dbcdc7968fe12b7700179344a6c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=713004&fid=713005"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-f1pc/cia-f1pc-2025s-q4.md
---

You are the pricing actuary for Westhome Insurance Company (WIC), which operates in Alberta and is looking to increase its small market share in a very competitive environment. You are contemplating adding rating variables to the homeowners insurance pricing model.

You ask your colleague, a junior actuarial analyst on this project, to develop a more sophisticated framework for WIC's risk classification system.

Please use the textbox in Brightspace to provide your answers to the following questions:

## Part a (2 points)

Write an email of approximately 150 words to your colleague that explains your key objectives with this analysis and how these objectives are consistent with the CIA standards of practice.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

Hello,

This email follows up on the plan to add rating variables to the company's homeowners insurance rating model (WIC).

To make sure we are on the same page, let me set out the objectives behind this analysis and why they matter.

It is important to have a good rating model for the following reasons:

1. This exercise offers a degree of individual equity to policyholders,

2. it also lets the insurer understand the insured risks better and make informed decisions, have adequate prices and stay financially sound

3. it also protects against adverse selection.

4. It helps guarantee the company's solvency

5. It assures policyholders that insurers will meet their obligations

Also, to comply with the CIA's Standards of Practice, as a reminder sections 1400
(The work), 1500 (Assumptions), 1600 (Reporting), 1700 (Appointed actuary's opinion) and 2600 (Pricing – P&C insurance), it is important to have a rating model for which the data used have been judged sufficient and reliable, the assumptions are appropriate and clearly justified, and the model is consistent with the purpose of the work. A complete report has also been prepared, as the standards require, including the documentation, methods, results and relevant limitations.

I hope this clarifies things.

Kind regards

> [!quote]- Original answer (French)
>
> Bonjour,
>
> Ce courriel a pour but de faire suite au plan d'ajout de variables de tarification au modèle de tarification de l'assurance habitation pour propriétaire de la compagnie. ( WIC).
>
> Pour être certain que nous sommes sur la même longueur d'onde laissez-moi vous présenter quels sont les objectifs derrière cette analyse et pour quels raisons ils sont importants.
>
> En fait, il important d'avoir un bon modèle de tarification pour les raisons suivantes :
>
> 1. Cet exercice vient offrir une certaine équité individuelle aux assurés,
>
> 2. il permet aussi à l'assureur d'avoir une meilleure compréhension des risques assurés et de prendre des décisions informées, d'avoir des prix adéquats et d'avoir une bonne santé financière
>
> 3. il offre aussi une protection contre l'anti-sélection.
>
> 4. Ca vient garantir la solvabilité de l'entreprise
>
> 5. Ca assure les assurés que les assureurs vont respecter leur obligation
>
> Puis également, dans le but de se conformer aux normes de pratiques de l'ICA pour rappel, sections 1400
> (Le travail), 1500 (Hypothèses), 1600 (Rapport), 1700 (Opinion de l'AD) et 2600 (Tarification – Assurances IARD), il est important d'avoir un modèle de tarification qui pour lequel les données utilisées ont été jugées suffisantes et fiables, les hypothèses sont appropriées et clairement justifiées, et le modèle est cohérent avec l'objectif du travail. Un rapport complet a également été préparé, conformément aux exigences des normes, incluant la documentation, les méthodes, les résultats, et les limitations pertinentes.
>
> En espérant que ca clarifie
>
> Cordialement

## Part b (1 point)

Your colleague comes back with a first generalized linear model (GLM) output that includes three rating variables: location, type of house and number of occupants in the house. He has been modelling the theft peril claim frequency using a log link GLM and provides the following information:

| Variable | Coefficient | p-value |
|---|---|---|
| Location (categories between A-B-C) | A 1 B -0.15 C 0.3 | 0.02 |
| Type of house (single, connected) | Single 0.1 Connected -0.05 | 0.05 |
| Number of occupants in the house | 0.08 per occupant | 0.01 |

Explain the impact of each variable on the theft-claim frequency, including an interpretation of the p-values and the coefficients.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

Using a log link, the coefficients will be applied as exp(beta). This means that a positive value will lead to a relativity >1 (signifying an increase) and a negative beta will lead to a decrease.

So for this model, we would see increases to insured's living in locations A and C and insured's living in B would get a decrease. We would see a pretty large increase for location A (almost tripling the premium)

Single houses would now pay more for insurance, and insured's living in connected houses would pay less.

For the last variable, the value is applied this way: exp(beta x # of occupants). Since the beta is positive, as the # of occupants increases, the insured will pay more. So houses with more occupants would lead to higher insurance cost.

Since all the p-values are relatively low, we see that all these effects are pretty significant. The strongest effect being # of occupants, and the weakest type of house (still pretty strong). Usually 0.05 is the chosen basis, so we would accept all of these as significant

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - A p-value measures the evidence that an effect is real, not its size. The lowest p-value doesn't make the number of occupants the strongest effect; the coefficients give the size of each effect.
> - The type of house has a p-value of 0.05, at the usual 5% threshold rather than below it, so it is borderline rather than clearly significant.

## Part c (3 points)

**i.** (2 points) Describe four challenges that might be encountered when using such a model to model theft-claim frequency.

**ii.** (1 point) Provide a recommendation to address each of these challenges in your GLM analysis.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

**(i)**

GLMs give the data full credibility, so there is no way to blend in complementary experience to increase our confidence in the data and the model's outputs.

GLMs assume that the random component of the response variable's outcome is independent of the other records in the training data. If an area highly exposed to theft has many policyholders, those records will not be independent.

When explanatory variables are highly correlated, the coefficients can behave erratically.

GLMs can give poor predictions if the linearity assumption is not appropriate for the data. Since they are linear models, if the theft peril turns out not to be linear, GLMs may have trouble making good predictions.

**(ii)**

For credibility, I recommend a generalized linear mixed model (GLMM), because it introduces a form of credibility weighting automatically by adding random effects.

For the independence of records, I suggest a hierarchical Bayesian model, because it naturally captures the dependence between observations through nested hierarchical structures.

To avoid high correlation between explanatory variables, I suggest preprocessing the data with principal component analysis, which creates new variables with little or no correlation between them from groups of correlated explanatory variables.

To counter the limits of the linearity assumption, I suggest adding polynomials, piecewise linear functions or interactions to capture possible non-linearities.

> [!quote]- Original answer (French)
>
> **(i)**
>
> Les GLM assignent la crédibilité complète aux données, donc il n'y a pas moyen de faire un mélange avec une expérience complémentaire pour augmenter notre confiance en les données et les sorties du modèle.
>
> Les GLM assument que la composante aléatoire du résultat de la variable réponse est indépendante des autres records dans les données d'entraînement. Si on a une zone fortement exposée au vol comptant plusieurs assurés, ces records ne seront pas indépendants.
>
> En présence de forte corrélation entre des variables explicatives, les coefficients peuvent se comporter de manière erratique.
>
> LEs GLM peuvent donner de mauvaises prédictions si l'hypothèse de linéarité n'est pas appropriée pour les données. Comme il s'agit de modèles linéaires, si le péril vol ne s'avère par linéaire, les GLM peuvent avoir de la difficulté à faire de bonnes prédictions.
>
> **(ii)**
>
> Pour la crédibilité, je recommande d'utiliser un modèle linéaire mixte (GLMM), car il permet d'introduire une forme de pondération de crédibilité automatiquement, en ajoutant des effets aléatoires.
>
> Pour l'indépendance des records, je suggère d'utiliser un moèle bayésien hiérarchique, car il permet de capter naturellement la dépendance entre les observations via des structures hiérarchiques imbriquées.
>
> Pour éviter la forte corrélation entre les variables explicatives, je suggère de prétraîter les données à l'aide de l'analyse par composante principale qui permet de créer de nouvelles variables peu ou pas corrélées entre elles à partir de groupes de variables explicatives corrélées.
>
> Pour contrer les limites causées par l'hypothèse de linéarité, je suggère d'intégrer des polynomes, des fonctions linéaires par morceaux ou des intéractions afin de capturer les non-linéarité possibles.

## Part d (2 points)

Over the past years, the number of implemented rate changes has been limited because of constraints on IT resources and budgets. Consequently, you expect to encounter reluctance to implement new rating variables.

Write the company's CEO a memo of approximately 150 words in support of adding rating variables to the homeowners pricing model despite constraints on IT resources and budgets.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

Memo to the CEO

I strongly suggest releasing the available resources and budget to implement the new rating variables, since they will let us classify our risks better and so avoid adverse selection that could endanger the financial viability of our insurance system.

If we are unable to classify our risks better, the company may be exposed to adverse selection if competitors segment that same variable properly. Competitors will offer lower rates to "good risks", those whose expected costs are lower, and higher rates to "bad risks", those whose expected costs are higher. Over the years, the good risks are likely to leave our company gradually to get a quote from the competitor, while the bad risks will gradually leave the competitor to get a quote from us

(since our rates are more favourable for them). This dynamic can gradually erode our financial results from year to year if it is not corrected.

> [!quote]- Original answer (French)
>
> Note adressée au PDG
>
> Je suggère fortement de débloquer les ressources et le budget disponibles afin de mettre en oeuvre les nouvelles variables de tarification, puisque celles-ci nous permettront de mieux classer nos risque et d'ainsi éviter l'antisélection qui pourrait metrte en péril la viabilité financière de notre système d'assurance.
>
> En effet, si nous ne sommes pas en mesure de mieux classifier nos risques, ceci peut exposer la compagnie à un risque d'antisélection si les concurrents segmentent adéquatement cette même variable. En effet, les concurrents offriront des tarifs plus bas aux « bons assurés », c'est-à-dire ceux dont les coûts attendus sont plus faibles, et des tarifs plus élevés aux « mauvais assurés », c'est-à-dire ceux dont les coûts attendus sont plus élevés. Au fil des années, les bons assurés risquent de quitter progressivement notre compagnie pour aller obtenir une soumission chez le concurrent, tandis que les mauvais assurés quitteront graduellement le concurrent pour venir obtenir une soumission chez nous
>
> (puisque nos tarifs sont plus avantageux pour eux). Cette dynamique peut détériorer progressivement nos résultats financiers d'une année à l'autre si elle n'est pas corrigée.

## Part e (2 points)

After further analysis, your colleague thinks about adding the following four variables to the risk classification system: (1) owner's age, (2) square footage of home, (3) household income, and (4) owner's credit score.

Prepare a response of approximately 200 words to your colleague that outlines the proposed risk characteristics you are recommending to keep in the updated risk classification system. Your response should justify your recommendations, discuss the data requirements as well as challenges regarding data collection and describe any risk related to using each of the suggested rating variables in your risk classification system for pricing purposes.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

I recommend keeping the owner's age variable, since it is objective and generally easy for insurers to obtain. Policyholders usually give their date of birth when they take out insurance, so the insurer can easily derive the age. It also has some intuitive appeal, in that someone in their thirties is likely to maintain their house better than someone aged 85 who probably has more difficulty getting around.

I also recommend keeping the size of the house. It is easy to add a question to our application forms to collect the information. It also has a causal link with frequency, in that large houses (wealthier houses, probably holding more valuable items) are probably more exposed to theft.

I recommend not adding household income, because this variable is easy to manipulate and hard to verify. To verify it, the insurer would have to ask for proof of salary, which can contain a lot of personal information that policyholders may be reluctant to provide. Although it is not prohibited in home insurance, this variable is prohibited for auto insurance in Ontario, which shows how sensitive it is.

As for the credit score, this variable is normally very predictive, so I recommend keeping it in the model. It is easy to verify with third parties such as Equifax. However, we must make sure the customer authorizes us to use it and that we do not share this information with other parties the customer has not authorized.

> [!quote]- Original answer (French)
>
> Je recommande de conserver les variables d'âge du propriétaire, puisque celle-ci est objective et généralement disponible facilement aux assureurs. En effet, les assurés fournissent généralement leur date de naissance lorsqu'ils souscrivent à une assurance et donc l'assureur peut facielemtn dériver l'âge. De plus, elle a un certain attrait logique dans le sens où quelqu'un dans la trentaine risque de mieux entretenir sa maison que quelqu'un de 85 ans qui a probablement plus de difficulté à se déplacer.
>
> Je recommande aussi de conserver la superficie de la maison. Il est facile d'ajouter une question dans nos formulaire de souscription afin de récolter l'information. De plus, elle a un lien causal avec la fréquence dans le sens où les grandes maisons (maisons plus riches, qui contiennent probablement des objets de plus grandes valeurs), sont probablement davantages sujettes au vol.
>
> Je recommande de ne pas ajouter le revenu du ménage, car cette variable est facilement manipulable et difficile à vérifier. Pour la vérifier, il faudrait que l'assureur demande une preuve de salaire, qui peut contenir beaucoup d'information personnelles et que les assurés peuvent être rétients à fournir. Bien qu'elle ne soit pas interdite en assurance habitation, cette variable est interdite pour l'assurance auto en Ontario, ce qui prouve son caractère sensible.
>
> Pour ce qui est de la cote de crédit, cette variable est normalement très prédictive. Je recommande donc de la conserver dans le modèle. Elle est facilement vérifiable auprès de tiers comme Equifax. Par contre, on doit s'assurer que le client nous donne son autorisation pour l'utiliser que l'on ne partage pas cette information avec d'autres parties non autorisées par le client.
