---
id: "cia-f1ila-2025s-q6"
exam: "Exam F1ILA"
topic: "Reinsurance Contracts Held"
learning_objective: "IFRS 17 financial reporting"
difficulty: hard
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Reinsurance+Contracts+Held
  - Concepts/Reinsurance
  - Concepts/Contractual+Service+Margin
  - Concepts/Risk+Adjustment+for+Non-Financial+Risk
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk2-f1ila
  content_hash: sha256:bb3697286922f0227d2c1d9de749ae7815bf60b79297368b82aafcda3366b732
  sources:
    - "CIA, FCIA Exam 1 – Individual Life and Annuities, June 2025 paper and participants' solutions, Q6, sha256:1331621db94a21ad63e3cc2c111f2d714397df42f6b092946669757980b99ef7 — https://www.cia-ica.ca/publications/226013e/"
    - "IFRS 17 Insurance Contracts, as adopted in Commission Regulation (EU) 2021/2036, paragraphs 32, 37, 38 and 60 to 70A — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036"
    - "CIA, FCIA Exam 1 – Individual Life and Annuities syllabus, learning objectives, sha256:ff0543bc33cd8d299931b668b66d589ebd03f5bc7595fd11ce67173d4e1a9097 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=848063&fid=848064"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ila/cia-f1ila-2025s-q6.md
---

ILA Life has introduced a new whole life insurance product and aims to reinsure it to reduce its mortality risk exposure and retain the highest present value of premiums. ILA Life is looking for a reinsurance method that is easy to manage and generates minimal regulatory concerns. After reviewing the product details, your manager recommends using the modified coinsurance. However, you do not agree with your manager and propose coinsurance instead.

## Part a (1 point)

Explain why coinsurance is better than modified coinsurance in this case. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

Coinsurance is one of the simplest methods to manage and the one that raises the fewest regulatory concerns. Coinsurance is a method that allows several risks to be ceded by always applying the same proportion of reinsurance to each risk. Modified coinsurance is more complicated, since it involves the use of a modified coinsurance adjustment and the fact that no reserve is credited to the reinsurer, so it is the insurer that must keep the reserve and the assets supporting that reserve.

> [!quote]- Original answer (French)
>
> La coassurance est une des méthodes les plus simples de gestion et qui suscite le moins de préoccupation d'ordre réglementaires. En effet, la coassurance est une méthode qui permet de céder plusieurs risques en appliquant toujours la même proportion de réassurance à chaque risque. La coassurance modifiée est plus compliquée comme elle implique l'utilisation d'un ajustement au titre de la réassurance modifiée et le fait qu'aucune réserve n'est créditée au réassureur, alors c'est l'assureur qui doit conserver la réserve et les actifs qui supportent cette réserve.

## Part b (2 points)

Suppose ILA Life decides to enter a coinsurance treaty for this product.

Product information

- The product has the present value of claims with a probability-weighted mean of \$360 million.
- The claims are assumed to be normally distributed with a standard deviation of \$50 million.
- The profit charge by ILA Life is \$30 million.
- ILA Life prices this risk such that there is a 70% probability that the premium, net of profit charge, will exceed the actual claims on a net-of-reinsurance basis.
- They require compensation to cover the variance of one standard deviation.

Your manager discusses this product with the actuaries at BBB Reinsurance (BBB Re). They offer the following two options:

Option #1

| Coinsurance percentage | 60% |
|---|---|
| The price of reinsurance | 60% of the direct premium |

Option #2

| Coinsurance percentage | 60% |
|---|---|
| The price of reinsurance | \$216 million |

For Option #2

- 60% of the savings from the lower reinsurance premium is passed on to the direct contract owner in the form of lower direct premiums.
- The risk adjustment for the ceded contract is defined by the difference between the reinsurance premiums paid and the present value of claims.

Calculate the following items (before reinsurance):

**(i)** Present value of premium (PV(Premium))

**(ii)** Present value of claims (PV(Claims))

**(iii)** Best estimate liability (BEL)

**(iv)** Risk adjustment (RA)

**(v)** Contractual service margin (CSM)

Please use the "F1ILA Q6b" tab in the Excel sheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

| 1) Calculate the risk adjustment |  |  |
|---|---|---|
| z_ra (normal distribution) | 0.5244005127 |  |
| RA (zi*standard deviation) | 26.22002564 | in millions |

Premium = Present value of claims + RA + profit charge

416.2200256 · in millions · Corresponds to the present value of premiums

| Present Value of claims is | 360 | in millions |
|---|---|---|
| BEL | -56.22002564 | in millions |
| RA | 26.22002564 | in millions |
| Fulfilment cash flows | -30 | in millions |
| CSM | 30 | in millions |

