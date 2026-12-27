---
id: "cia-f2ila-2025f-q4"
exam: "Exam F2ILA"
topic: "Lapse"
learning_objective: "Relationship between the product features, risks, assumptions, and modelling"
difficulty: hard
type: multi-part
year: 2025
session: Fall
wiki_link:
  - Concepts/Lapse
  - Concepts/Mortality
  - Concepts/Experience+Study
  - Concepts/Underwriting
points: 9
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-6u-us2
  content_hash: sha256:15d9898b2760c38d3d20a9caaec7f5d667a5d9d49217907b71c31e35c9422d80
  sources:
    - "CIA Exam F2ILA Fall 2025 paper, Q4, sha256:1758ac29d5d8c16af0d0485c0d6190ee688b18d738e23b0ed0bab7669cf46907 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030#member=226097/F2-2025-2-ILA-EQ-EN-FR.pdf"
    - "CIA Exam F2ILA Fall 2025 sample solutions, Q4, sha256:880fdf7f68e116e903e03025c6ffc58b937155f5310fc7c8c083eab9604e44dc — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030#member=226097/Fall%202025%20F2ILA%20Exam%20Sample%20Solutions_clean.pdf"
    - "CIA Exam F2ILA Fall 2025 sample solutions workbook, Q4 tabs, sha256:fe8d47be4a752ab97abfeb4f7e7c441effd0dfe956fa7013845b43c08ed8787c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030#member=226097/F2ILA%20Sample%20solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2ila/cia-f2ila-2025f-q4.md
---

ILA Life is a life insurance company in Ontario specializing in individual life insurance products. ILA Life offers a Term 10 Renewable product that offers a 10-year, level-premium term life insurance product. The product features are as follows:

| | |
|---|---|
| Level premium period: | 10 years of guaranteed level premiums. |
| Renewable feature: | Automatic renewal without evidence of insurability. |
| Coverage amounts: | Available from \$100,000 to \$2,000,000. |
| Issue ages: | 25-55 years old. |
| Target market: | Middle-income families seeking affordable, temporary protection. |

Current pricing structure

For a typical \$300,000 coverage amount:

| | |
|---|---|
| Level-term premium: | \$1,000 annually (years 1-10). |
| Post-level premium: | \$10,000 annually (10x increase) starting year 11. |
| Annual increases: | 4% compound growth after year 11. |

Your team is reviewing the current assumptions of this Term 10 Renewable product. This table summarizes the actual experience of this product.

| Policy year | Number of surviving lives | Number of deaths | Number of withdrawals |
|---|---|---|---|
| 6 | 13,604 | 82 | 341 |
| 7 | 13,181 | 97 | 328 |
| 8 | 12,756 | 114 | 319 |
| 9 | 12,323 | 131 | 305 |
| 10 | 11,887 | 163 | 252 |
| 11\* | 2,472 | 72 | 195 |
| 12 | 2,205 | 65 | 163 |
| 13 | 1,977 | 57 | 125 |
| 14 | 1,795 | 48 | 100 |
| 15 | 1,647 | 62 | 76 |

\*9,000 policies lapsed just before entering the post-level term premium period at the beginning of policy year 11. You are given the following two tables with the current assumptions used since the product launched:

| Policy year | Actual mortality | Expected mortality | Actual/ expected mortality | Policy year | Actual lapse | Expected lapse | Actual/ expected lapse |
|---|---|---|---|---|---|---|---|
| 6 | | 0.00606 | | 6 | | 0.025 | |
| 7 | | 0.00742 | | 7 | | 0.025 | |
| 8 | | 0.00892 | | 8 | | 0.025 | |
| 9 | | 0.01064 | | 9 | | 0.025 | |
| 10 | | 0.01276 | | 10 | | 0.350 | |
| 11 | | 0.01510 | | 11 | | 0.100 | |
| 12 | | 0.01760 | | 12 | | 0.100 | |
| 13 | | 0.02066 | | 13 | | 0.100 | |
| 14 | | 0.02414 | | 14 | | 0.100 | |
| 15 | | 0.02803 | | 15 | | 0.100 | |

Information

- The decrements are assumed to occur uniformly over the year.

## Part a (4 points)

