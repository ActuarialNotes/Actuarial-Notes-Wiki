---
verification:
  status: verified
  confidence: medium
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk3
  content_hash: sha256:6cce84ba8257ec4941b39e3dfe1ef88de24063953ac63a5adfbd107fd55ec874
  sources:
    - "CIA, Use of Models educational note (January 2017), section 4.1, sha256:45c5af8ea1cbe24ccff430365d8aa14be1b6d5be22be10744566267af0b5abb9 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=35195&fid=14694"
    - "OSFI, Guideline B-15: Climate Risk Management, principle on data, alternative sources and proxies, sha256:a2ba55a784ec343f15c53d0b65ed4f1ba8c82f8638f6d1f0633c317092b0e53b — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/climate-risk-management"
    - "OSFI, Life Insurance Capital Adequacy Test (2025), chapter 6, sections 6.2.2.1, 6.2.4 and 6.2.5 — https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/life-insurance-capital-adequacy-test-2025-chapter-6-insurance-risk"
    - "CAPSA, Guideline No. 10, Guideline for Risk Management for Plan Administrators (9 September 2024), Appendix A, operational risk, sha256:21c72e83309f509d67aaea541378d7db5147d75f6354050615ad5a97f4a94b7a — https://www.capsa-acor.org/Documents/View/2101"
    - "OSFI, Preparation of Actuarial Reports for Defined Benefit Pension Plans, section 2.5 Membership Data, pp. 10-12, sha256:666119c19415cf15724f6cbd8a8ad85ffac2f582a5025f786ba5e8751e6192cc — https://www.osfi-bsif.gc.ca/en/print/pdf/node/1432"
    - "Friedland, Estimating Unpaid Claims Using Basic Techniques, ch. 3, printed p. 37, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf"
    - "Shapland, Using the ODP Bootstrap Model, sections 4.1, 4.4, 4.5 and 4.8, sha256:51b072243c0fe839cd776d9dc77532c544e2d52e025a29610e1aaea2cff07abf — https://www.casact.org/sites/default/files/2021-03/7_Shapland.pdf"
    - "ASOP No. 23, Data Quality, sections 3.4 and 4.1, sha256:784c57a1379b189b234452dc7fe18d391ae86e7f5fb8815d14d35400eb3e7bdf — http://www.actuarialstandardsboard.org/wp-content/uploads/2017/01/asop023_185.pdf"
    - "R for Data Science (2e), ch. 10, sections 10.3.2 and 10.4, sha256:1edf5006ba82f2930a7b32b68561e4ae7b4461b8ad6de8164a196b340e90a3bd — https://r4ds.hadley.nz/EDA.html"
    - "R for Data Science (2e), Missing values, sha256:0db025e8dc9fa9f2a9e38fc896f3336b1f055b1064e464c1fc957b477a535aa6 — https://r4ds.hadley.nz/missing-values.html"
    - "R for Data Science (2e), Joins, sha256:dc4e0029ab4bc98d86d20fa803cd06efbef366d884b5c65175a951dcbea9c0ef — https://r4ds.hadley.nz/joins.html"
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Data Issues.md
---

A **Data Issue** is a defect in the data behind a ratemaking or reserving analysis, such as an error, an omission, an inconsistent definition or a questionable value, that would bias the result if the data were used as delivered. An analysis based on incorrect or incomplete data can produce erroneous results. Actuarial standards do not require a formal audit, but they do require procedures to verify that the data is reliable and sufficient for its purpose. Friedland's data review has four components:

1. **Consistency with financial statement data.** The data reconciles with the financial statements, which may be subject to external audit.
2. **Consistency with prior data.** The data is consistent with the data of the prior analysis, and any difference is explained.
3. **Data reasonableness.** Questionable values, such as large negative paid claims or inconsistencies between data elements, are investigated before the data is used, especially if they are material. A questionable value is not always an incorrect one.
4. **Data definitions.** The definition of each data element is known, rather than assumed from its label, and so are the default values that stand in for missing information. A default used too often makes the element unreliable.

