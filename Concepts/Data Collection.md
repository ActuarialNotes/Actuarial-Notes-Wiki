---
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:f09423c67a4588b58ae46fdeaa671a05fd1c7104586ed68aa9ffd0a8df5f6819
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Data Collection.md
---

**Data Collection** is the process of identifying the data a piece of work needs and obtaining it. In the monitoring stage of the [[Actuarial Control Cycle|actuarial control cycle]] it comes first, because actual results can't be compared with expected ones until they are gathered.

The process has five steps:

1. **State the purpose.** Decide which result is being studied and what decision depends on it.
2. **List the data elements.** For each quantity, name the fields needed, the period and the level of detail.
3. **Find the sources.** Use internal systems first, then industry or public data where the company's own is too thin.
4. **Request and receive the data.** Define each field, and state the valuation date and format.
5. **Check it.** Reconcile and [[Data Validation|validate]] the data before using it.

> [!example]- What data does a one-year mortality study of term policies need? {Example}
> - **Deaths:** policy number, date of death, date reported and amount.
> - **Exposure:** every policy in force at any time in the year, with its start and end dates.
> - **Rating factors:** date of birth, sex, smoking status and underwriting class.
> - **Expected basis:** the mortality table used in pricing.

## Choosing between sources

U.S. actuaries follow [[ASOP 23 - Data Quality (ASB - 2016)|ASOP No. 23]] when selecting data. It asks the actuary to consider, among other things:

- Whether the data are appropriate for the purpose and sufficiently current.
- Whether they are reasonable, both internally and against relevant outside information.
- Any known limitations.
- What alternative data exist, and whether their benefit is worth the cost and time of obtaining them.

[[Data Quality]] covers these tests, and what to do when data fall short.

> [!example]- A small insurer has 40 deaths a year, and an industry study has 40,000. Which should it use? {Example}
> - Its own data reflect its own policyholders and underwriting, but 40 deaths give a very uncertain rate.
> - The industry data are stable but may describe different people.
> - A [[Credibility|credibility]]-weighted average uses both, with most of the weight on the industry study.

## Matching deaths to exposure

A rate is only right if its numerator and denominator cover the same policies and the same period. Data for the two often come from different systems, so the match has to be checked.

> [!trap] Collecting only the policies in force today
> Policies that lapsed or ended in a claim during the year were exposed to risk for part of it. Leaving them out understates the exposure, and leaving out the claims themselves understates the deaths.
