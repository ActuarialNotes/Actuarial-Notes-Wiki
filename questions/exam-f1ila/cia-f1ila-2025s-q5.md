---
id: "cia-f1ila-2025s-q5"
exam: "Exam F1ILA"
topic: "Contractual Service Margin"
learning_objective: "IFRS 17 financial reporting"
difficulty: hard
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Contractual+Service+Margin
  - Concepts/General+Measurement+Model
  - Concepts/Fulfilment+Cash+Flows
  - Concepts/Liability+for+Remaining+Coverage
  - Concepts/Appointed+Actuary
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-6u-us2
  content_hash: sha256:776dbee367ae1e1863ea356a90239abf2e083364ee91e62c6636621eff3a0c87
  sources:
    - "CIA, FCIA Exam 1 – Individual Life and Annuities, June 2025 paper and participants' solutions, Q5, sha256:1331621db94a21ad63e3cc2c111f2d714397df42f6b092946669757980b99ef7 — https://www.cia-ica.ca/publications/226013e/"
    - "IFRS 17 Insurance Contracts, as adopted in Commission Regulation (EU) 2021/2036, paragraphs 32, 38, 44, B65 and B66(d) — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32021R2036"
    - "CIA, FCIA Exam 1 – Individual Life and Annuities syllabus, learning objectives, sha256:ff0543bc33cd8d299931b668b66d589ebd03f5bc7595fd11ce67173d4e1a9097 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=848063&fid=848064"
    - "CIA, sample solutions workbook, sha256:d4a88e348e01f4c447adee6470e0d014777c17cf94232f7ddd0f2bd90ceaac13 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=708240&fid=708241#member=F1ILA%20Sample%20Solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1ila/cia-f1ila-2025s-q5.md
---

ILA Life is working on a new insurance product. Your team is working with the modelling team to calculate the contractual service margin (CSM) for this product at initial recognition. The following projections cover all cash flows within the contract boundary of the new product:

| | Year | Year | Year | Year | Year |
|---|---|---|---|---|---|
| | 1 | 2 | 3 | 4 | 5 |
| Premiums | 825,000 | 799,590 | 774,963 | 751,094 | 727,960 |
| Renewal commission | 0 | (39,980) | (38,748) | (37,555) | (36,398) |
| Maintenance expenses | (62,500) | (60,575) | (58,709) | (56,901) | (55,148) |
| Claims | (300,000) | (290,760) | (281,805) | (273,125) | (264,713) |
| CSM recognized for services provided | 250,415 | 252,410 | 254,422 | 256,449 | 258,492 |
| Release of risk adjustment | 30,000 | 29,076 | 28,181 | 27,313 | 26,472 |
| Recovery of acquisition cash flows | 162,592 | 163,888 | 165,194 | 166,510 | 167,837 |
| Amortization of acquisition cash flows | (162,592) | (163,888) | (165,194) | (166,510) | (167,837) |
| Investment income | 4,500 | 11,140 | 17,361 | 23,164 | 28,548 |
| Insurance financial expense | (3,600) | (8,912) | (13,889) | (18,531) | (22,839) |

Assumptions

- 20% of the maintenance expenses are non-directly attributable expenses.
- The acquisition commission is \$660,000 in Year 1.
- The acquisition expenses are \$200,000 in Year 1, and 62.5% of the acquisition expenses are non-directly attributable expenses.
- Premiums, renewal commission, acquisition commission and acquisition expenses are incurred at the beginning of the period.
- All other items are incurred at the end of the period.
- Risk adjustments are assumed to be 10% of expected claims.
- The discount rate is 4%.
- There is no tax.

Your associate calculated the CSM of \$994,985 at initial recognition under the general measurement approach.

## Part a (3 points)

Verify your associate's calculation of the CSM. Show all work. Please use the "F1ILA Q5a" tab in the Excel worksheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

