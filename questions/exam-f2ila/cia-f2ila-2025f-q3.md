---
id: "cia-f2ila-2025f-q3"
exam: "Exam F2ILA"
topic: "Experience Study"
learning_objective: "Actuarial requirements of product implementation and monitoring"
difficulty: medium
type: multi-part
year: 2025
session: Fall
wiki_link:
  - Concepts/Experience+Study
  - Concepts/Mortality
  - Concepts/Underwriting
points: 8
verification:
  status: in_review
  confidence: null
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk2-f2ila
  content_hash: sha256:eeeea24bfce3e27f6158de64a1673bda5c48fbcfd5ca70c10229ab53cd753723
  sources:
    - "CIA Exam F2ILA Fall 2025 paper, Q3, sha256:1758ac29d5d8c16af0d0485c0d6190ee688b18d738e23b0ed0bab7669cf46907 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030#member=226097/F2-2025-2-ILA-EQ-EN-FR.pdf"
    - "CIA Exam F2ILA Fall 2025 sample solutions, Q3, sha256:880fdf7f68e116e903e03025c6ffc58b937155f5310fc7c8c083eab9604e44dc — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030#member=226097/Fall%202025%20F2ILA%20Exam%20Sample%20Solutions_clean.pdf"
    - "CIA Exam F2ILA Fall 2025 sample solutions workbook, Q3 tabs, sha256:fe8d47be4a752ab97abfeb4f7e7c441effd0dfe956fa7013845b43c08ed8787c — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030#member=226097/F2ILA%20Sample%20solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f2ila/cia-f2ila-2025f-q3.md
---

ILA Life requests you to conduct a mortality experience study for a portfolio of whole life insurance policies sold to male smokers, all issued at age 55. The objective is to assess how actual mortality compares to expected mortality based on the CIA 2014 individual mortality table (male smoker rates). All policies were in force for the full duration of the study period, and deaths are assumed to occur uniformly over the year.

You are given the following data:

| x | $l_{x}$ | $d_{x}$ | $w_{x}$ | $q_{x}^{e}$ | $B_{l55}$ | $B_{\mathrm{dx}}$ | $B_{\mathrm{wx}}$ |
|---|---|---|---|---|---|---|---|
| 55 | 14,765 | 24 | 2 | 0.002257 | 1,250 | 1,225 | 1,250 |
| 56 | 14,707 | 30 | 5 | 0.002790 | | 1,225 | 1,250 |
| 57 | 14,634 | 37 | 4 | 0.003398 | | 1,200 | 1,250 |
| 58 | 14,553 | 46 | 5 | 0.004114 | | 1,175 | 1,250 |
| 59 | 14,459 | 56 | 7 | 0.004963 | | 1,150 | 1,250 |
| 60 | 14,350 | 68 | 3 | 0.005954 | | 1,150 | 1,250 |
| 61 | 14,232 | 80 | 2 | 0.007062 | | 1,125 | 1,250 |
| 62 | 14,100 | 94 | 7 | 0.008289 | | 1,075 | 1,250 |
| 63 | 13,941 | 109 | 4 | 0.009619 | | 1,100 | 1,250 |
| 64 | 13,769 | 124 | 1 | 0.011106 | | 1,075 | 1,250 |
| 65 | 13,584 | 141 | 3 | 0.012771 | | 1,050 | 1,250 |
| Total | | 809 | 43 | | | | |

Notations x represents age.

![Equation, as the CIA printed it](https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main/Media/Attachments/cia-f2ila-2025f-q3-1.png)

| | |
|---|---|
| $B_{l55}$ | denotes the average benefit in force at the beginning (age 55) of the study, which is \$1,250. |
| $B_{\mathrm{dx}}$ | denotes the average benefit paid on death, which varies by age, ranging from \$1,050 to \$1,225. |
| $B_{\mathrm{wx}}$ | denotes the average death benefit for withdrawals, which is \$1,250 for all ages. |

## Part a (4 points)

**(i)** (2 points) Calculate the actual-to-expected mortality ratios under group exposure methodology. Please use the "F2ILA Q3ai" tab in the Excel answer sheet to provide your answer.

**(ii)** (2 points) Calculate the actual-to-expected mortality ratios under group amount-weighted methodology. Please use the "F2ILA Q3aii" tab in the Excel answer sheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

**(i)** F2ILA Question 3 (8 points)

