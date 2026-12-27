---
id: "cia-f1ila-2025s-q4"
exam: "Exam F1ILA"
topic: "Reinsurance"
learning_objective: "Principles of valuation – advanced topics"
difficulty: medium
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Reinsurance
  - Concepts/Risk+Transfer
  - Concepts/Net+of+Reinsurance
  - Concepts/Regulatory+Capital
  - Concepts/Layer+of+Insurance
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk2-f1ila
  content_hash: sha256:4e1ab9ec9f03b81b24c6f4e98951d6f0678363522e0c6e4238c3b103f12472ca
  sources:
    - "CIA, FCIA Exam 1 – Individual Life and Annuities, June 2025 paper and participants' solutions, Q4, sha256:1331621db94a21ad63e3cc2c111f2d714397df42f6b092946669757980b99ef7 — https://www.cia-ica.ca/publications/226013e/"
    - "OSFI, Life Insurance Capital Adequacy Test (2025), section 10.4 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-guideline-2025"
    - "CIA, FCIA Exam 1 – Individual Life and Annuities syllabus, learning objectives, sha256:ff0543bc33cd8d299931b668b66d589ebd03f5bc7595fd11ce67173d4e1a9097 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=848063&fid=848064"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ila/cia-f1ila-2025s-q4.md
---

GHI Life offers a range of life insurance policies in British Columbia. It has built a highly profitable business selling group life insurance to corporations over the past two years. The sales in this segment have surged significantly, raising concerns about potential mortality risk and the associated capital requirements. The senior management of GHI Life would like your team to create two proposals and give them the corresponding pros and cons so that they can make an informed decision.

To mitigate this mortality risk and reduce the capital requirement, your manager has proposed two reinsurance proposals:

Proposal #1: GHI Life enters into a coinsurance treaty with BCD Re, under which 50% of the mortality claims from this block of business would be shared with the reinsurer.

Proposal #2: GHI Life enters into a stop-loss reinsurance treaty with TUV Re, structured with the following terms:

| Reinsurer | TUV Re |
|---|---|
| Maximum retention | \$250,000 per life |
| Attachment point | 100% of expected claims |
| Limits | 50% of all covered claims in excess of the attachment point amount, up to a total maximum of \$75 million, with a maximum on any single life of \$125,000. |

The modelling team used its internal simulation model to project mortality claims. The following figure presents the distribution of mortality claims, with the x-axis representing dollar amounts in millions and the y-axis indicating frequency.

![Exhibit, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f1ila-2025s-q4-1.png)

This table summarizes the conditional tail expectations (CTE) derived from this distribution.

| CTE | Amount (in millions) |
|---|---|
| 0% | 50.0 |
| 50% | 69.5 |
| 90% | 101.7 |
| 95% | 113.2 |
| 99% | 134.9 |

Additional information

- The reinsurance costs quoted by BCD Re are eight times more than those of TUV Re.
- GHI Life wants to manage all the assets and reserve of this block of business.
- GHI Life would like to adopt one of the proposals to reduce its capital requirement.

Please use the textboxes in Brightspace to provide your answers to the following:

## Part a (3 points)

Explain the impacts of the following two items to GHI Life under the two proposals.

**(i)** Risk exposures

**(ii)** Profitability

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

**(i)**

Risk exposure:

With coinsurance: The exposure to mortality risk is reduced by using coinsurance. As soon as there is a claim, the reinsurer will cover 50% of the mortality benefit.

With stop-loss reinsurance: The exposure to mortality risk is also reduced by using this type of reinsurance. The mortality risk exposure that remains with this type of reinsurance is more than with coinsurance, since if mortality experience is as expected, the insurer will pay all the benefits. The same 50% is reinsured as under coinsurance, so coinsurance reduces the risk exposure more. In addition, there are maximums per insured under stop-loss reinsurance, which does not apply to coinsurance here.

**(ii)**

Profitability:

Coinsurance: Costs much more, 8x more, so it reduces the profitability of the product.

Stop-loss reinsurance: Much less expensive and still reduces mortality risk while protecting the surplus. The coverage is closely aligned with management's needs: protection of the surplus and of profits against claims fluctuations.