| Year | 1 | 2 | 3 | 4 | 5 |  |
|---|---|---|---|---|---|---|
| Premiums | 825,000 | 799,590 | 774,963 | 751,094 | 727,960 | BOY |
| Acquisition commission | -660,000 |  |  |  |  | BOY |
| Renewal commission | 0 | -39,980 | -38,748 | -37,555 | -36,398 | BOY |
| Attr. acquisition expenses | -125,000 | 0 | 0 | 0 | 0 | BOY |
| Non-attr. acquisition expenses | -75,000 | 0 | 0 | 0 | 0 | BOY |
| Attributable maintenance expenses | -50,000 | -48,460 | -46,967 | -45,521 | -44,118 | EOY |
| Non-attributable maintenance expenses | -12,500 | -12,115 | -11,742 | -11,380 | -11,030 | EOY |
| Claims | -300,000 | -290,760 | -281,805 | -273,125 | -264,713 | EOY |
| RA | -30,000 | -29,076 | -28,181 | -27,313 | -26,471 | EOY |

| PV premium | 3,600,316 |
|---|---|
| PV Acq Comm | -660,000 |
| PV Renewal comm. | -138,766 |
| PV Attr. acq. expenses | -125,000 |
| PV Attr. maintenance expenses | -209,808 |
| PV Claims | -1,258,852 |
| PV RA | -125,885 |
| CSM | 1,082,004 |

The associate's calculation is not right. They should arrive at 1 082 004\$ as the initial CSM

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - The answer swaps the two parts of the acquisition expenses. The question says that 62.5% of the 200,000 is not directly attributable, so the attributable part is 75,000 and not 125,000.
> - With 75,000, the contractual service margin is 1,132,004 and not 1,082,004. The margins and acquisition cash flows released in the question's own table agree with this figure.

> [!quote]- Original answer (French)
>
> | Année | 1 | 2 | 3 | 4 | 5 |  |
> |---|---|---|---|---|---|---|
> | Primes | 825,000 | 799,590 | 774,963 | 751,094 | 727,960 | BOY |
> | Commission d'acquisition | -660,000 |  |  |  |  | BOY |
> | Commission de renouvellement | 0 | -39,980 | -38,748 | -37,555 | -36,398 | BOY |
> | Frais d'acquisition attr. | -125,000 | 0 | 0 | 0 | 0 | BOY |
> | Frais d'acquisition non-attr. | -75,000 | 0 | 0 | 0 | 0 | BOY |
> | Frais de gestion attribuable | -50,000 | -48,460 | -46,967 | -45,521 | -44,118 | EOY |
> | Frais de gestion non-attribuable | -12,500 | -12,115 | -11,742 | -11,380 | -11,030 | EOY |
> | Réclamations | -300,000 | -290,760 | -281,805 | -273,125 | -264,713 | EOY |
> | RA | -30,000 | -29,076 | -28,181 | -27,313 | -26,471 | EOY |
>
> | PV prime | 3,600,316 |
> |---|---|
> | PV Comm Acq | -660,000 |
> | PV Comm renouv. | -138,766 |
> | PV Frais d'acq attr. | -125,000 |
> | PV Frais de gestion attr. | -209,808 |
> | PV Réclamation | -1,258,852 |
> | PV RA | -125,885 |
> | MSC | 1,082,004 |
>
> Le calcul de l'associé n'est pas bon. Il devrait arriver au résultat de 1 082 004\$ comme MSC initiale

## Part b (2 points)

Assume all events occur as expected. Calculate the statement of profit or loss. Show all work. Please use the "F1ILA Q5b" tab in the Excel worksheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

| Year | 1 | 2 | 3 | 4 | 5 |  |
|---|---|---|---|---|---|---|
| Premiums | 825,000 | 799,590 | 774,963 | 751,094 | 727,960 | BOY |
| Acquisition commission | -660,000 |  |  |  |  | BOY |
| Renewal commission | 0 | -39,980 | -38,748 | -37,555 | -36,398 | BOY |
| Attr. acquisition expenses | -125,000 | 0 | 0 | 0 | 0 | BOY |
| Non-attr. acquisition expenses | -75,000 | 0 | 0 | 0 | 0 | BOY |
| Attributable maintenance expenses | -50,000 | -48,460 | -46,967 | -45,521 | -44,118 | EOY |
| Non-attributable maintenance expenses | -12,500 | -12,115 | -11,742 | -11,380 | -11,030 | EOY |
| Claims | -300,000 | -290,760 | -281,805 | -273,125 | -264,713 | EOY |
| RA | -30,000 | -29,076 | -28,181 | -27,313 | -26,471 | EOY |