> [!example]- An extract of paid claims shows a large negative payment on one accident year. Should the actuary delete it before projecting? {Example}
> - A large negative paid claim is a questionable value, but not necessarily an incorrect one.
> - It may be a recovery, such as salvage or subrogation, or an entry correcting an earlier payment.
> - Deleting it unexamined could remove a genuine recovery and overstate the paid claims.
> - The actuary investigates what it represents before using the data, and corrects it only if it proves to be an error.

## Definitions of claims and claim counts

Even paid claims can mean different things to different people. The actuary needs to know whether they are cumulative or incremental, whether they include claim-related expenses and which ones, and whether they are net or gross of [[Recoveries|recoveries]]. For claim counts, the actuary needs to know whether an accident with payments under several coverages or to several claimants is one claim or several, and whether a reopened claim is counted as a new claim. A change in any of these definitions moves the data without any change in the underlying losses.

## Reconciling a triangle

A triangle is reconciled to the financial statements through its diagonals. A calendar year's payments are the latest diagonal of a cumulative paid triangle less the diagonal before it, accident year by accident year.

> [!example]- A cumulative paid triangle ($000) has 8,700, 8,900, 8,100 and 5,000 on its latest diagonal for accident years 2021 to 2024, and 8,300, 7,500 and 4,800 on the one before for 2021 to 2023. The accounting records show $\$10{,}700$k paid in calendar year 2024, of which $\$5{,}600$k is on accident year 2024. Does the triangle reconcile? {Example}
> - The triangle's calendar year 2024 payments are $(8{,}700 + 8{,}900 + 8{,}100 + 5{,}000) - (8{,}300 + 7{,}500 + 4{,}800) = \$10{,}100$k.
> - It is $\$600$k short of the accounting records.
> - Accident years 2021 to 2023 increased by $400$, $1{,}400$ and $3{,}300$, which sum to the $\$5{,}100$k the records show on them.
> - The gap is all in accident year 2024, shown at $\$5{,}000$k against $\$5{,}600$k. The extract is corrected before any factor is selected.

## Questionable values

An unusual value may be a data entry error, a genuine extreme value or a real discovery, so it is investigated before it is changed or removed. A value that is impossible against known constraints, such as a paid loss far above the policy limit with no other explanation, is a likely keying error. It is checked against the source record and corrected, and if the true value cannot be found, it is set to missing. Deleting the whole record would discard its other valid information, and can bias the result if the deleted records are not random. Capping all values at a percentile changes many genuine values without fixing the error. Other common issues:

- **Disguised missing values.** A default value written by a system for a blank field, or a spike of records at one round or extreme value such as 0, 99 or 999, is missing data coded as a value ([[Missing Data|missing data]]). A search for blanks does not find it.
- **Duplicates.** A record loaded twice, or a [[Table Join|join]] on a key that repeats, inflates counts and totals. Counting the occurrences of each key finds them.
- **Inconsistent coding.** The same quantity in different units, formats or bases across sources is put on one basis ([[Data Validation|data validation]]).

ASOP No. 23 permits the use of data with defects after appropriate adjustment, with the adjustments disclosed.

> [!example]- What is the effect on the average factor? {Example}
> Paid 12-to-24-month factors for five accident years are 1.62, 1.66, 2.945, 1.67 and 1.63. The 2.945 accident year had $\$4{,}000$k paid at 12 months, and a $\$580$k payment in its second year was keyed as $\$5{,}800$k.
>
> > [!answer]-
> > - The keyed value at 24 months is $4{,}000 \times 2.945 = \$11{,}780$k, and the error is $5{,}800 - 580 = \$5{,}220$k.
> > - The corrected value is $11{,}780 - 5{,}220 = \$6{,}560$k, a factor of $6{,}560/4{,}000 = 1.640$.
> > - The average factor falls from $9.525/5 = 1.905$ to $8.220/5 = 1.644$.
> > - Correcting the record is better than excluding the cell, which would lose a genuine observation.

## Life insurance data in risk models

An [[Enterprise Risk Management|ERM]] model draws on policy, claim and asset files from across the insurer. For a life insurer's policy file, the CIA's educational note *Use of Models* suggests that the actuary:

1. check that the data meet the model's specification and keep the same format each time
2. reconcile totals, such as benefits, premiums and number of records, to the financial records
3. compare the file with earlier periods, including its size
4. investigate outliers, such as an age of 115, a zero benefit or a zero premium
5. find out how missing values are filled, and whether they are flagged.

