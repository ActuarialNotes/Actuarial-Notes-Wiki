---
id: "cia-f1pc-2025s-q8"
exam: "Exam F1PC"
topic: "Catastrophe Modelling"
learning_objective: "Catastrophe modelling"
difficulty: hard
type: multi-part
year: 2025
session: Spring
wiki_link:
  - Concepts/Catastrophe+Modelling
  - Concepts/Logistic+Regression
  - Concepts/Increased+Limits
  - Concepts/Adverse+Selection
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-25
  last_checked_by: agent:validate-chk-6u-us2
  content_hash: sha256:c7df060873acb3a0ece5e1df288608b600f85ff8f568a5666b94e40c5d73d042
  sources:
    - "CIA Exam F1PC June 2025 paper, Q8, pp. 13-15, sha256:f94c120b34326f11e6385a78cf6f0206ac1592f6e51b6dc203d5a8a2d09e650b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=June%202025%20F1PC%20Exam.pdf"
    - "CIA Exam F1PC June 2025 sample solutions, Q8, sha256:ee512534f15a9c93d2466ac284bc35e628252d8039e959bf57c1f8f92503ae8b — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=June%202025%20F1PC%20Sample%20Solutions.pdf"
    - "CIA Exam F1PC June 2025 sample solutions workbook, Q8 tabs, sha256:c0c390c1e06dde81171a113c0be7ab548a888de129475b8eef723d50671d6df6 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=819693&fid=819694#member=F1PC%20Sample%20Solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f1pc/cia-f1pc-2025s-q8.md
---

Climate change can affect the financial stability of Canadian insurers. Some areas are even considered as non-insurable for some perils because of the financial risk they represent for insurers.

SM Insurance is currently providing hailstorm coverage as a separate policy endorsement to its insureds. SM Insurance has contracted CanCat, a consulting firm specialized in catastrophe modelling, to be able to continue providing affordable hail coverage to its home insurance policyholders.

As an actuary working for CanCat, you are asked to review hailstorm pricing for homeowners insurance.

A logistic model is used to estimate the probability of a claim due to hailstorm for a given customer.
The explanatory variables in the model are the location and the construction material of the house.

| Location | Coefficient |
|---|---|
| A: area with at least one hailstorm in the past 20 years | 0.03 |
| B: area with no hailstorms in the past 20 years | -0.10 |

| Material | Coefficient |
|---|---|
| D | 0.75 |
| E | 0.98 |
| F | 1.12 |
| Intercept term | -4.01 |

## Part a (1 point)

Calculate the probability of a claim for a house in location A built with construction material E. Please use the "F1Q8a" tab in the Excel sheet to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

the probability is (e^mu)/(1+e^mu), with mu equal to the sum of the coefficients and the intercept term

| so mu=-4,01+0,98+0,03= | -3 |
|---|---|
| and so the probability is (e^-3)/(1+e^-3)= | 0.04742587318 |

> [!quote]- Original answer (French)
>
> la probabilité est (e^mu)/(1+e^mu), avec mu égale à la somme des coefficient et terme d'intersection
>
> | donc mu=-4,01+0,98+0,03= | -3 |
> |---|---|
> | et ainsi, la probabilité est (e^-3)/(1+e^-3)= | 0.04742587318 |

## Part b (1.5 points)

Due to increased storm activity, next year's probability of a hailstorm is expected to increase by 25% when compared to prior years, for all exposures, regardless of location or construction material.

Assess whether this information should affect the model. If so, describe any change that should be applied to the model, and recalculate any parameter that should be modified. Please use the "F1PC Q8b" tab in the Excel sheet to provide your answer.

### Explanation

No solutions deemed sufficient were available.

*Solution by Actuarial Notes (not yet checked by a person). The CIA published no answer to this part. Its figures are computed from the question's own data, not typed.*

Yes. The model predicts the probability of a hail claim from past years, and next year's probability is expected to be 25% higher for every exposure, so the model's predictions need to rise by that much. The increase is the same for every location and material, so their coefficients stay as they are and only the base level moves: the intercept.

In a logistic model the intercept moves the log-odds, not the probability:

> $$\ln\frac{p}{1-p} = \beta_0 + \beta_{\text{location}} + \beta_{\text{material}}$$

Adding $\ln 1.25 = 0.2231$ to the intercept, from -4.01 to -3.7869, multiplies the **odds** $p/(1-p)$ by 1.25. Because hail claims are rare, the odds are close to the probability, but the probability rises by a little less than 25%: for location A and material E it goes from 0.04743 to 0.05859, a rise of 23.5%.