| PV premium | 3,600,316 |
|---|---|
| PV Acq Comm | -660,000 |
| PV Renewal comm. | -138,766 |
| PV Attr. acq. expenses | -125,000 |
| PV Attr. maintenance expenses | -209,808 |
| PV Claims | -1,258,852 |
| PV RA | -125,885 |
| CSM | 1,082,004 |

I assume that it amortizes linearly, since it looks like the pattern in the table above

| Future service | 1500 | 1000 | 600 | 300 | 100 |
|---|---|---|---|---|---|
| Current service | 500 | 400 | 300 | 200 | 100 |
| Amort % | 33% | 40% | 50% | 67% | 100% |

|  | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| BOY CSM | 0 | 750,190 | 468,118 | 243,422 | 84,386 |
| NB | 1,082,004 | 0 | 0 | 0 | 0 |
| Interest | 43,280 | 30,008 | 18,725 | 9,737 | 3,375 |
| Amort | -375,095 | -312,079 | -243,422 | -168,772 | -87,762 |
| EOY CSM | 750,190 | 468,118 | 243,422 | 84,386 | 0 |

Income statement using the data in the table above. I disregard my CSM calculations, since it is not specified to take the corrected CSM.

|  | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Release of CSM | 250,415 | 252,410 | 254,422 | 256,449 | 258,492 |
| Release of Risk Adjustment | 30,000 | 29,076 | 28,181 | 27,313 | 26,472 |
| Expected Claims | 300,000 | 290,760 | 281,805 | 273,125 | 264,713 |
| Expected Expenses | 50,000 | 48,460 | 46,967 | 45,521 | 44,118 |
| Recovery of Acquisition Cash Flows | 162,592 | 163,888 | 165,194 | 166,510 | 167,837 |
| Insurance Service Revenue | 793,007 | 784,594 | 776,569 | 768,918 | 761,632 |

| Claims Incurred | -300,000 | -290,760 | -281,805 | -273,125 | -264,713 |
|---|---|---|---|---|---|
| Expenses Incurred | -50,000 | -48,460 | -46,967 | -45,521 | -44,118 |
| Amortization of Acquisition Cash Flows | -162,592 | -163,888 | -165,194 | -166,510 | -167,837 |
| Insurance Service Expense | -512,592 | -503,108 | -493,966 | -485,156 | -476,668 |

Total Insurance service · 280,415 · 281,486 · 282,603 · 283,762 · 284,964

Other Expense · -87,500 · -12,115 · -11,742 · -11,380 · -11,030

| Investment Income | 4,500 | 11,140 | 17,361 | 23,164 | 28,548 |
|---|---|---|---|---|---|
| Insurance Finance Expense | -3,600 | -8,912 | -13,889 | -18,531 | -22,839 |
| Financial Gain/Loss | 900 | 2,228 | 3,472 | 4,633 | 5,709 |

Profit or Loss · 193,815 · 271,599 · 274,333 · 277,015 · 279,643

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - The other expense in year 1 uses the same swapped split. It should be -137,500, which is 125,000 of acquisition expenses and 12,500 of maintenance expenses that aren't directly attributable.
> - The profit in year 1 is therefore 143,815 and not 193,815. The other years are right.

