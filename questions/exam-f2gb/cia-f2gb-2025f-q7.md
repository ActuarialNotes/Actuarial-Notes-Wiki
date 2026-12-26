---
id: "cia-f2gb-2025f-q7"
exam: "Exam F2GB"
topic: "Waiver of Premium"
learning_objective: "Experience studies and predictive modelling"
difficulty: medium
type: multi-part
year: 2025
session: Fall
wiki_link:
  - Concepts/Waiver+of+Premium
  - Concepts/Mortality
  - Concepts/Experience+Study
  - Concepts/Group+Long-Term+Disability+Termination+Study
points: 8
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-v1
  content_hash: sha256:4a50a911c34c7b057e97c0a31229091d99934414bbf94e84aab4af6a7e626e42
  sources:
    - "CIA, Exam F2GB, Fall 2025, question paper, sha256:ec83b0e8af4be5130b65f32526e168ce09e8fa485502b099cd252df2c41d7689 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839033&fid=839034#member=226098e/F2-2025-2-GB-EQ-EN-FR.pdf"
    - "CIA, Exam F2GB, Fall 2025, sample solutions, sha256:9cefce48a621308130653afcf06309b66d878e55b50a80e57b9fd798d937183e — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839033&fid=839034#member=226098e/Fall%202025%20F2GB%20Exam%20Sample%20Solutions_clean.pdf"
    - "CIA, Exam F2GB, Fall 2025, sample solutions workbook, sha256:cb9d557e1a606eaaa250643b40d4af979b55bc25b0c541a80b3c59dd636aaaef — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839033&fid=839034#member=226098e/F2GB%20Sample%20solutions.xlsx"
    - "CIA, group life waiver of premium study, 2020 (220015e), sha256:781098283391cc8ab20707f8145a9a04ae5aa9da8bf6ecfda23396446908dcf7 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35655&fid=15713"
    - "CIA, group long-term disability termination study, 2009-2015 (219012e), sha256:e273f3a86b3f0dd14059d0af138eb02451c4d11543516c8840db8f5dfcd2e0f0 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35487&fid=15359"
  open_findings: 1
  open_critical: 0
  log: .verify/questions/exam-f2gb/cia-f2gb-2025f-q7.md
---

You are working at a large insurance company, and you have been asked to provide analysis and commentary on the firm's waiver of premium liabilities. To provide background on waiver of premium liabilities, you used the following two charts from the CIA Group Life Waiver Study Based on 2009-2015 Canadian Group LTD Termination Experience Report, published in January 2020:

![Exhibit, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f2gb-2025f-q7-1.png)

![Exhibit, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f2gb-2025f-q7-2.png)

As part of your analysis and commentary, you have been asked to address the following questions. Please use the textbox in Brightspace to provide your answers.

## Part a (2 points)

Describe the basis for the waiver of premium liabilities used in the CIA experience report, including the formula, general assumptions and data sources.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

The life insurance waiver liability levels are calculated per 1 000 \$ of face amount. The liability levels are calculated using a discount rate of 2 %. Data from 16 Canadian insurers.

The liability was calculated according to the following assumptions:

Life insurance coverage to age 65;

The majority, i.e., more than 99 %, of life insurance policies providing for waiver of premium follow a definition of disability under the LTD and offer protection for a similar period (age 65) The formula used is as follows:

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f2gb-2025f-q7-3.png)

- The interest discount rate is 2 % (v = 1/1,02).
- x = age at the onset of disability.
- n = time between the date of onset of disability and the end of the benefit.
- k = duration since the date of onset of disability, with a maximum value of duration k at the time of valuation.
- p(T) = probability of survival to both decrements (withdrawals and deaths) between x+k and x+n.
- q(d) = probability of death between age x+n and x+n+1.