> [!quote]- Original answer (French)
>
> **(i)**
>
> Exposition au risque :
>
> Avec coassurance : L'exposition au risque de mortalité est réduite en utilisant la coassurance. Dès qu'il y a une réclamation, le réassureur va couvrir 50% de la prestation de mortalité.
>
> Avec réassurance en excédent : L'exposition au risque de mortalité est également réduite en utili-sant ce type de réassurance. L'exposition au risque de mortalité restante avec ce type de réassu-rance est plus qu'avec la coassurance puisque si l'expérience de mortalité est comme prévu, l'assureur va payer toutes les prestations. C'est le même % de 50% réassuré que la coassurance donc la coassurance réduit plus l'exposition au risque. De plus, il y a des maximums par assuré en réassurance excédent ce qui ne s'applique pas à la coassurance ici.
>
> **(ii)**
>
> Rentabilité :
>
> Coassurance : Coûte beaucoup plus cher 8x plus cher donc diminue la rentabilité du produit.
>
> Réassurance en excédent : Beaucoup moins cher et réduit tout de même le risque de mortalité tout en protégeant le surplus. La couverture est étroitement alignée sur les besoins de gestion : protec-tion de l'excédent et des bénéfices contre les fluctuations des réclamations.

## Part b (2 points)

Describe how each proposal impacts the distribution of mortality claims in the figure.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

1) Coinsurance would reduce all claims by 50%. The graph would therefore have a similar shape but more concentrated on the left of the graph, since 50% of all claims would be ceded.

2)

> [!quote]- Original answer (French)
>
> 1) La coassurance diminuerait toutes les réclamations de 50%. De ce fait, le graphique aurait une shape similaire mais davantage concentrée à la gauche du graphique comme toutes les réclamations seraient cédées à 50%.
>
> 2)

*Solution by Actuarial Notes (not yet checked by a person). The answer the CIA published stops before this point. Its figures are computed from the question's own data, not typed.*

**2) Stop-loss.** The left side of the distribution stays as it is, and the right side is pulled in towards the attachment point.

- **Up to \$50 million** (100% of expected claims), the reinsurer pays nothing. The curve doesn't change.
- **Above \$50 million**, GHI Life pays 50% of each extra dollar of covered claims. Total claims of \$100 million become \$75 million. The tail is half as long, and the curve just above \$50 million is about twice as high, because the same outcomes fall in half the width.
- **The limit** of \$75 million is reached when covered claims are \$200 million, which is beyond the right-hand end of the figure. Past that point GHI Life would again pay every extra dollar.

The effect on the tail averages, in \$ millions, if every claim is covered in full:

| CTE | Before reinsurance | After stop-loss | Paid by the reinsurer |
|---:|---:|---:|---:|
| 90% | 101.7 | 75.85 | 25.85 |
| 95% | 113.2 | 81.60 | 31.60 |
| 99% | 134.9 | 92.45 | 42.45 |

The expected cost also falls, but by less than under coinsurance, because claims below the attachment point aren't shared.

The real tail would be a little longer than this. The treaty covers at most \$250,000 of claims on one life, so the reinsurer pays no more than \$125,000 for a life. The part of a claim above \$250,000 stays with GHI Life.

**The difference between the two proposals.** Coinsurance shrinks the whole distribution towards zero and keeps its shape. Stop-loss changes the shape: it cuts the bad outcomes and leaves the ordinary ones alone.

## Part c (1 point)

Identify one concern in each proposal. Justify your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

Coinsurance: GHI wants to manage all the assets and reserves of this block of business. This condition is not met with coinsurance; GHI would have a reserve credit and its assets would be reduced.

Stop-loss reinsurance: In general, it is difficult to buy sufficient Stop Loss coverage each year to ensure an adequate distribution of risks and to balance premiums against claims. Must be renegotiated each year. Specific to our situation: The capital requirements will be reduced less than with coinsurance, since only the excess is reinsured.

> [!quote]- Original answer (French)
>
> Coassurance : GHI désire gérer tous les actifs et réserves de ce bloc d'affaires. Cette condition n'est pas rempli avec la coassurance, GHI aurait un crédit de réserve et ces actifs seraient diminuer.
>
> Réassurance en excédent : De façon générale, il est difficile de souscrire une couverture Stop Loss suf-fisante chaque année pour assurer une répartition adéquate des risques et équilibrer les primes par rapport aux réclamations. Doit être renégocier chaque année. Spécifiquement à notre situation : Les exigences de capital vont être moins diminuer qu'avec la coassurance puisque seulement réassurer en excédent.
