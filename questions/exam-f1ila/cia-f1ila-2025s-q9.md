---
id: "cia-f1ila-2025s-q9"
exam: "Exam F1ILA"
topic: "Stochastic Reserving"
learning_objective: "Principles of valuation – advanced topics"
difficulty: medium
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Stochastic+Reserving
  - Concepts/Guaranteed+Minimum+Death+Benefit
  - Concepts/Hedging
  - Concepts/Reserve
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:7041d6b89d63ae02f73d27df8a4ab29174d4e9ffba26eb8786733b112f558d86
  sources:
    - "CIA, FCIA Exam 1 – Individual Life and Annuities, June 2025 paper and participants' solutions, Q9, sha256:1331621db94a21ad63e3cc2c111f2d714397df42f6b092946669757980b99ef7 — https://www.cia-ica.ca/publications/226013e/"
    - "CIA, FCIA Exam 1 – Individual Life and Annuities syllabus, learning objectives, sha256:ff0543bc33cd8d299931b668b66d589ebd03f5bc7595fd11ce67173d4e1a9097 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=848063&fid=848064"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ila/cia-f1ila-2025s-q9.md
---

The sales of variable annuity products have surged over 30% this year due to the strong increase in equity markets in Canada. In response, KLM Life plans to launch a new variable annuity product, called "VA Supreme", with a guaranteed minimum death benefit (GMDB) rider. Your manager is working on estimating the cash flow projections for this product to determine if any change in pricing assumptions will be needed. Below is a summary of the key assumptions, the types of guarantees, and other important data related to this rider:

Assumptions and data for VA Supreme

The contract details are as follows:

- It is a 30-year single premium contract.
- The management charge of 2% per year is applied monthly.

Two types of guarantees are available for policyholders to choose.

1. Return of premium (ROP): The guarantee is the return of premium paid on death. The margin offset is charged 20 basis points per year, applied monthly.

2. 3% Accumulation Rate (3% AR): The guarantee starts at 100% of premium, increasing by 3% compounded at each year-end. The margin offset is charged 80 basis points per year, applied monthly.

Your team has used the following details for simulations:

- The stock returns are assumed to follow the lognormal distribution.
- The parameters are calibrated based on 10-year TSX data.
- The same 1,000 simulations of the stock return process are used for all projections.
- All the cash flows are discounted at the risk-free rate of interest of 4% per year.

Two risk management approaches are used to calculate the reserves and the capital requirements:

- actuarial approach
- dynamic hedging approach

For the dynamic hedging approach, the following assumptions are used:

- A volatility of 20% per year.
- A risk-free interest rate of 4% per year.
- The hedge is rebalanced monthly.

The following two risk measures are used:

- quantile
- conditional tail expectation (CTE)

Other data

- Industrial mortality tables are used.

Your associate has performed the simulations and calculated the net present values of liability based on the assumptions and the data. The results are summarized in the following tables:

![Table, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f1ila-2025s-q9-1.png)

![Table, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f1ila-2025s-q9-2.png)

Your associate has provided the following four comments:

Comment #1:

The guarantee with 3% AR should have higher tail risk than the guarantee with ROP.

Comment #2:

On average, the profitability of the guarantee with ROP is higher than the guarantee with 3% AR.

Comment #3:

On average, the profitability under the dynamic hedging approach is higher than the actuarial approach.

Comment #4:

If the capital requirement is set at CTE99%, then the capital under the dynamic hedging approach will be larger than the capital under the actuarial approach.

Please use the textboxes in Brightspace to provide your answers to the following:

## Part a (4 points)

Verify each comment.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

Comment 1: Indeed, the 3% AR guarantee should represent a higher risk than the guarantee with return of premium, since the amount of the guarantee increases by 3% each year. It therefore costs more than if the guarantee stays at 100% of the premium. This can be proved by looking at the figures: the 99% quantile of the ROP (Act) = -0.0160 vs the 99% quantile of the 3% AR (Act) = 2.6817. The value of 2.6817 > -0.0160, which proves that the tail risk is higher. Similar observations can be made by comparing the CTE of the 2 products.