> [!quote]- Original answer (French)
>
> Les niveaux de passif des exonérations en assurance vie sont calculés par tranche de 1 000 \$ de capital assuré. Les niveaux de passif sont calculés à l'aide d'un taux d'actualisation de 2 %. Données provenant de 16 assureurs canadiens.
>
> Le passif a été calculé selon les hypothèses suivantes :
>
> Couverture d'assurance-vie jusqu'à 65 ans;
>
> La majorité, soit plus de 99 %, des polices d'assurance vie prévoyant l'exonération des primes suivent une définition de l'invalidité aux termes de l'ILD et offrent une protection pour une période semblable (65 ans) La formule utilisée est la suivante :
>
> ![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f2gb-2025f-q7-3.png)
>
> - Le taux d'actualisation de l'intérêt est de 2 % (v = 1/1,02).
> - x = âge au début de l'invalidité.
> - n = délai entre la date au début de l'invalidité et la fin de la prestation.
> - k = durée depuis la date de début de l'invalidité avec une valeur maximale de durée k au moment de l'évaluation.
> - p(T) = probabilité de survie aux deux diminutions (retraits et décès) entre x+k et x+n.
> - q(d) = probabilité de décès entre l'âge x+n et x+n+1.

## Part b (2 points)

Referencing death and recovery rates, please explain why the 1970 SOA (Krieger) waiver liability per \$1,000 face amount line by duration since disability (green dotted) is higher than the 2005 SOA line (solid green) and the CIA 2009-2015 (rest of Canada) (solid red).

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

1970 SOA (Krieger) waiver liabilities are higher than the 2005 SOA waiver liabilities and the CIA 2009-2015 (ROC) liabilities because US experience is much different than Canada and mortality & recovery has improved over time. US experience displays much higher mortality (approx. 350% higher) than Canada while their recoveries are half that of Canada due to stricter US disability definitions and different claim adjudication practices. For example, a common elimination period is 4 months in Canada vs. 9 months in the US, which influences the recovery rates. And the Krieger table waiver liabilities are higher than the 2005 SOA waiver liabilities because the updated 2005 table includes modern workforce demographics (female exposure increased from 15% to 39%), and overall mortality and morbidity experience has improved over time.

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - The CIA's study puts U.S. mortality of disabled lives at about 350% *of* Canadian rates, which is 250% higher, not 350% higher.

## Part c (2 points)

Explain the differences between the 1970 SOA (Krieger) and CIA waiver liability studies.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

Population differences : US vs. Canadian population

Krieger 1970 is unisex while CIA separate males and females

Krieger tables use margin in waiver liabilities vs. CIA waives have no margin

CIA has CiD impact from own occ. to any occ.

CIA distinction between Regions (QC vs. ROC) while SOA does not vary by region

Defintion of LTD is different, methodology is also different

Number of Exposures is different

## Part d (2 points)

Referencing the most recent CIA study's death and recovery rates, contrast the rest-of-Canada versus CIA Quebec results and provide explanations of the differences.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

Quebec stands apart from the experience of the rest of Canada. In QC, incidence rates are higher. Recovery rates are much higher, especially in the early durations (recovery 250 % higher). Mortality rates are lower at the start of disability in QC and higher afterwards (beyond 24 months). The reasons that may explain the differences are as follows: different contract provisions (for example, regarding the elimination period), different disability management practices, demographic differences (for example, regarding the prevalence of certain illnesses such as mental disorders), presence of an STD plan (69 % in QC vs 51 % in the rest of Canada), taxable or non-taxable benefits, state of the economy and employment status.

> [!quote]- Original answer (French)
>
> Le Québec se distingue de l'expérience du reste du Canada. Au QC, les taux d'incidence sont plus élevés. Les taux de rétablissement sont beaucoup plus élevés, surtout dans les premières durées (rétablissement 250 % plus élevé). Les taux de mortalité sont plus faibles au début de l'invalidité au QC et plus élevés ensuite (au-delà de 24 mois). Les raisons qui peuvent expliquer les différences sont les suivantes : clauses de contrat différentes (par exemple au niveau du délai de carence), différentes pratiques de gestion des invalidités, différences démographiques (par exemple au niveau de la prévalence de certaines maladies comme les troubles mentaux), présence d'un régime ICD (69 % au QC vs 51 % au reste du Canada), prestations imposables ou non, niveau de l'économie et du statut d'emploi.
