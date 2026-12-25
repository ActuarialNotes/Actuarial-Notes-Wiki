---
id: "cia-acia-capstone-2025s-q7"
exam: "Exam ACIA-CAPSTONE"
topic: "Bayesian Credibility"
learning_objective: "A4. Actuarial mathematics"
difficulty: medium
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Bayesian+Credibility
  - Concepts/Poisson+Distribution
points: 25
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-cap-c1b
  content_hash: sha256:95523c3668e9dfec20a0e6c12e039931eac2f3812496c8923d4cd2b3408a9f9b
  sources:
    - "CIA, ACIA Capstone Exam, May 2025, specialized short-term part, sha256:2de4ebc2eb6cb3e853068b19c8635fffa73e5c32e072a5b66bcda160eb3d6f9d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=623667&fid=623668"
    - "CIA, ACIA Capstone Exam, May 2025, sample solutions (zip of a PDF and three workbooks), sha256:6e3770d92ce6103278044e4f75a8f2d1479bfd80bcfe539140f2290b41f81c4a — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=638620&fid=638622"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/cia-acia-capstone-2025s-q7.md
---

*Specialized Short-term Question 1*

You work as a junior actuary for an insurer offering customized products to large commercial customers with complex and unique risks.

A major customer who sells online accounting software would like to purchase a tailored insurance product to cover the risk of confidential data leakage resulting from a cyberattack.

Since this insurance product is unique to this customer, the insurer does not have historical claims data to establish the pricing of this coverage and has therefore chosen to survey each of its 30 underwriters to determine whether the risk of cyberattack is a priori low (Poisson distribution with an expected value of 0.001), moderate (Poisson distribution with an expected value of 0.01) or high (Poisson distribution with an expected value of 0.1).

This survey had the following results:

- 5 underwriters considered the risk to be low.
- 15 underwriters considered the risk to be moderate.
- 10 underwriters considered the risk as high.

In terms of severity, assume that each cyberattack would cost the insurer \$10 million.

## Part a (5 points)

Formulate the problem mathematically in the context of Bayesian credibility theory. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

The number of claims follows a Poisson distribution with parameter theta. Theta has the value 0.001 with probability 5/30, the value 0.01 with probability 15/30 and the value 0.1 with probability 10/30.

The claim amount is obtained by multiplying the number of claims by 10 million.

> [!quote]- Original answer (French)
>
> Le nombre de réclamation suit une loi de poisson avec paramètre théta. Théta a la valeur de 0.001 avec la probabilité 5/30, la valeur de 0.01 avec la probabilité 15/30 et la valeur 0.1 avec la probabilité 10/30.
>
> Le montant de réclamation est obtenu en multipliant le nombre de réclamations par 10 millions.

## Part b (5 points)

Calculate the credibility premium for the first year of coverage, assuming that no claims history has been observed for this customer. Show all work. Please use the "SSTQ1b" tab in the Excel sheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote partly in French; their answer as the CIA published it is below.*

| prob theta = 0.001 | 0.1666666667 |
|---|---|
| prob theta = 0.01 | 0.5 |
| prob theta = 0.1 | 0.3333333333 |
| claim amount | 10000000 |

premium: 385000

> [!quote]- Original answer (French)
>
> | prob theta = 0.001 | 0.1666666667 |
> |---|---|
> | prob theta = 0.01 | 0.5 |
> | prob theta = 0.1 | 0.3333333333 |
> | montant réclamation | 10000000 |
>
> prime: 385000

## Part c (10 points)

Calculate the revised credibility premium for the second year, knowing that one cyberattack occurred during the first year of coverage. Show all work. Please use the "SSTQ1c" tab in the Excel sheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote partly in French; their answer as the CIA published it is below.*

| theta | prob theta |  |  |  |  |
|---|---|---|---|---|---|
| 0.001 | 0.1666666667 | P(s=x \| theta=0.001) | 0.0009990004998 | P(theta=0.001 \| s=x) | 0.004719658136 |
| 0.01 | 0.5 | P(s=x \| theta=0.01) | 0.0099005 | P(theta=0.01 \| s=x) | 0.1403211536 |
| 0.1 | 0.3333333333 | P(s=x \| theta=0.1) | 0.0904837 | P(theta=0.1 \| s=x) | 0.8549591883 |
|  |  | P(s=x) | 0.035278 |  |  |

| claim amount | 10000000 |
|---|---|
| premium | 869038.5002 |

> [!quote]- Original answer (French)
>
> | theta | prob theta |  |  |  |  |
> |---|---|---|---|---|---|
> | 0.001 | 0.1666666667 | P(s=x \| theta=0.001) | 0.0009990004998 | P(theta=0.001 \| s=x) | 0.004719658136 |
> | 0.01 | 0.5 | P(s=x \| theta=0.01) | 0.0099005 | P(theta=0.01 \| s=x) | 0.1403211536 |
> | 0.1 | 0.3333333333 | P(s=x \| theta=0.1) | 0.0904837 | P(theta=0.1 \| s=x) | 0.8549591883 |
> |  |  | P(s=x) | 0.035278 |  |  |
>
> | montant réclamation | 10000000 |
> |---|---|
> | prime | 869038.5002 |

## Part d (5 points)

In a short email (maximum 300 words) to your supervisor, Mr. Bouvier, discuss the results you obtained in (b) versus (c). More specifically, explain the rationale behind the premium change between the first and second years. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

To: Mr. Bouvier

From: [Participant]

Subject: Reason for the change in premium

Hello Mr. Bouvier,

The premium calculated for the first year, before having any experience, is 385 500 \$, while the one calculated after one year of experience is 869 038,50 \$.

This is explained by the fact that there was a claim during the year, which gave us additional information about the insured's risk class. Initially, we had estimated at 33,33% the probability that the insured was in the high risk class. This probability rises to 85,50% after one year, given the claim. This is the reason why the premium increased.

With the year of experience, the probabilities of being in the low and moderate risk classes also went from 16,67% and 50% respectively to 0,47% and 14,03%.

Regards,

[Participant]

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - The first-year premium is \$385,000, as calculated in (b), not \$385,500.

> [!quote]- Original answer (French)
>
> À: M. Bouvier
>
> De: [Participant]
>
> Objet: Raison du changement de la prime
>
> Bonjour M. Bouvier,
>
> La prime calculée pour la première année avant d'avoir de l'expérience est de 385 500 \$ tandis que celle calculée après une année d'expérience est de 869 038,50 \$.
>
> Cela s'explique par le fait qu'il y a eu une réclamation lors de l'année ce qui nous a donné de l'information supplémentaire sur la classe de risque de l'assuré. Initialement, nous avions estimé à 33,33% la probabilité que l'assuré soit dans la classe de risque élevée. Cette probabilité monte à 85,50% après une année étant donnée la réclamation. C'est pour cette raison que la prime a augmentée.
>
> Avec l'année d'expérience, les probabilités d'être dans les classes de risques faibles et modérés ont également passé de 16,67% et 50% respectivement à 0,47% et 14,03%.
>
> Cordialement,
>
> [Participant]
