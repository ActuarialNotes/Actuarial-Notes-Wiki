---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-26
  last_checked_by: agent:validate-agent
  content_hash: sha256:3bab4f8b3bda843f33efee245c5cbb8ab46ea192a8f325df02a758e96c8214ee
  sources:
    - "SOA, Fundamentals of Actuarial Practice (FAP) Descriptions and Objectives (2020), p. 18; sha256:e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11 — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf"
    - "SOA, Principles Underlying Actuarial Science (2008), p. 12; sha256:aa0b3993136bbec18c43bd2f50d29840b4b94fcc598c0a3b031405921639e31f — https://www.soa.org/globalassets/assets/files/edu/edu-2012-c4-1.pdf"
    - "Maistry & Sharma, Experience Analysis and Its Feedback into the Actuarial Control Cycle (7th Global Conference of Actuaries, 2005), pp. 4, 8-11; sha256:9010df47d50440c20d5d0b439a4353ff7678cdbceea913b6f3a1c9532d7443f7 — https://actuariesindia.org/sites/default/files/2022-05/EA_ACC_GM_SS.PDF"
    - "Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS), Ch. 3, PDF p. 43; sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf"
    - "ASB, ASOP No. 56, Modeling (2019), §§2.9, 3.6.1; sha256:f3e159300fde3ff3f9db4198eb6b0a660f182875b2cc47a2da92c2567b7bd799 — https://www.actuarialstandardsboard.org/wp-content/uploads/2020/01/asop056_195.pdf"
    - "IFoA, CP1 Actuarial Practice Syllabus 2027, objective 5.2; sha256:3682f7576a21444831331c91788091df1fbd65a8a0ce31facebdf8fcee18894b — https://actuaries.org.uk/media/ewshee1n/cp1-actuarial-practice-syllabus-2027.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Source of Error.md
---

A **Source of Error** is a reason that actual results differ from what a model or solution predicted. In the SOA's Fundamentals of Actuarial Practice module, identifying it is part of the feedback step when [[Monitoring Results|results are monitored]].

The module's public outline doesn't list the sources. This page groups the common ones as follows:

| Source | What happened | Response |
| :--- | :--- | :--- |
| Random variation | Results vary around the expected value, even when the model is right | Leave the assumption, and keep watching |
| Data | Records were missing, late, wrong or mismatched | Correct the data and repeat the analysis |
| Assumption | A parameter was set too high or too low, or conditions changed | Revise the assumption |
| Model | The model isn't a good representation of what it describes | Change the model |
| Implementation | The solution wasn't carried out as designed, or a calculation was wrong | Correct the process |

Random variation is [[Process Risk|process risk]], a wrong parameter is [[Parameter Risk|parameter risk]] and an unsuitable model is [[Model Risk|model risk]].

> [!example]- Claims are 20% above expected. What is the source in each case? {Example}
> (1) The claims file counted one of the 12 months twice. (2) Expected claims were taken as a percentage of premium collected, but an approved rate increase was never charged. (3) Medical inflation ran at 9% a year for four years, against an assumed 4%.
>
> > [!answer]-
> > - (1) Data, but only in part. If the months are equal, the file holds 13 months of claims. The true figure is $1.20 \times 12/13 = 1.108$ times expected, so 11% is still to be explained.
> > - (2) Implementation. The missing premium made expected claims too low.
> > - (3) Assumption. The higher trend alone gives $(1.09/1.04)^4 = 1.207$, or 21% above expected.

## Order of investigation

A sensible order is to check the data and the calculation first, because an analysis of wrong or incomplete data can mislead at every later step. Next, ask whether random variation could explain the difference. Then look at the assumptions and the model.

> [!example]- An insurer expected 100 deaths and had 112. Could this be random variation? {Example}
> - If deaths follow a [[Poisson Distribution|Poisson distribution]] with mean 100, the standard deviation is $\sqrt{100} = 10$.
> - The result is $12/10 = 1.2$ standard deviations above the mean.
> - The chance of 112 or more deaths is about 13%, so this result alone is weak evidence that the mortality assumption is wrong.

## Errors that cancel

Two errors can hide each other. If claims are $\$5$ million lower than expected and expenses are $\$5$ million higher, profit is on target while two assumptions are wrong. An [[Analysis of Surplus|analysis of surplus]] finds them, because it compares each source with its own assumption.