No single intercept raises every probability by exactly 25%. For each cell the intercept that does is $\operatorname{logit}(1.25\,p) - \beta_{\text{location}} - \beta_{\text{material}}$:

| Location | Material | Probability now | Probability next year (× 1.25) | Intercept that gives it | With the intercept moved by ln(1.25) |
|---|---|---:|---:|---:|---:|
| A | D | 0.03805 | 0.04757 | -3.7769 | 0.04712 |
| A | E | 0.04743 | 0.05928 | -3.7743 | 0.05859 |
| A | F | 0.05417 | 0.06771 | -3.7724 | 0.06680 |
| B | D | 0.03357 | 0.04196 | -3.7781 | 0.04161 |
| B | E | 0.04189 | 0.05236 | -3.7759 | 0.05182 |
| B | F | 0.04788 | 0.05985 | -3.7742 | 0.05914 |

The exact intercepts run from -3.7781 to -3.7724. Either

- keep the fitted model and multiply its predicted probability by 1.25 as an explicit adjustment (for A and E: 1.25 × 0.04743 = 0.05928), or
- change the intercept to about -3.7743 (the value for the cell being priced), noting that it is exact only for that cell and slightly off for the others.

The first keeps the fitted model separate from a judgment about next year, and is easier to document and to reverse if storm activity changes.

## Part c (2 points)

Once your hail claim probability model has been approved, including the 25% increase in claim probability, you proceed with the review of claim severity data and other relevant information provided in the "F1PC Q8c" tab in the Excel sheet. Allocated loss adjustment expenses (ALAE)
are not subject to the policy limit.

Calculate the indicated premium for a \$1,000,000 house located in location A and built with construction material E. Please use the "F1PC Q8c" tab in the Excel sheet to provide your answer.

| Industry data - Uncensored loss distribution |  |  |  |  |  |
|---|---|---|---|---|---|
| Loss range |  |  | Claim counts | Total losses | ALAE |
| \$0 | to | \$100,000 | 84567 | \$553,744,716 | \$55,374,472 |
| \$100,001 | to | \$200,000 | 1204 | \$121,022,468 | \$12,102,247 |
| \$200,001 | to | \$300,000 | 1112 | \$272,419,984 | \$27,241,998 |
| \$300,001 | to | \$400,000 | 899 | \$341,416,826 | \$34,141,683 |
| \$400,001 | to | \$500,000 | 784 | \$319,645,424 | \$31,964,542 |
| \$500,001 | to | \$600,000 | 658 | \$346,760,078 | \$34,676,008 |
| \$600,001 | to | \$700,000 | 654 | \$430,362,084 | \$43,036,208 |
| \$700,001 | to | \$800,000 | 210 | \$154,635,810 | \$15,463,581 |
| \$800,001 | to | \$900,000 | 112 | \$95,951,744 | \$9,595,174 |
| \$900,001 | to | \$1,000,000 | 54 | \$52,012,530 | \$5,201,253 |
| \$1,000,001 | to | \$1,100,000 | 42 | \$44,494,884 | \$4,449,488 |
| \$1,100,001 | to | \$1,200,000 | 44 | \$49,720,528 | \$4,972,053 |
| \$1,200,001 | to | \$1,300,000 | 32 | \$38,655,104 | \$3,865,510 |
| \$1,300,001 | to | \$1,400,000 | 23 | \$31,722,796 | \$3,172,280 |
| \$1,400,001 | to | \$1,500,000 | 12 | \$17,581,824 | \$1,758,182 |
| \$1,500,001 | to | \$1,600,000 | 8 | \$12,387,216 | \$1,238,722 |
| \$1,600,001 | to | \$1,700,000 | 8 | \$13,515,952 | \$1,351,595 |
| \$1,700,001 | to | \$1,800,000 | 4 | \$6,858,240 | \$685,824 |
| \$1,800,001 | to | \$1,900,000 | 2 | \$3,620,054 | \$362,005 |
| \$1,900,001 | to | \$2,000,000 | 0 | \$0 | \$0 |
| \$2,000,001 | to | \$2,100,000 | 0 | \$0 | \$0 |
| \$2,100,001 | to | \$2,200,000 | 1 | \$2,197,239 | \$219,724 |
| \$2,200,001 | to | \$2,300,000 | 0 | \$0 | \$0 |
| \$2,300,001 | to | \$2,400,000 | 0 | \$0 | \$0 |
| \$2,400,001 | to | \$2,500,000 | 1 | \$2,429,887 | \$242,989 |
| \$2,500,001 | to | \$2,600,000 | 0 | \$0 | \$0 |
| \$2,600,001 | to | \$2,700,000 | 0 | \$0 | \$0 |
| \$2,700,001 | to | \$2,800,000 | 0 | \$0 | \$0 |
| \$2,800,001 | to | \$2,900,000 | 0 | \$0 | \$0 |
| \$2,900,001 | to | \$3,000,000 | 0 | \$0 | \$0 |
| \$3,000,001 | and | more | 0 | \$0 | \$0 |

