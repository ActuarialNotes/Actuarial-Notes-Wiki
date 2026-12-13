---
id: "cia-f1pc-2025s-q9"
exam: "Exam F1PC"
topic: "Classification Ratemaking"
learning_objective: "Pricing – segmentation"
difficulty: medium
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Classification+Ratemaking
  - Concepts/Risk+Classification+Restrictions
  - Concepts/Rating+Variable
points: 6
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:aed4c6f3a7f4329effd57c47fe7fe3684e34a92bd26c80288240e90be6c7d2ed
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1pc/cia-f1pc-2025s-q9.md
---

FMRC is a Canadian insurance company offering a new fidelity insurance program in personal lines that includes a 10% discount to all renewing participants. To qualify for the discount, participants must answer a questionnaire before renewal, providing information on their gender, marital status and income. FMRC guarantees participants that the information collected will not be used in calculating their insurance premium.

Please use the textbox in Brightspace to provide your answers to the following questions:

## Part a (2 points)

Briefly describe four potential concerns that should be discussed with the legal team to ensure that the use of the questionnaire is compliant with applicable regulation.

### Explanation

No solutions deemed sufficient were available.

## Part b (2 points)

Suggest the pricing technique for segmentation analysis that is appropriate to use for this fidelity program and provide three considerations in determining the rating factors and discounts.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

I suggest a generalized linear model (far better than a one-way analysis, for example)

Things to consider:

1-make sure that no factor or variable we choose is prohibited by regulation or could contribute to indirect rating.

2-make sure we have enough data and credibility to fit a GLM, and that the cost of such a method is worth it.

3-Adverse selection (we need to analyse the customers who come only for the discounts) and the impact on retention (we want loyalty: is the discount effective and relevant?).

> [!quote]- Original answer (French)
>
> je suggère un modelé linéaire generalisé, (largement supérieur à une analyse unidirectionnelle par exemple)
>
> Élément à prendre en compte:
>
> 1-s'assurer qu'aucun facteur ou variables qu'on choisit n'est règlementairement interdit ou peut contribuer a une tarification indirecte.
>
> 2-s'assurer d'avoir assez de données , de crediblité pour effectuer un GLM , et s'assurer que les couts d'une telle méthode valent le coup .
>
> 3-Antisélection, (faut analyser les clients qui vienne uniquement pour les rabais) et Impact sur la rétention (on veut fidéliser, est ce que le rabais est efficace et pertinent).

## Part c (2 points)

Briefly discuss three potential uses that can be derived from the data obtained from the questionnaires.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

1-run a retention analysis: this form could give us more information on the kind of customer we usually keep and lose.

2-segmentation: we could refine our segmentation and understand each segment better, for pricing but also from an underwriting or marketing point of view.

3-developing and improving our products: we could adapt our products, our coverages and our endorsements with the information we could receive.

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - FMRC guarantees participants that the questionnaire won't be used to calculate their premium, so using the answers to refine segmentation for pricing (the second use) would break that promise. Segmentation from these answers can only serve uses outside pricing, such as marketing or product design.

> [!quote]- Original answer (French)
>
> 1-faire une analyse sur la rétention, ce formulaire pourrait nous donner plus d'informations sur le genre de client qu'on garde et qu'on perd d'habitude.
>
> 2-segmentation, on pourrait affiner notre segmentation, mieux cerner chaque segment au niveau de la tarification mais aussi d'un point de vue souscripteur ou marketing.
>
> 3-devloppement et amélioration de nos produits, on pourrait adapter nos produis et nos couvertures et nos avenant avec les informations qu'on pourrait recevoir.