Comment 2: This is not accurate. When we compare the CTE 0% (which represents the mean of the scenarios), both for the actuarial method and for dynamic hedging, the CTE 0% is smaller for the 3% AR guarantee than for the ROP guarantee. It is therefore the 3 % AR guarantee that would on average be more profitable.

Comment 3: This is not accurate. When we compare the CTE 0% (which represents the mean of the scenarios) for the ROP, the actuarial method is smaller than dynamic hedging, so on average more profitable. The same observation can be made for the 3% AR guarantee, CTE 0% ACT &lt; CTE 0% Dynamic hedging.

Comment 4: This is not accurate. For the ROP guarantee, if we compare CTE 99% Act = 0.9144 > CTE

99% Dyn. Hedg. = -0.0125. The capital for the actuarial method would therefore be higher than for the dynamic hedging approach.

The same observation can be made for the 3% AR guarantee.

> [!quote]- Original answer (French)
>
> Commentaire 1 : En effet, la garantie TA de 3% devrait représenter un risque plus élevé que la garantie avec remboursement de prime puisque le montant de la garantie augmente de 3% chaque année. Ça coute donc plus cher que si la garantie reste à 100% de la prime. On peut le prouver en regardant les chiffres, le quantile 99% de la RP (Act) = -0.0160 vs le quantile 99% de la TA 3% (Act) = 2.6817. La va-leur de 2.6817 > -0.0160 ce qui prouve que le risque extrême est plus élevé. Les constats similaires peuvent être fait en comparant l'ECU des 2 produits.
>
> Commentaire 2 : Ce n'est pas exact, lorsqu'on compare l'ECU 0% (ce qui représente la moyenne des scénarios) autant pour la méthode actuarielle que la couverture dynamique, l'ECU 0% est plus petit pour la garantie TA 3% que pour la garantie RP. C'est donc la garantie TA 3 % qui serait en moyenne plus rentable.
>
> Commentaire 3 : Ce n'est pas exact, lorsqu'on compare l'ECU 0% (ce qui représente la moyenne des scénarios) pour la RP, la méthode actuarielle est plus petite que la couverture dynamique donc en moyenne plus rentable. Le même constat peut être fait pour la garantie TA 3%, l'ECU 0% ACT &lt; ECU 0% Couverture dynamique.
>
> Commentaire 4 : Ce n'est pas exact. Pour la garantie RP, si on compare ECU 99% Act = 0.9144 > ECU
>
> 99% Couv. Dyn. = -0.0125. Le capital pour la méthode actuarielle serait donc plus élevé que l'approche de couverture dynamique.
>
> Même constat pour la garantie TA 3% peuvent être fait.

## Part b (3 points)

Your manager intends to update some assumptions and rerun the simulation. Your manager asks you for suggestions.

Suggest three enhancements to this simulation model. Justify your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

1. I would use data over a period longer than 10 years to calibrate the parameters, to make sure that several economic cycles are covered.

2. I would run more than 1000 simulations, since with only 1000 simulations there is a non-negligible risk of random sampling error.

3. I would use a blend of the industry mortality tables and the company's experience, according to the credibility of the company's data. Would give an assumption more representative of future mortality experience

> [!quote]- Original answer (French)
>
> 1. J'utiliserais des données sur une période plus longue que 10 ans pour calibrer les paramètres pour m'assurer de couvrir plusieurs cycles économiques.
>
> 2. Je ferais plus de 1000 simulations puisqu'avec seulement 1000 simulations il y a un risque non né- gligeable d'erreur aléatoire d'échantillonnage.
>
> 3. J'utiliserais un mélange entre les tables de mortalité du secteur et l'expérience de la compagnie se-lon la crédibilité des données de la compagnie. Permettrait d'avoir une hypothèse plus représenta-tive de l'expérience futur de mortalité