| Other relevant information |  |
|---|---|
| Expenses (as a % of the premium) | 15% |
| Profit and contingencies factor | 5% |
| Unallocated loss adjustment expenses (as a % of ground-up losses) | 5% |

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

*English translation by Actuarial Notes (not yet checked by a person). The participant wrote in French; their answer as the CIA published it is below.*

| Industry data - Uncensored loss distribution |  |  |  |  |  |  |
|---|---|---|---|---|---|---|
| Loss range |  |  | Claim counts | Total losses | ALAE | ULAE |
| \$0 | to | \$100,000 | 84567 | \$553,744,716 | \$55,374,472 | \$27,687,236 |
| \$100,001 | to | \$200,000 | 1204 | \$121,022,468 | \$12,102,247 | \$6,051,123 |
| \$200,001 | to | \$300,000 | 1112 | \$272,419,984 | \$27,241,998 | \$13,620,999 |
| \$300,001 | to | \$400,000 | 899 | \$341,416,826 | \$34,141,683 | \$17,070,841 |
| \$400,001 | to | \$500,000 | 784 | \$319,645,424 | \$31,964,542 | \$15,982,271 |
| \$500,001 | to | \$600,000 | 658 | \$346,760,078 | \$34,676,008 | \$17,338,004 |
| \$600,001 | to | \$700,000 | 654 | \$430,362,084 | \$43,036,208 | \$21,518,104 |
| \$700,001 | to | \$800,000 | 210 | \$154,635,810 | \$15,463,581 | \$7,731,791 |
| \$800,001 | to | \$900,000 | 112 | \$95,951,744 | \$9,595,174 | \$4,797,587 |
| \$900,001 | to | \$1,000,000 | 54 | \$52,012,530 | \$5,201,253 | \$2,600,627 |
| \$1,000,001 | to | \$1,100,000 | 42 | \$44,494,884 | \$4,449,488 | \$2,224,744 |
| \$1,100,001 | to | \$1,200,000 | 44 | \$49,720,528 | \$4,972,053 | \$2,486,026 |
| \$1,200,001 | to | \$1,300,000 | 32 | \$38,655,104 | \$3,865,510 | \$1,932,755 |
| \$1,300,001 | to | \$1,400,000 | 23 | \$31,722,796 | \$3,172,280 | \$1,586,140 |
| \$1,400,001 | to | \$1,500,000 | 12 | \$17,581,824 | \$1,758,182 | \$879,091 |
| \$1,500,001 | to | \$1,600,000 | 8 | \$12,387,216 | \$1,238,722 | \$619,361 |
| \$1,600,001 | to | \$1,700,000 | 8 | \$13,515,952 | \$1,351,595 | \$675,798 |
| \$1,700,001 | to | \$1,800,000 | 4 | \$6,858,240 | \$685,824 | \$342,912 |
| \$1,800,001 | to | \$1,900,000 | 2 | \$3,620,054 | \$362,005 | \$181,003 |
| \$1,900,001 | to | \$2,000,000 | 0 | \$0 | \$0 | \$0 |
| \$2,000,001 | to | \$2,100,000 | 0 | \$0 | \$0 | \$0 |
| \$2,100,001 | to | \$2,200,000 | 1 | \$2,197,239 | \$219,724 | \$109,862 |
| \$2,200,001 | to | \$2,300,000 | 0 | \$0 | \$0 | \$0 |
| \$2,300,001 | to | \$2,400,000 | 0 | \$0 | \$0 | \$0 |
| \$2,400,001 | to | \$2,500,000 | 1 | \$2,429,887 | \$242,989 | \$121,494 |
| \$2,500,001 | to | \$2,600,000 | 0 | \$0 | \$0 | \$0 |
| \$2,600,001 | to | \$2,700,000 | 0 | \$0 | \$0 | \$0 |
| \$2,700,001 | to | \$2,800,000 | 0 | \$0 | \$0 | \$0 |
| \$2,800,001 | to | \$2,900,000 | 0 | \$0 | \$0 | \$0 |
| \$2,900,001 | to | \$3,000,000 | 0 | \$0 | \$0 | \$0 |
| \$3,000,001 | and | more | 0 | \$0 | \$0 | \$0 |

| mu=0,03+0,98-3,786= | -2.776856449 |
|---|---|
| Probability of loss= | 0.05858769828 |

