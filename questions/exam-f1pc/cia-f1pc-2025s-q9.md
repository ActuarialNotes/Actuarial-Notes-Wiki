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
  status: in_review
  confidence: null
  last_checked: 2026-12-23
  last_checked_by: agent:validate-chk-pc-cia
  content_hash: sha256:c6e85b67e3eec17711781bee5f41794657e071f99af4ad8226cf02ae52899552
  sources:
    - "CIA Exam F1PC June 2025 paper, Q9, pp. 16, sha256:f94c120b34326f11e6385a78cf6f0206ac1592f6e51b6dc203d5a8a2d09e650b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=June%202025%20F1PC%20Exam.pdf"
    - "CIA Exam F1PC June 2025 sample solutions, Q9, sha256:ee512534f15a9c93d2466ac284bc35e628252d8039e959bf57c1f8f92503ae8b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=June%202025%20F1PC%20Sample%20Solutions.pdf"
    - "CIA Exam F1PC June 2025 sample solutions workbook, Q9 tabs, sha256:c0c390c1e06dde81171a113c0be7ab548a888de129475b8eef723d50671d6df6 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=F1PC%20Sample%20Solutions.xlsx"
    - "FSCO, Bulletin A-1/01, sha256:f288bb55556ff52bd354c558e679322fa0032beb4d8c842bc28bac640277f80a — https://www.fsrao.ca/media/6941/download"
    - "CIA, Bias and Fairness in Pricing and Underwriting of P&C Risks (2023), sha256:558193e3d8344daf933360215a5e1463758c5d833da639bd91b280febfbf8bb2 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=36259&fid=17085"
    - "Office of the Privacy Commissioner of Canada, PIPEDA fair information principles, sha256:ff5b8e128ac150661050eacc824f51e51dc8627eb2f6cfcf36dfd09874be163f — https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/p_principle/"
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

*Solution by Actuarial Notes (not yet checked by a person). The CIA published no answer to this part.*

Four concerns to raise with the legal team:

1. **Consent and the purpose of the collection.** Personal information may be collected only with the individual's knowledge and consent, for purposes identified at or before collection. The questionnaire must say why gender, marital status and income are collected. Tying a 10% discount to the answers may make the consent less than freely given, and those who decline pay more.
2. **Limiting collection to what is needed.** Collection must be limited to what the identified purpose needs. If the data is not used in the premium, legal should confirm what it is needed for.
3. **Limiting use, and the guarantee itself.** Information may be used only for the purposes it was collected for, unless the individual consents otherwise. FMRC's promise that the answers won't affect premiums must hold in practice: the data kept apart from pricing and underwriting, with no indirect use through a discount, a tier or a model. Any later use would need new consent.
4. **Human rights and rating rules.** Gender and marital status are protected grounds under human rights law, and in Ontario auto insurance, level of income is a prohibited underwriting factor. Collecting them for an insurance product invites the question of whether they affect who gets what price. The privacy regulator also considers profiling that leads to discriminatory treatment an inappropriate purpose. The discount itself may need to be filed with the rate regulator.

Legal should also confirm safeguards for sensitive data and how long it is kept.

Sources: [PIPEDA fair information principles (Office of the Privacy Commissioner of Canada)](https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/p_principle/), Principles 2 to 5 and 7; [FSCO Bulletin No. A-1/01, Automobile Insurance Underwriting Rules and Risk Classification Variables](https://www.fsrao.ca/media/6941/download), p. 3.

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