> [!quote]- Original answer (French)
>
> | Année | 1 | 2 | 3 | 4 | 5 |  |
> |---|---|---|---|---|---|---|
> | Primes | 825,000 | 799,590 | 774,963 | 751,094 | 727,960 | BOY |
> | Commission d'acquisition | -660,000 |  |  |  |  | BOY |
> | Commission de renouvellement | 0 | -39,980 | -38,748 | -37,555 | -36,398 | BOY |
> | Frais d'acquisition attr. | -125,000 | 0 | 0 | 0 | 0 | BOY |
> | Frais d'acquisition non-attr. | -75,000 | 0 | 0 | 0 | 0 | BOY |
> | Frais de gestion attribuable | -50,000 | -48,460 | -46,967 | -45,521 | -44,118 | EOY |
> | Frais de gestion non-attribuable | -12,500 | -12,115 | -11,742 | -11,380 | -11,030 | EOY |
> | Réclamations | -300,000 | -290,760 | -281,805 | -273,125 | -264,713 | EOY |
> | RA | -30,000 | -29,076 | -28,181 | -27,313 | -26,471 | EOY |
>
> | PV prime | 3,600,316 |
> |---|---|
> | PV Comm Acq | -660,000 |
> | PV Comm renouv. | -138,766 |
> | PV Frais d'acq attr. | -125,000 |
> | PV Frais de gestion attr. | -209,808 |
> | PV Réclamation | -1,258,852 |
> | PV RA | -125,885 |
> | MSC | 1,082,004 |
>
> Je prends l'hypothèse que ça s'amortit linéairement puisque ça ressemble au pattern du tableau ci haut
>
> | Service future | 1500 | 1000 | 600 | 300 | 100 |
> |---|---|---|---|---|---|
> | Service courant | 500 | 400 | 300 | 200 | 100 |
> | Amort % | 33% | 40% | 50% | 67% | 100% |
>
> |  | 1 | 2 | 3 | 4 | 5 |
> |---|---|---|---|---|---|
> | BOY CSM | 0 | 750,190 | 468,118 | 243,422 | 84,386 |
> | NB | 1,082,004 | 0 | 0 | 0 | 0 |
> | Interest | 43,280 | 30,008 | 18,725 | 9,737 | 3,375 |
> | Amort | -375,095 | -312,079 | -243,422 | -168,772 | -87,762 |
> | EOY CSM | 750,190 | 468,118 | 243,422 | 84,386 | 0 |
>
> États des résultats en utilisant les données du tableau ci-haut. Je fais abstraction de mes calcul de CSM puisque ce n'est pas spécifié de prendre la CSM corrigée.
>
> |  | 1 | 2 | 3 | 4 | 5 |
> |---|---|---|---|---|---|
> | Release of CSM | 250,415 | 252,410 | 254,422 | 256,449 | 258,492 |
> | Release of Risk Adjustment | 30,000 | 29,076 | 28,181 | 27,313 | 26,472 |
> | Expected Claims | 300,000 | 290,760 | 281,805 | 273,125 | 264,713 |
> | Expected Expenses | 50,000 | 48,460 | 46,967 | 45,521 | 44,118 |
> | Recovery of Acquisition Cash Flows | 162,592 | 163,888 | 165,194 | 166,510 | 167,837 |
> | Insurance Service Revenue | 793,007 | 784,594 | 776,569 | 768,918 | 761,632 |
>
> | Claims Incurred | -300,000 | -290,760 | -281,805 | -273,125 | -264,713 |
> |---|---|---|---|---|---|
> | Expenses Incurred | -50,000 | -48,460 | -46,967 | -45,521 | -44,118 |
> | Amortization of Acquisition Cash Flows | -162,592 | -163,888 | -165,194 | -166,510 | -167,837 |
> | Insurance Service Expense | -512,592 | -503,108 | -493,966 | -485,156 | -476,668 |
>
> Total service d'Assurance · 280,415 · 281,486 · 282,603 · 283,762 · 284,964
>
> Other Expense · -87,500 · -12,115 · -11,742 · -11,380 · -11,030
>
> | Investment Income | 4,500 | 11,140 | 17,361 | 23,164 | 28,548 |
> |---|---|---|---|---|---|
> | Insurance Finance Expense | -3,600 | -8,912 | -13,889 | -18,531 | -22,839 |
> | Financial Gain/Loss | 900 | 2,228 | 3,472 | 4,633 | 5,709 |
>
> Profit or Loss · 193,815 · 271,599 · 274,333 · 277,015 · 279,643

## Part c (2 points)

