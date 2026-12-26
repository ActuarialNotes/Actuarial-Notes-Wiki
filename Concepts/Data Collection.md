---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-26
  last_checked_by: agent:validate-agent
  content_hash: sha256:4f0bd39570fe40462d1799f2b368615576495a5ee95072bc83fe4302cb4a8903
  sources:
    - "SOA, Fundamentals of Actuarial Practice (FAP) Descriptions and Objectives (2020), pp. 17-18; sha256:e855d315b38ae73b89c8d2a4b04698ffaf1e0c45e9f2f7f36d7fc2192a374c11 — https://www.soa.org/globalassets/assets/files/edu/2020/fap-module-objectives.pdf"
    - "ASB, ASOP No. 23, Data Quality (2016), §§3.2-3.3; sha256:784c57a1379b189b234452dc7fe18d391ae86e7f5fb8815d14d35400eb3e7bdf — https://www.actuarialstandardsboard.org/wp-content/uploads/2017/01/asop023_185.pdf"
    - "Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS), Ch. 3, PDF pp. 34-35, 43-44; sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf"
    - "Maistry & Sharma, Experience Analysis and Its Feedback into the Actuarial Control Cycle (7th Global Conference of Actuaries, 2005), pp. 5-10; sha256:9010df47d50440c20d5d0b439a4353ff7678cdbceea913b6f3a1c9532d7443f7 — https://actuariesindia.org/sites/default/files/2022-05/EA_ACC_GM_SS.PDF"
    - "Werner & Modlin, Basic Ratemaking (CAS), Ch. 12, PDF pp. 230-232 (1,082 claims, square root rule); sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf"
    - "SOA, Principles Underlying Actuarial Science (2008), p. 11; sha256:aa0b3993136bbec18c43bd2f50d29840b4b94fcc598c0a3b031405921639e31f — https://www.soa.org/globalassets/assets/files/edu/edu-2012-c4-1.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Data Collection.md
---

**Data Collection** is the process of identifying the data a piece of work needs and obtaining it. The SOA's Fundamentals of Actuarial Practice module puts gathering data first in the monitoring stage of the [[Actuarial Control Cycle|actuarial control cycle]], before the results are analyzed.

The work can be set out in five steps:

1. **State the purpose.** The scope and intended use of the work decide which data are needed.
2. **List the data elements.** Name the fields, the period and the level of detail.
3. **Find the sources.** Use the company's own data where they are sufficient. Look to industry or other outside data where they are too thin or unavailable.
4. **Obtain the data.** Find out how each field is defined, and the date the data are valued at.
5. **Check them.** Compare them with financial statements and with earlier data, and look for questionable values ([[Data Validation]]).

> [!example]- What data does a one-year mortality study of term policies need? {Example}
> - **Deaths:** policy number, date of death, date reported and amount.
> - **Exposure:** every policy in force at any time in the year, with its start and end dates.
> - **Rating factors:** date of birth, sex, smoking status and underwriting class.
> - **Expected basis:** the mortality table to compare with, such as the one used in pricing.

## Choosing between sources

U.S. actuaries follow [[ASOP 23 - Data Quality (ASB - 2016)|ASOP No. 23]] when selecting data. It asks the actuary to consider, among other things:

- Whether the data are appropriate for the purpose and sufficiently current.
- Whether they are reasonable, both internally and against relevant outside information.
- Whether they are sufficient, and what significant limitations are known.
- What other data exist, weighing their benefit against how practical they are to collect.

[[Data Quality]] covers these tests, and what to do when data fall short.

> [!example]- A small insurer has 40 deaths a year, and an industry study has 40,000. Which should it use? {Example}
> - Its own data reflect its own policyholders and underwriting. If deaths follow a Poisson distribution, though, the standard deviation of 40 deaths is $\sqrt{40} = 6.3$, or 16% of the number itself.
> - The industry data are stable, but may describe different people.
> - A [[Credibility|credibility]]-weighted average uses both. With a standard of 1,082 deaths for full credibility, the insurer's own data get a weight of $\sqrt{40/1{,}082} = 0.19$, and the industry study gets 0.81.

## Matching deaths to exposure

The deaths and the exposure in a mortality rate should cover the same policies and the same period. Mismatches are easy to make and hard to detect, and a serious one can invalidate a study. The best check is to match each claim to its own policy record.

> [!trap] Collecting only the policies in force today
> Policies that lapsed or ended in a claim during the year were exposed to risk for part of it. Leaving them out understates the exposure, and leaving out the claims themselves understates the deaths.