Risk models bring further problems of their own:

- **Few extreme events.** The capital depends on the tail, and the insurer's own data may hold no pandemic or mass lapse. Industry data, scenarios and judgment fill the gap.
- **Data that doesn't line up.** Correlations between risks need data for the same dates and the same business, and two departments may store them differently.
- **New risks.** Little data exists on cyber or climate risk. OSFI's Guideline B-15 allows other sources or reasonable proxies where climate data has gaps.
- **Old experience.** Lapses recorded while interest rates were steady say little about lapses after a sharp rise.

> [!example]- How much does one missing field change this capital figure? {Example}
> A term insurance block has 100,000 policies of $\$200{,}000$ and 500 policies of $\$2$ million. The insurer keeps $\$500{,}000$ of each large policy and reinsures the rest, but the reinsurance field is blank in the file. Every policy has a probability of death of 0.003. The capital for random fluctuation is 2.7 times the standard deviation of a year's net claims, $\sqrt{\sum q(1-q)b^2}$, where $b$ is the net benefit.
>
> > [!answer]-
> > - With the blank field, the large policies count at $\$2$ million. The standard deviation is $\$4.24$ million and the capital is $\$11.4$ million.
> > - With the correct $\$500{,}000$, they are $\$3.51$ million and $\$9.5$ million.
> > - The capital was overstated by 21%, because of 0.5% of the records.
> > - A comparison of net benefits with the reinsurance records would have found it.

## Pension plan data

A pension plan keeps records for each member over decades, often through several employers and computer systems. CAPSA's [Guideline No. 10](https://www.capsa-acor.org/Documents/View/2101) lists inaccurate member data on service, salary, hours worked and beneficiaries among a plan's operational risks, with errors in calculating contributions and benefits.

[OSFI's guide](https://www.osfi-bsif.gc.ca/en/print/pdf/node/1432) for the actuarial reports of federal plans makes the actuary responsible for data that are sufficient and reliable. Section 2.5 asks the report for two things:

1. a reconciliation of the members, by category, with those of the last report
2. the tests done on the accuracy of the data.

It leaves the choice of tests to the actuary. Examples are:

- comparing contributions and pensions paid with the fund's financial statements
- searching for impossible or unlikely values, such as a date of hire before a date of birth
- comparing each member's birth date, service and salary with the previous file.

> [!example]- What does a default birth date do to this liability? {Example}
> A plan with liabilities of $\$230$ million has 60 pensioners with no birth date. The system fills in 1 January 1900. Their pensions average $\$6{,}000$ a year, and an annuity of 1 for pensioners like them is worth 11.5.
>
> > [!answer]-
> > - The model treats them as more than 120 years old and values their pensions at close to zero.
> > - The missing liability is $60 \times 6{,}000 \times 11.5 = \$4.14$ million, or 1.8% of the total.
> > - A search for one date that appears many times would find it.

## Data issues in a bootstrap model

Shapland's [[ODP Bootstrap Model|over-dispersed Poisson bootstrap]] models the incremental values of a triangle, and some data issues need their own treatment:

- **Negative incremental values.** The log link fails on a negative value. A modified log link uses $\ln(q)$ for $q > 0$, $0$ for $q = 0$ and $-\ln(-q)$ for $q < 0$, which works only while the column's sum is positive. If a column sums to a negative value, every cell is shifted by the largest negative incremental to make it non-negative, the model is fitted, and the shift is taken back out of the fitted values.
- **Missing values.** A missing cell is estimated from the surrounding values, or excluded from the development factor and residual calculations so that it has no residual. An irregular triangle with missing early ages for the older years is handled the same way.
- **Outliers.** An unusually large incremental value distorts the fitted parameters and residuals. It is excluded from the development factor and residual calculations, while its cell is still resampled when simulated triangles are generated.
- **Exposure changes.** When exposures change materially across accident years, the losses are divided by the earned exposures, the model is fitted to pure premiums, and the results are multiplied back by each year's exposures.

> [!trap] Deleting the row for one bad value
> A record with one impossible field still holds valid information in its other fields. Setting the bad field to missing keeps it, and deleting the row loses it, along with any pattern in which records were deleted.