|  |  |  |  |  |  |  |  | Actual to Expected |  |
|---|---|---|---|---|---|---|---|---|---|
| Policy Year | lx | dx | wx | Tx | Ex | qx | px | x | Mortality |
| 55 | 14,765 | 24 | 2 | 1 | 14764.0 | 0.00163 | 0.99837 | 55 | 72.0% |
| 56 | 14,707 | 30 | 5 | 1 | 14704.5 | 0.00204 | 0.99796 | 56 | 73.1% |
| 57 | 14,634 | 37 | 4 | 1 | 14632.0 | 0.00253 | 0.99747 | 57 | 74.4% |
| 58 | 14,553 | 46 | 5 | 1 | 14550.5 | 0.00316 | 0.99684 | 58 | 76.8% |
| 59 | 14,459 | 56 | 7 | 1 | 14455.5 | 0.00387 | 0.99613 | 59 | 78.1% |
| 60 | 14,350 | 68 | 3 | 1 | 14348.5 | 0.00474 | 0.99526 | 60 | 79.6% |
| 61 | 14,232 | 80 | 2 | 1 | 14231.0 | 0.00562 | 0.99438 | 61 | 79.6% |
| 62 | 14,100 | 94 | 7 | 1 | 14096.5 | 0.00667 | 0.99333 | 62 | 80.4% |
| 63 | 13,941 | 109 | 4 | 1 | 13939.0 | 0.00782 | 0.99218 | 63 | 81.3% |
| 64 | 13,769 | 124 | 1 | 1 | 13768.5 | 0.00901 | 0.99099 | 64 | 81.1% |
| 65 | 13,584 | 141 | 3 | 1 | 13582.5 | 0.01038 | 0.98962 | 65 | 81.3% |

| x | lx | dx | wx | qex | Bl55 | Bdx | Bwx |
|---|---|---|---|---|---|---|---|
| 55 | 14,765 | 24 | 2 | 0.002257 | 1,250 | 1,225 | 1,250 |
| 56 | 14,707 | 30 | 5 | 0.00279 |  | 1,225 | 1,250 |
| 57 | 14,634 | 37 | 4 | 0.003398 |  | 1,200 | 1,250 |
| 58 | 14,553 | 46 | 5 | 0.004114 |  | 1,175 | 1,250 |
| 59 | 14,459 | 56 | 7 | 0.004963 |  | 1,150 | 1,250 |
| 60 | 14,350 | 68 | 3 | 0.005954 |  | 1,150 | 1,250 |
| 61 | 14,232 | 80 | 2 | 0.007062 |  | 1,125 | 1,250 |
| 62 | 14,100 | 94 | 7 | 0.008289 |  | 1,075 | 1,250 |
| 63 | 13,941 | 109 | 4 | 0.009619 |  | 1,100 | 1,250 |
| 64 | 13,769 | 124 | 1 | 0.011106 |  | 1,075 | 1,250 |
| 65 | 13,584 | 141 | 3 | 0.012771 |  | 1,050 | 1,250 |
| Total |  | 809 | 43 |  |  |  |  |

**(ii)** F2ILA Question 3 (8 points)

|  |  |  |  |  | Mortality |  |  | Actual to Expected |  |
|---|---|---|---|---|---|---|---|---|---|
| x | Blx (per th.) | Bdx (per th.) | Bwx (per th.) | Tx | BEx | Bqx | Bpx | x | Mortality |
| 55 | 18,456 | 29 | 2 | 1 | 18,455 | 0.0016 | 0.9984 | 55 | 70.6% |
| 56 | 18,424 | 37 | 6 | 1 | 18,421 | 0.0020 | 0.9980 | 56 | 71.5% |
| 57 | 18,381 | 44 | 5 | 1 | 18,379 | 0.0024 | 0.9976 | 57 | 71.1% |
| 58 | 18,332 | 54 | 6 | 1 | 18,329 | 0.0029 | 0.9971 | 58 | 71.7% |
| 59 | 18,272 | 64 | 9 | 1 | 18,267 | 0.0035 | 0.9965 | 59 | 71.0% |
| 60 | 18,198 | 78 | 4 | 1 | 18,197 | 0.0043 | 0.9957 | 60 | 72.2% |
| 61 | 18,117 | 90 | 2 | 1 | 18,115 | 0.0050 | 0.9950 | 61 | 70.4% |
| 62 | 18,024 | 101 | 9 | 1 | 18,020 | 0.0056 | 0.9944 | 62 | 67.7% |
| 63 | 17,914 | 120 | 5 | 1 | 17,912 | 0.0067 | 0.9933 | 63 | 69.6% |
| 64 | 17,789 | 133 | 1 | 1 | 17,789 | 0.0075 | 0.9925 | 64 | 67.5% |
| 65 | 17,655 | 148 | 4 | 1 | 17,653 | 0.0084 | 0.9916 | 65 | 65.7% |