Your manager reviews the calculations and comments that the mortality assumptions seem overly optimistic. However, since they fall within the acceptable range, no further adjustments are suggested. One year later, the actual mortality experience turns out to be worse than expected. In view of this, your manager recommends revising the mortality assumptions to better reflect the worse-than-expected experience.

Explain the impact(s) on the CSM and the profit and loss statement if the mortality assumptions are updated in this case. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

An update to the mortality assumption changes future service, so the CSM would be affected. For example, if the update is an increase of 100\$ in the reserve, then there would be a decrease of 100\$ in the CSM (here we take into account that there is a remaining CSM of at least 100\$). The impact on the P&L would be a decrease in the CSM amortization following the reduction in the CSM. The impact on the amortization would be visible from the period of the update. If the update also has an impact on the current period's service, it could also have a P&L impact of that amount.

> [!quote]- Original answer (French)
>
> Une mise à jour de l'hypothèse de mortalité vient changer le service futur, donc la CSM serait affectée. Par exemple si la MAJ est une hausse de 100\$ de la réserve, alors il y aurait une baisse de 100\$ dans la CSM (ici on tient compte du fait qu'il y a une CSM restante d'au moins 100\$). L'impact au P&L serait une baisse de l'amortissement de CSM suite à la réduction de la CSM. L'impact sur l'amortissement serait visible dès la période de la MAJ. Si la MAJ a également un impact sur le service de la période courante, il pourrait également avoir un impact P&L de ce montant.

## Part d (2 points)

Your associate has summarized the expense data of all the products and created the following table for the disclosure in the Appointed Actuary's report (AAR) pertaining to expenses under IFRS 17. The total directly attributable expenses under IFRS 17 are \$420 million.

| | Year 2024 |
|---|---|
| Total company expenses (annual expenses in the current year) as shown in the annual statement | \$800M |
| Annual expenses in the current year related to IFRS 9 Investment Contracts, IFRS 15 Service Contracts and other IFRS standards | \$300M |
| Total company expenses excluding expenses related to IFRS 9, IFRS 15, etc. (expenses that are potentially within the scope of IFRS 17) | \$500M |

You review your associate's table before sending it to the Appointed Actuary.

Suggest what should be included and mentioned in the AAR pertaining to expenses under IFRS 17. Justify your answer. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

There are data missing from the associate's table. The table should include:

1. Total company expenses during the financial reporting period as shown in the annual statement

2. Total expenses related to other applicable IFRS standards such as:

a. IFRS 9 Investment contracts

b. IFRS 15 Service contracts

c. Other IFRS standards (expenses that are not within the scope of IFRS 17)

3. Residual expenses potentially related to IFRS 17 ((1) - (2))

4. IFRS 17 directly attributable expenses during the financial reporting period

5. Percentage of directly attributable expenses (4/3)

The associate should therefore add a row for the directly attributable expenses of 420M and a row for the % of directly attributable expenses, which is 420/500 = 84%.

The AAR would also include qualitative comments on whether the expense items in the grey area are considered directly attributable expenses or not.

> [!quote]- Original answer (French)
>
> Il y a des données manquantes dans le tableau de l'associé. Le tableau devrait inclure :
>
> 1. Dépenses totales de l'entreprise au cours de la période de déclaration financière indiqué dans le re-levé annuel
>
> 2. Dépenses totales liées à d'autres normes IFRS applicables telles que :
>
> a. IFRS 9 Contrats d'investissement
>
> b. IFRS 15 Contrats de service
>
> c. Autres normes IFRS (charges qui ne relèvent pas de l'IFRS 17)
>
> 3. Dépenses résiduelles potentiellement liées à l'IFRS 17 ((1) - (2))
>
> 4. Dépenses directement attribuables de l'IFRS 17 pendant la période de déclaration financière
>
> 5. Pourcentage des dépenses directement attribuables (4/3)
>
> L'associé devrait donc ajouter une ligne pour les dépenses directement attribuable de 420M et une ligne pour le % des dépenses directement attribuables soit 420/500 = 84%.
>
> Le RAD comporterait également des commentaires qualitatifs à savoir si les postes de charges dans la zone grise sont considérés comme des charges directement attribuables ou non.