Complete the two tables above by calculating the actual-to-expected ratios for mortality and lapse rates by using the group exposure methodology. Please use the "F2ILA Q4a" tab in the Excel answer sheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

| Policy year | Exposure | Actual mortality | Expected mortality | Mortality |
|---|---|---|---|---|
|  |  |  |  | actual/ expected |
| 6 | 13433.5 | 0.61% | 0.61% | 100.73% |
| 7 | 13017 | 0.75% | 0.74% | 100.43% |
| 8 | 12596.5 | 0.91% | 0.89% | 101.46% |
| 9 | 12170.5 | 1.08% | 1.06% | 101.16% |
| 10 | 11761 | 1.39% | 1.28% | 108.62% |
| 11 | 2374.5 | 3.03% | 1.51% | 200.81% |
| 12 | 2123.5 | 3.06% | 1.76% | 173.92% |
| 13 | 1914.5 | 2.98% | 2.07% | 144.11% |
| 14 | 1745 | 2.75% | 2.41% | 113.95% |
| 15 | 1609 | 3.85% | 2.80% | 137.47% |

Exposure = lx-wx/2. 9000 not considered in wx because at the end

| Policy year | Exposure | Actual lapse | Expected lapse | Lapse |
|---|---|---|---|---|
|  |  |  |  | actual/ expected |
| 6 | 13563 | 3% | 3% | 100.57% |
| 7 | 13132.5 | 2% | 3% | 99.90% |
| 8 | 12699 | 3% | 3% | 100.48% |
| 9 | 12257.5 | 2% | 3% | 99.53% |
| 10 | 11805.5 | 78% | 35% | 223.92% |
| 11 | 2436 | 8% | 10% | 80.05% |
| 12 | 2172.5 | 8% | 10% | 75.03% |
| 13 | 1948.5 | 6% | 10% | 64.15% |
| 14 | 1771 | 6% | 10% | 56.47% |
| 15 | 1616 | 5% | 10% | 47.03% |

> [!quote]- Original answer (French)
>
> | Année d'assurance | Exposure | Mortalité réelle | Mortalité attendue | Mortalité |
> |---|---|---|---|---|
> |  |  |  |  | réelle/ attendue |
> | 6 | 13433.5 | 0.61% | 0.61% | 100.73% |
> | 7 | 13017 | 0.75% | 0.74% | 100.43% |
> | 8 | 12596.5 | 0.91% | 0.89% | 101.46% |
> | 9 | 12170.5 | 1.08% | 1.06% | 101.16% |
> | 10 | 11761 | 1.39% | 1.28% | 108.62% |
> | 11 | 2374.5 | 3.03% | 1.51% | 200.81% |
> | 12 | 2123.5 | 3.06% | 1.76% | 173.92% |
> | 13 | 1914.5 | 2.98% | 2.07% | 144.11% |
> | 14 | 1745 | 2.75% | 2.41% | 113.95% |
> | 15 | 1609 | 3.85% | 2.80% | 137.47% |
>
> Exposure = lx-wx/2. 9000 non considéré dans wx car a la fin
>
> | Année d'assurance | Exposure | Déchéance réelle | Déchéance attendue | Déchéance |
> |---|---|---|---|---|
> |  |  |  |  | réelle/ attendue |
> | 6 | 13563 | 3% | 3% | 100.57% |
> | 7 | 13132.5 | 2% | 3% | 99.90% |
> | 8 | 12699 | 3% | 3% | 100.48% |
> | 9 | 12257.5 | 2% | 3% | 99.53% |
> | 10 | 11805.5 | 78% | 35% | 223.92% |
> | 11 | 2436 | 8% | 10% | 80.05% |
> | 12 | 2172.5 | 8% | 10% | 75.03% |
> | 13 | 1948.5 | 6% | 10% | 64.15% |
> | 14 | 1771 | 6% | 10% | 56.47% |
> | 15 | 1616 | 5% | 10% | 47.03% |

## Part b (3 points)

Please use the textbox in Brightspace to provide your answers to the following questions:

For each of the following three periods, assess whether the current assumptions should be adjusted. Include an analysis of the results calculated in part (a) to justify your reasoning:

**(i)** (1 point) level term period (years 6-9)

**(ii)** (1 point) shock lapse period (year 10)