| x | lx | dx | wx | qex | Bl55 | Bdx | Bwx |
|---|---|---|---|---|---|---|---|
| 55 | 14,765 | 24 | 2 | 0.002257 | 1,250 | 1,225 | 1,250 |
| 56 | 14,707 | 30 | 5 | 0.00279 |  | 1,225 | 1,250 |
| 57 | 14,634 | 37 | 4 | 0.003398 |  | 1,200 | 1,250 |
| 58 | 14,553 | 46 | 5 | 0.004114 |  | 1,175 | 1,250 |
| 59 | 14,459 | 56 | 7 | 0.004963 |  | 1,150 | 1,250 |
| 60 | 14,350 | 68 | 3 | 0.005954 |  | 1,150 | 1,250 |
| 61 | 14,232 | 80 | 2 | 0.007062 |  | 1,125 | 1,250 |
| 62 | 14,100 | 94 | 7 | 0.008289 |  | 1,075 | 1,250 |
| 63 | 13,941 | 109 | 4 | 0.009619 |  | 1,100 | 1,250 |
| 64 | 13,769 | 124 | 1 | 0.011106 |  | 1,075 | 1,250 |
| 65 | 13,584 | 141 | 3 | 0.012771 |  | 1,050 | 1,250 |
| Total |  | 809 | 43 |  |  |  |  |

## Part b (1 point)

Explain why the group exposure method might show different actual-to-expected mortality ratios than the group amount-weighted method. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

Group amount weighted and group exposure method may see different results due to average benefits not being evenly distributed amongst all the ages. In reality, mortality studies would include all policies regardless of benefit amount which can skew results to potentially higher benefit policies. Therefore it would be expected that mortality results by count are different than by amount.

## Part c (1 point)

Provide explanations of the actual-to-expected mortality experience of ILA Life. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

as explained above, we see that mortality is slightly lower with the amounts method.

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - The answer compares the two methods and leaves out the main result: actual mortality is below expected at every age. The ratios in part (a) run from 72% to 81% by number of lives and from 66% to 72% by amount.
> - The ratio by amount is only slightly lower at first. The gap is 1.4 percentage points at age 55 and 15.6 at age 65. By number of lives, the ratio rises from 72.0% to 81.3% between those ages. By amount, it is 70.6% at age 55, 72.2% at age 60 and 65.7% at age 65. The average benefit paid on death falls from \$1,225 to \$1,050, which holds the ratio by amount down.

> [!quote]- Original answer (French)
>
> comme expliqué plus haut, on voit que la mortalité est légèrement plus faible avec la méthode des montants.

## Part d (2 points)

Identify and explain two reasons why the conclusion provided in part (c) might happen. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

The expected data are obtained from the CIA 2014 table. The expected rates are therefore based on data from a few years ago. Because of mortality improvement, the company's actual rates may be lower than those expected, since the actual data used are more recent.

Other factors come into play in mortality. The underwriting criteria may be stricter at ILA Life, so mortality may be lower since the worst risks did not obtain contracts. Also, the sum insured of the policies may be larger at ILA Life, which reduces the company's mortality relative to the industry, since people with large contracts are often richer/more educated and in better health.

> [!quote]- Original answer (French)
>
> Les données prévus sont obtenus à partir de la table ICA 2014. Ainsi, les taux prévus se basent sur les données d'il y a quelques années. En raison de l'amélioration de la mortalité, il se peut que les taux réels de la compagnie soient plus faibles que ceux prévus, les données réelles utilisées étant plus récentes.
>
> D'autres facteurs entre en jeu dans la mortalité. Il se peut que les critères de souscription soient plus strictes chez AIR Vie, et donc que la mortalité soit plus faible puisque les pires risques n'ont pas obtenu de contrats. Aussi, il se peut que le capital assuré des polices soit plus grand chez AIR Vie, ce qui réduit la mortalité de la compagnie par rapport à l'industrie puisque les personnes avec de gros contrats sont souvent plus riches/éduqués et en meilleur santé.