severity= sum of claims of 1000000 + 1000000* claims over 1000000/number of claims (including expenses)

| amounts | Limited claims + expenses | Counts |
|---|---|---|
| 1000000 and below | \$3,091,167,413 | 90254 |
| 1000001 and above | \$210,477,558 | 177 |
| total | \$3,301,644,971 | 90,431 |
|  | limited severity= | 36510.10131 |
| PP= freq * sev = 0,0586* 36510= | 2139.0428 |  |

Indicated premium = (PP+F)/(1-V-Q)=(2139+0)/(1-0,15-0,05)=

2673.8035

> [!warning] Errors in this answer
>
> *Found by Actuarial Notes (not yet checked by a person). The answer above is printed as the CIA published it.*
>
> - Adding ln(1.25) to the intercept multiplies the odds of a claim by 1.25, not the probability. The question asks for a probability 25% higher: 1.25 × 0.04743 = 0.05928, where the answer has 0.05859. With 0.05928 the indicated premium is about 2,705 rather than 2,673.80.

> [!quote]- Original answer (French)
>
> | Données de l'industrie - Distribution non censurée des sinistres |  |  |  |  |  |  |
> |---|---|---|---|---|---|---|
> | Fourchette des pertes |  |  | Nombre de sinistres | Total des pertes | FRSA | UL:AE |
> | \$0 | à | \$100,000 | 84567 | \$553,744,716 | \$55,374,472 | \$27,687,236 |
> | \$100,001 | à | \$200,000 | 1204 | \$121,022,468 | \$12,102,247 | \$6,051,123 |
> | \$200,001 | à | \$300,000 | 1112 | \$272,419,984 | \$27,241,998 | \$13,620,999 |
> | \$300,001 | à | \$400,000 | 899 | \$341,416,826 | \$34,141,683 | \$17,070,841 |
> | \$400,001 | à | \$500,000 | 784 | \$319,645,424 | \$31,964,542 | \$15,982,271 |
> | \$500,001 | à | \$600,000 | 658 | \$346,760,078 | \$34,676,008 | \$17,338,004 |
> | \$600,001 | à | \$700,000 | 654 | \$430,362,084 | \$43,036,208 | \$21,518,104 |
> | \$700,001 | à | \$800,000 | 210 | \$154,635,810 | \$15,463,581 | \$7,731,791 |
> | \$800,001 | à | \$900,000 | 112 | \$95,951,744 | \$9,595,174 | \$4,797,587 |
> | \$900,001 | à | \$1,000,000 | 54 | \$52,012,530 | \$5,201,253 | \$2,600,627 |
> | \$1,000,001 | à | \$1,100,000 | 42 | \$44,494,884 | \$4,449,488 | \$2,224,744 |
> | \$1,100,001 | à | \$1,200,000 | 44 | \$49,720,528 | \$4,972,053 | \$2,486,026 |
> | \$1,200,001 | à | \$1,300,000 | 32 | \$38,655,104 | \$3,865,510 | \$1,932,755 |
> | \$1,300,001 | à | \$1,400,000 | 23 | \$31,722,796 | \$3,172,280 | \$1,586,140 |
> | \$1,400,001 | à | \$1,500,000 | 12 | \$17,581,824 | \$1,758,182 | \$879,091 |
> | \$1,500,001 | à | \$1,600,000 | 8 | \$12,387,216 | \$1,238,722 | \$619,361 |
> | \$1,600,001 | à | \$1,700,000 | 8 | \$13,515,952 | \$1,351,595 | \$675,798 |
> | \$1,700,001 | à | \$1,800,000 | 4 | \$6,858,240 | \$685,824 | \$342,912 |
> | \$1,800,001 | à | \$1,900,000 | 2 | \$3,620,054 | \$362,005 | \$181,003 |
> | \$1,900,001 | à | \$2,000,000 | 0 | \$0 | \$0 | \$0 |
> | \$2,000,001 | à | \$2,100,000 | 0 | \$0 | \$0 | \$0 |
> | \$2,100,001 | à | \$2,200,000 | 1 | \$2,197,239 | \$219,724 | \$109,862 |
> | \$2,200,001 | à | \$2,300,000 | 0 | \$0 | \$0 | \$0 |
> | \$2,300,001 | à | \$2,400,000 | 0 | \$0 | \$0 | \$0 |
> | \$2,400,001 | à | \$2,500,000 | 1 | \$2,429,887 | \$242,989 | \$121,494 |
> | \$2,500,001 | à | \$2,600,000 | 0 | \$0 | \$0 | \$0 |
> | \$2,600,001 | à | \$2,700,000 | 0 | \$0 | \$0 | \$0 |
> | \$2,700,001 | à | \$2,800,000 | 0 | \$0 | \$0 | \$0 |
> | \$2,800,001 | à | \$2,900,000 | 0 | \$0 | \$0 | \$0 |
> | \$2,900,001 | à | \$3,000,000 | 0 | \$0 | \$0 | \$0 |
> | \$3,000,001 | et | plus | 0 | \$0 | \$0 | \$0 |
>
> | mu=0,03+0,98-3,786= | -2.776856449 |
> |---|---|
> | Probabilité de pertes= | 0.05858769828 |
>
> sévérité= somme des sinistres de 1000000 + 1000000* sinistres de plus de 1000000/nombre de sinistres (en incluant les frais)
>
> | montants | Claims limitées + frais | Counts |
> |---|---|---|
> | 1000000 et moins | \$3,091,167,413 | 90254 |
> | 1000001 et plus | \$210,477,558 | 177 |
> | total | \$3,301,644,971 | 90,431 |
> |  | sévérité limitée= | 36510.10131 |
> | PP= freq * sev = 0,0586* 36510= | 2139.0428 |  |
>
> Prime indiquée = (PP+F)/(1-V-Q)=(2139+0)/(1-0,15-0,05)=
>
> 2673.8035

