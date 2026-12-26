---
id: "cia-f3gb-2025s-q10"
exam: "Exam F3GB"
topic: "Waiver of Premium"
learning_objective: "Reserving and claim liabilities"
difficulty: medium
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Waiver+of+Premium
  - Concepts/Disabled+Life+Reserve
  - Concepts/Stochastic+Reserving
  - Concepts/Risk+Adjustment+for+Non-Financial+Risk
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3gb
  content_hash: sha256:b1bf32ec8f3d488ea48c92469b3d60f9827c3bc0a18b2c7159f8af9571fc0535
  sources:
    - "CIA, Exam FCIA-3: Group benefits, April 2025, paper and sample solutions, sha256:4f1438f490f36b480c9c9d70dd74a18d7bfcc886d8ac1fcd0db20fd4c2d2a20d — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=824425&fid=824427"
    - "CIA, Valuation of Group Life and Health Policy Liabilities (Document 226088, September 2026), section 7.1.3, sha256:5fc19535ac3d2a9a1c870886388c66b9cd3139dc5e435c13f7eff91f95467725 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=837429&fid=837430"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3gb/cia-f3gb-2025s-q10.md
---

You are an experienced group benefits actuary who has worked in Canada for seven years. Last month, you were contacted by a recruiter who offered you the position of chief actuary at Aurelia Life, a life insurance company in the island nation of Aurelia Isles. Your first project is to oversee the development of the reserving process for Aurelia Life's new waiver-of-premium coverage.

During the waiver-of-premium development, you find that Aurelia Life already has a disabled life reserve (DLR) cash-flow model built for its long-term disability coverage. You know that it's possible to use a DLR cash-flow model to build the corresponding waiver-of-premium cash-flow model, with certain adjustments.

## Part a (3 points)

Use the Brightspace textbox to answer the following questions:

**(i)** (2 points) Describe two similarities and two differences between a DLR cash-flow model and a waiver-of-premium cash-flow model.

**(ii)** (1 point) For the differences identified in (i), explain how you would adjust the DLR model to make it more appropriate for use with the waiver-of-premium rider.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

**(i)**

Similarities:

1. If the definition of disability is common to the 2 coverages, the same termination rate assumptions could be used.

2. In the 2 cases, coverage continues to apply if a policy is terminated while an insured is already disabled.

Differences:

1. The effects of the termination rate assumptions will be different (recovery vs mortality), so it is important that the cash flows for the waiver of premium be based on separate assumptions for recovery and mortality.

2. The liability cash flows are not the same. For the waiver of premium, these are the projected death benefits expected to be paid to disabled lives, the related expenses and the cost of conversion options, if applicable. For disability, these are the disability benefits expected to be paid to disabled lives and the related expenses.

**(ii)** No solutions deemed sufficient were available.

> [!quote]- Original answer (French)
>
> **(i)**
>
> Similitudes :
>
> 1. Si la définition d'invalidité est commune aux 2 protections, les mêmes hypothèses de taux de cessation pourraient être utilisées.
>
> 2. Dans les 2 cas, la couverture continue de s'appliquer si une police est résiliée alors qu'un assuré est déjà invalide.
>
> Différences :
>
> 1. Les répercussions des hypothèses de taux de cessation seront différentes (rétablissement vs mortalité), il est donc important que les flux monétaires pour l'exonération de prime soient basés sur des hypothèses distinctes pour le rétablissement et la mortalité.
>
> 2. Les flux monétaires du passif ne sont pas les mêmes. Pour l'exonération de primes, il s'agit des prestations de décès projetées qu'on s'attend à verser aux invalides, les frais connexes et le coût des options de conversion s'il y a lieu. Pour l'invalidité, il s'agit des prestations d'invalidité qu'on s'attend de verser aux invalides et les frais connexes.
>
> **(ii)** No solutions deemed sufficient were available.

*Solution by Actuarial Notes (not yet checked by a person). The answer the CIA published stops before this point.*

**(ii) Adjusting the DLR model**

**1. Termination rates.** The disability model can run on one combined termination rate, because the benefit stops whether the member recovers or dies. Split it into two rates for each age, gender and duration of disability:

- a recovery rate, at which the waiver ends and nothing is paid
- a mortality rate for disabled lives, at which the death benefit is paid

Set each from Aurelia Life's own waiver claims where they are credible, or from a suitable table adjusted for local experience. If the waiver has a stricter definition of disability than the disability plan, lower the recovery rates. The provision for risk also changes direction for deaths. Lower recovery rates raise both liabilities, but higher mortality raises the waiver liability and lowers the disability liability.

**2. Cash flows.** Take out the monthly disability income, its offsets for government benefits and its cost-of-living increases. For each month, put in:

