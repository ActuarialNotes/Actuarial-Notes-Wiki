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
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:202b241c7bf9afbd2bc6761e5be68fe28c4cf9ef6e1b2a5727369e1ceb09c865
  sources: []
  open_findings: 0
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

Bonjour,

Ce courriel a pour but de faire suite au plan d'ajout de variables de tarification au modèle de tarification de l'assurance habitation pour propriétaire de la compagnie. ( WIC).

Pour être certain que nous sommes sur la même longueur d'onde laissez-moi vous présenter quels sont les objectifs derrière cette analyse et pour quels raisons ils sont importants.

En fait, il important d'avoir un bon modèle de tarification pour les raisons suivantes :

1. Cet exercice vient offrir une certaine équité individuelle aux assurés,

2. il permet aussi à l'assureur d'avoir une meilleure compréhension des risques assurés et de prendre des décisions informées, d'avoir des prix adéquats et d'avoir une bonne santé financière

3. il offre aussi une protection contre l'anti-sélection.

4. Ca vient garantir la solvabilité de l'entreprise

5. Ca assure les assurés que les assureurs vont respecter leur obligation

Puis également, dans le but de se conformer aux normes de pratiques de l'ICA pour rappel, sections 1400
(Le travail), 1500 (Hypothèses), 1600 (Rapport), 1700 (Opinion de l'AD) et 2600 (Tarification – Assurances IARD), il est important d'avoir un modèle de tarification qui pour lequel les données utilisées ont été jugées suffisantes et fiables, les hypothèses sont appropriées et clairement justifiées, et le modèle est cohérent avec l'objectif du travail. Un rapport complet a également été préparé, conformément aux exigences des normes, incluant la documentation, les méthodes, les résultats, et les limitations pertinentes.

En espérant que ca clarifie

Cordialement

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

## Part c (3 points)

**i.** (2 points) Describe four challenges that might be encountered when using such a model to model theft-claim frequency.

**ii.** (1 point) Provide a recommendation to address each of these challenges in your GLM analysis.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)**

Les GLM assignent la crédibilité complète aux données, donc il n'y a pas moyen de faire un mélange avec une expérience complémentaire pour augmenter notre confiance en les données et les sorties du modèle.

Les GLM assument que la composante aléatoire du résultat de la variable réponse est indépendante des autres records dans les données d'entraînement. Si on a une zone fortement exposée au vol comptant plusieurs assurés, ces records ne seront pas indépendants.

En présence de forte corrélation entre des variables explicatives, les coefficients peuvent se comporter de manière erratique.

LEs GLM peuvent donner de mauvaises prédictions si l'hypothèse de linéarité n'est pas appropriée pour les données. Comme il s'agit de modèles linéaires, si le péril vol ne s'avère par linéaire, les GLM peuvent avoir de la difficulté à faire de bonnes prédictions.

**(ii)**

Pour la crédibilité, je recommande d'utiliser un modèle linéaire mixte (GLMM), car il permet d'introduire une forme de pondération de crédibilité automatiquement, en ajoutant des effets aléatoires.

Pour l'indépendance des records, je suggère d'utiliser un moèle bayésien hiérarchique, car il permet de capter naturellement la dépendance entre les observations via des structures hiérarchiques imbriquées.

Pour éviter la forte corrélation entre les variables explicatives, je suggère de prétraîter les données à l'aide de l'analyse par composante principale qui permet de créer de nouvelles variables peu ou pas corrélées entre elles à partir de groupes de variables explicatives corrélées.

Pour contrer les limites causées par l'hypothèse de linéarité, je suggère d'intégrer des polynomes, des fonctions linéaires par morceaux ou des intéractions afin de capturer les non-linéarité possibles.

## Part d (2 points)

Over the past years, the number of implemented rate changes has been limited because of constraints on IT resources and budgets. Consequently, you expect to encounter reluctance to implement new rating variables.

Write the company's CEO a memo of approximately 150 words in support of adding rating variables to the homeowners pricing model despite constraints on IT resources and budgets.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

Note adressée au PDG

Je suggère fortement de débloquer les ressources et le budget disponibles afin de mettre en oeuvre les nouvelles variables de tarification, puisque celles-ci nous permettront de mieux classer nos risque et d'ainsi éviter l'antisélection qui pourrait metrte en péril la viabilité financière de notre système d'assurance.

En effet, si nous ne sommes pas en mesure de mieux classifier nos risques, ceci peut exposer la compagnie à un risque d'antisélection si les concurrents segmentent adéquatement cette même variable. En effet, les concurrents offriront des tarifs plus bas aux « bons assurés », c'est-à-dire ceux dont les coûts attendus sont plus faibles, et des tarifs plus élevés aux « mauvais assurés », c'est-à-dire ceux dont les coûts attendus sont plus élevés. Au fil des années, les bons assurés risquent de quitter progressivement notre compagnie pour aller obtenir une soumission chez le concurrent, tandis que les mauvais assurés quitteront graduellement le concurrent pour venir obtenir une soumission chez nous

(puisque nos tarifs sont plus avantageux pour eux). Cette dynamique peut détériorer progressivement nos résultats financiers d'une année à l'autre si elle n'est pas corrigée.

## Part e (2 points)

After further analysis, your colleague thinks about adding the following four variables to the risk classification system: (1) owner's age, (2) square footage of home, (3) household income, and (4) owner's credit score.

Prepare a response of approximately 200 words to your colleague that outlines the proposed risk characteristics you are recommending to keep in the updated risk classification system. Your response should justify your recommendations, discuss the data requirements as well as challenges regarding data collection and describe any risk related to using each of the suggested rating variables in your risk classification system for pricing purposes.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

Je recommande de conserver les variables d'âge du propriétaire, puisque celle-ci est objective et généralement disponible facilement aux assureurs. En effet, les assurés fournissent généralement leur date de naissance lorsqu'ils souscrivent à une assurance et donc l'assureur peut facielemtn dériver l'âge. De plus, elle a un certain attrait logique dans le sens où quelqu'un dans la trentaine risque de mieux entretenir sa maison que quelqu'un de 85 ans qui a probablement plus de difficulté à se déplacer.

Je recommande aussi de conserver la superficie de la maison. Il est facile d'ajouter une question dans nos formulaire de souscription afin de récolter l'information. De plus, elle a un lien causal avec la fréquence dans le sens où les grandes maisons (maisons plus riches, qui contiennent probablement des objets de plus grandes valeurs), sont probablement davantages sujettes au vol.

Je recommande de ne pas ajouter le revenu du ménage, car cette variable est facilement manipulable et difficile à vérifier. Pour la vérifier, il faudrait que l'assureur demande une preuve de salaire, qui peut contenir beaucoup d'information personnelles et que les assurés peuvent être rétients à fournir. Bien qu'elle ne soit pas interdite en assurance habitation, cette variable est interdite pour l'assurance auto en Ontario, ce qui prouve son caractère sensible.

Pour ce qui est de la cote de crédit, cette variable est normalement très prédictive. Je recommande donc de la conserver dans le modèle. Elle est facilement vérifiable auprès de tiers comme Equifax. Par contre, on doit s'assurer que le client nous donne son autorisation pour l'utiliser que l'on ne partage pas cette information avec d'autres parties non autorisées par le client.