## Part d (1 point)

SM Insurance would like to know your proposed increased limit factors for different house values. It wants to set the base rate for a house value of \$1,000,000.

Calculate the increased limit factors for house values of \$1,000,000, \$1,500,000 and \$2,000,000. Please use the "F1PC Q8d" tab in the Excel sheet to provide your answer.

### Explanation

No solutions deemed sufficient were available.

*Solution by Actuarial Notes (not yet checked by a person). The CIA published no answer to this part. Its figures are computed from the question's own data, not typed.*

An increased limit factor (ILF) is the expected cost of a claim with the higher limit over its expected cost with the base limit, here a house value of \$1,000,000:

> $$\text{ILF}(L) = \frac{\text{LAS}(L) + \text{ALAE} + \text{ULAE}}{\text{LAS}(1{,}000{,}000) + \text{ALAE} + \text{ULAE}}$$

- $\text{LAS}(L)$ is the limited average severity: each claim's loss capped at $L$, averaged over all 90,431 claims. The industry data is uncensored and every range ends on a multiple of 100,000, so a range lies wholly below a limit or wholly above it: losses in the ranges below count in full and each claim above counts as $L$.
- ALAE is not subject to the limit (as (c) states), so it is the same at every limit: 3,219.20 per claim.
- ULAE is 5% of ground-up losses, which the limit doesn't change either: 5% × 32,192.01 per claim.

| House value (limit) | Limited average severity | ALAE and ULAE per claim | Severity with LAE | ILF | ILF, losses alone |
|---:|---:|---:|---:|---:|---:|
| 1,000,000 | 31,681.30 | 4,828.80 | 36,510.10 | 1.0000 | 1.0000 |
| 1,500,000 | 32,136.62 | 4,828.80 | 36,965.42 | 1.0125 | 1.0144 |
| 2,000,000 | 32,185.07 | 4,828.80 | 37,013.87 | 1.0138 | 1.0159 |

So the ILFs are **1.0000** at \$1,000,000, **1.0125** at \$1,500,000 and **1.0138** at \$2,000,000. The severity at the base limit, 31,681.30 + 4,828.80, is the one (c) prices with.

The loss adjustment expenses don't grow with the limit, so including them pulls the factors toward 1. Excluding them gives the right-hand column, which is what the factors would be if expenses were loaded separately. Few claims in the data exceed \$1,000,000, so the factors rest on thin experience above the base limit.

## Part e (1.5 points)

SM Insurance is currently providing hail coverage as a distinct policy endorsement that insureds can purchase separately from other coverages. SM Insurance considers bundling hail and fire coverages as a single policy endorsement.

Indicate whether you would recommend offering this bundle and provide two reasons to support your recommendation. Please use the textbox in Brightspace to provide your answer.

### Explanation

*Answers are provided as submitted by participants, unedited and in their original language. Some answers may contain inaccurate calculations or content.* (CIA, sample solutions)

I would support bundling and here is why:

This would lower adverse selection since all insureds would need to purchase this coverage. Before, only insureds likely to have some type of exposure to hail would have likely purchased it, but now everyone needs to, so we are not stuck with the worst risks. Which liekly allows us to reduce total costs for all

By bundling, we can increase premium growth, by being able to sell higher policies. We can also stil model both seperately, since we would expect the underlying causes for both would be extremely different.