> [!quote]- Original answer (French)
>
> | 1) Calculer l'ajustment au titre du risque |  |  |
> |---|---|---|
> | z_ra (loi normale) | 0.5244005127 |  |
> | RA (zi*écart-type) | 26.22002564 | en millions |
>
> Prime = Valeur actualisée des sinistres + RA + charge de profit
>
> 416.2200256 · en millions · Correspond à la valeur actualisée des primes
>
> | Valeur Actualisée des réclamation est de | 360 | en millions |
> |---|---|---|
> | BEL | -56.22002564 | en millions |
> | RA | 26.22002564 | en millions |
> | Flux de trésorerie d'exécution | -30 | en millions |
> | CSM | 30 | en millions |

## Part c (4 points)

You are given the following table:

| Direct | Ceded | Net |
|---|---|---|
| PV(Premium) | | |
| PV(Claims) | | |
| BEL | | |
| RA | | |
| CSM | | |

Calculate the numbers to complete this table under the two reinsurance options. Show all work. Please use the "F1ILA Q6c" tab in the Excel sheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

Option 1: Since the cost of coinsurance is proportional to the direct, we will consider that the adjustment for claims risk is also proportional

| Option 1: Coinsurance | Direct | Ceded | Net |
|---|---|---|---|
| PV(premium) | -416.2200256 | 249.7320154 | -166.4880103 |
| PV(claims) | 360 | -216 | 144 |
| BEL | -56.22002564 | 33.73201538 | -22.48801025 |
| RA | 26.22002564 | -15.73201538 | 10.48801025 |
| CSM | 30 | -18 | 12 |

Option 2: Since the cost of coinsurance is not proportional to the direct, we cannot consider that the reinsurance RA is proportional in this case; we can estimate the RA as the cost of reinsurance

| Option 2: Coinsurance | Direct | Ceded | Net |
|---|---|---|---|
| PV(premium) | -416.2200256 | 249.7320154 | -166.4880103 |
| PV(claims) | 360 | -216 | 144 |
| BEL | -56.22002564 | 33.73201538 | -22.48801025 |
| RA | 26.22002564 | -33.73201538 | -7.511989746 |
| CSM | 30 | 0 | 30 |

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - The table for option 2 uses the premiums of option 1. Under option 2 the reinsurance premium is 216, which is 33.73 less than 249.73. The direct premium falls by 60% of that saving, to 395.98.
> - With these premiums, the ceded contract has a best estimate liability, a risk adjustment and a contractual service margin of 0. The direct contract and the net position both have a margin of 9.76, and the net risk adjustment is 26.22. The answer shows a net margin of 30 and a negative net risk adjustment.

> [!quote]- Original answer (French)
>
> Option 1:Comme le coût de la coassurance est proportionnelle avec le direct, on va considérer que l'ajustment pour le risque de réclamation est lui aussi proportionnel
>
> | Option 1: Coassurance | Direct | Cédé | Net |
> |---|---|---|---|
> | VA(prime) | -416.2200256 | 249.7320154 | -166.4880103 |
> | VA(réclamations) | 360 | -216 | 144 |
> | PME | -56.22002564 | 33.73201538 | -22.48801025 |
> | AR | 26.22002564 | -15.73201538 | 10.48801025 |
> | MSC | 30 | -18 | 12 |
>
> Option 2:Comme le coût de la coassurance est non proportionnelle avec le direct, on ne peut pas considérer que l'AR de réassurance est proportionnelle dans ce cas, on peut estimer l'AR comme le coût de réassurance
>
> | Option 2: Coassurance | Direct | Cédé | Net |
> |---|---|---|---|
> | VA(prime) | -416.2200256 | 249.7320154 | -166.4880103 |
> | VA(réclamations) | 360 | -216 | 144 |
> | PME | -56.22002564 | 33.73201538 | -22.48801025 |
> | AR | 26.22002564 | -33.73201538 | -7.511989746 |
> | MSC | 30 | 0 | 30 |

## Part d (1 point)

Suggest which reinsurance option ILA Life should use. Justify your answer. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

Reinsurance option #2 seems to be the best option, since the net CSM created by the contract is higher than the CSM created by option 1, that is, 30 M versus 18 M.

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - The answer compares the net margin of 30 under option 2 with 18, which is the ceded margin under option 1. The net margin under option 1 is 12.
> - With option 2 corrected in part (c), the net margins are 12 for option 1 and 9.76 for option 2, so the reason given for option 2 doesn't hold.

> [!quote]- Original answer (French)
>
> L'option de réassurance #2 semble être la meilleure option comme la CSM nette qui est créée par le contrat est supérieur à la CSM qui est créée par l'option 1, soit 30 M versus 18 M.