- the chance that the member is still disabled at the start of the month, times the chance of death in the month, times the life insurance in force, allowing for any reduction by age
- expenses of managing the waiver and of paying the death claim
- the expected cost of conversion to an individual policy when coverage ends or reduces, if the contract offers it

Then discount these cash flows. Run the projection to the age at which the waiver ends, which may differ from the age at which disability income stops. Discount rates should suit the timing of the new cash flows, because death benefits are usually paid later than disability income.

Test the new model on a few single claims worked by hand, and check that raising mortality raises the liability.

Sources: [Canadian Institute of Actuaries, Valuation of Group Life and Health Policy Liabilities (educational note, Document 226088, September 2026)](https://www.cia-ica.ca/publications/226088e/), section 7.1.3.

## Part b (4 points)

After adapting Aurelia Life's deterministic DLR cash-flow model to use it to calculate waiver-of-premium reserves, you receive the following email from Aurelia Life's chief financial officer (CFO):

"We don't currently use stochastic modelling or predictive analytics very much at Aurelia Life, but I'm wondering whether we should consider incorporating some stochastic modelling into our new waiver-of-premium model. I've heard that stochastic modelling guarantees more accurate reserve estimates by eliminating uncertainties and providing precise predictions, which makes it superior to deterministic modelling."

Using the Brightspace textbox, answer the following questions:

**(i)** (1 point) Write a short response (approximately 100 words or less) responding to the CFO's comments regarding the increased accuracy of stochastic versus deterministic modelling.

**(ii)** (1 point) Explain how the use of stochastic modelling can help risk adjustment reporting under IFRS 17.

**(iii)** (2 points) Recommend whether Aurelia Life should adopt stochastic reserving for its waiver-of-premium model. Justify your recommendation by providing at least three points that are specific to Aurelia Life's situation.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

**(i)**

Stochastic modelling has many advantages, but it is wrong to believe that it necessarily gives more accurate results, because the results remain estimates. They can, however, make it possible to quantify the variability of reserves due to internal and external factors, which is indeed an advantage over deterministic methods. However, it is not necessarily superior to deterministic methods. Certain factors must be considered, such as the availability and relevance of data, time and resource constraints, etc. In short, it is an interesting method, but care must be taken that it does not bring a false sense of confidence, and the costs must be assessed against the benefits.

**(ii)**

Stochastic modelling can help us generate the distribution of risks, on which quantile techniques can then be used to determine a confidence level. It can help quantify the inherent variability of insurance contracts and thus communicate it better in financial reports.

**(iii)**

Stochastic reserving should not be used for the waiver of premium, because:

- The data are likely not to be relevant given that this is a new coverage
- The model cannot be validated with historical data given that we do not have any
- The understanding and expertise in stochastic modelling are not there.

All these factors are to be considered in the development of a stochastic approach, and the conclusion is that it would be preferable not to develop a stochastic approach now. It would be better to wait until more historical data are available to us and to use a deterministic method in the meantime.

> [!quote]- Original answer (French)
>
> **(i)**
>
> La modélisation stochastique a beaucoup d'avantages, mais il est faux de croire qu'elle donne nécessairement des résultats plus précis, car les résultats demeurent des estimations. Elles peuvent toutefois permettre de quantifier la variabilité des réserves due à des facteurs internes et externes, ce qui est effectivement un avantage par rapport aux méthodes déterministes. Toutefois, elle n'est pas nécessairement supérieure aux méthodes déterministes. Il faut considérer certains facteurs, comme la disponibilité et pertinence des données, les contraintes de temps et de ressources, etc. Bref, il s'agit d'une méthode intéressante mais il faut faire attention à ce qu'elle n'apporte pas un faux sentiment de confiance et évaluer les coûts par rapport aux bénéfices.
>
> **(ii)**
>
> La modélisation stochastique peut nous aider à générer la distribution des risques sur lesquels on peut ensuite utiliser des techniques quantiles pour déterminer un niveau de confiance. Elle peut aider à quantifier la variabilité inhérente des contrats d'assurance et ainsi mieux la communiquer dans les rapports financiers.
>
> **(iii)**
>
> Le provisionnement stochastique ne devrait pas être utilisé pour l'exonération de primes, car :
>
> - Les données risquent de ne pas être pertinentes étant donné qu'il s'agit d'une nouvelle couverture
> - Le modèle ne pourra pas être validé avec des données historiques étant donné que nous n'en possédons pas
> - La compréhension et l'expertise en termes de modélisation stochastique ne sont pas au rendez-vous.
>
> Tous ces facteurs sont à considérer dans le développement d'une approche stochastique, et la conclusion est qu'il serait préférable de ne pas développer une approche stochastique maintenant. Il serait mieux d'attendre d'avoir davantage de données historiques à notre disposition et d'utiliser une méthode déterministe en attendant.