**(iii)** (1 point) post-level term period (years 11-15)

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

**(i)** Mortality

Actual/Expected ratio of about 100%, which is perfect. We do not need to adjust our mortality assumptions for these years.

Lapse

Actual/Expected lapse ratio of about 100%, which is perfect. We do not need to adjust our lapse assumptions for these years.

**(ii)** Mortality

A/E ratio of 108-109%. We could moderately adjust our mortality assumption to reflect the mortality deterioration due to the continuous departures, higher in this year than in the other years

Lapse

A/E lapse ratio of 224% in year 10. We clearly need to review our lapse assumption for this year, because it is more than double what we expected. We therefore need to reflect the lapses at the end of year 10, which were very large (9000 additional lapses at the end of the year). This is notably due to the premium increase of 10 times that starts in the 11th year

**(iii)** Mortality

The A/E mortality increased significantly, notably because of the departures of good insureds at the end of year 10. In short, the A/E mortality in year 11 is 200% and decreases to 137% in year 15. Consequently, we should adjust our expected mortality assumptions after the level period to reflect the mortality deterioration

Lapse

Our A/E lapse ratio for years 11-15 goes from 80% to 47%. We are far from the 100% we aim for. Consequently, we need to review our lapse assumption for this period because people lapsed less than expected. However, it should be noted that these low ratios are probably due to the fact that we had not estimated the lapses of the 10th year well (which could be seen with our very high A/E ratio in the 10th year of 224%).

> [!quote]- Original answer (French)
>
> **(i)** Mortalité
>
> Ratio Actual/Expecte denviron 100% ce qui est partfait. On na pas besoin dajuster nos hypothses de mortalité pour ces annes.
>
> Déchéance
>
> Ratio Actual/Expecte des decheances denviron 100% ce qui est partfait. On na pas besoin dajuster nos hypothses de dedecheance pour ces annes.
>
> **(ii)** Mortalité
>
> Ratio A/E de 108-109%. On pourrait ajuste moderement notre hypothese de mortalite pour reflecter la deterioration de mortalite du au depart continue dans lanne plus eleve que dans les autres années
>
> Déchéance
>
> Ratio A/E decheance de 224% a lanne 10. Il faut clairement revoir notre hypothse de decheance pour cette anne car plus du double de ce que a quoi on sattendait. Il faut donc refleter les decheance de la fin de lanne 10 qui etait tres importante (9000 lapse supplementaitre en fin danne). C'est notamemnt du a la hausse de prime qui 10 fois qui commence a la 11e année
>
> **(iii)** Mortalité
>
> La mortalite A/E a augmente significativement en raison des départs de bons assurés à la fin de lanne 10 notamment. Bref, Le A/E mortalite a lanne 11 est de 200% et diminue jusqua 137% a lanne 15. PAr consequent , il faurait ajuster nos hypothoses de mortality expexted apres la periode nivele pour refleter la deterioration de mortalité
>
> Déchéance
>
> Notre ratio a/e decheance annee 11-15 passe de 80% a 47%. On est loin du 100% qu'on vise. Par consequent il faut revoir notre hypothse de decheance pour cette periode car le monde ont lapser moins que prevue. Par contre il est a noter que ces faibles ratios sont probablement du au fait que nous n'avions pas bien estimer les dechenace de la 10e anne (ce qui etait possible de voir avec notre ratio A/E tres eleve de la 10e anne de 224%).

## Part c (2 points)

Your manager suggests, "As ILA Life plans to launch a new Term 10 Renewable product, it can modify the graded premium structure and use simplified underwriting at renewal to improve the mortality and lapse experience in post-level term periods."

Explain how these two approaches help ILA Life in this case.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

Indeed, these are both reasonable solutions

The use of graded premiums will create less of an increase of premium between the level period and the increasing period. This should decrease lapses in the first post-level year, although lapses afterwards may be higher than in the current case. With lower lapses, mortality deterioration will also be decreased. The use of simplified underwriting at the renewal period is a fair solution to policyholders, because those who have remained healthy will not be charged an unfairly high premium. It will have a positive impact on lapses, especially on healthy policyholders that the insurer wants to keep as clients. This will be particularily favorable to mortality experience, as the insurer will be able to increase retention of good risks.
