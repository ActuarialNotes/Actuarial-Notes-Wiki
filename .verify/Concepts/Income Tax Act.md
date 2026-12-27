---
target: Concepts/Income Tax Act.md
created: 2026-12-23
---

## [F-001] Year-by-year pension test is only for connected members
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T16:25Z/af96
- date: 2026-12-23
- severity: major
- status: open
- locus: Maximum pension at retirement
- claim: The Regulations apply the test year by year for service after 1990.
- evidence: Income Tax Regulations 8504(1)(a)(i) tests a year after 1990 on its own only if the member was connected with a participating employer in that year. 8504(1)(a)(ii) tests all other service together: the lesser of 2% of highest average compensation and the defined benefit limit, times years of service.
- source_rank: 2
- proposed_action: Say who the year-by-year test covers.
- applied: true
- fingerprint: bb80924670ad

## [F-002] Transfer factors are interpolated only up to age 65
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T16:25Z/af96
- date: 2026-12-23
- severity: nit
- status: open
- locus: Transfers of commuted value
- claim: Factors between whole ages are interpolated.
- evidence: Income Tax Regulations 8517(1) interpolates only where the factor for the next age is higher. After 65 the factors fall, and the factor for the whole age is used.
- source_rank: 2
- proposed_action: Limit the sentence to ages up to 65.
- applied: true
- fingerprint: 250a04661037

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T16:25Z/af96
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the source.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T16:25Z/af96
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the source.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T16:25Z/af96
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: PA and pension limits, early retirement reduction, bridge and combined limits (YMPE and additional YMPE averages), transfer factors, 25% surplus rule, designated plan definition, RCA tax; examples recomputed.
- sources_checked: Income Tax Act (Canada), ss. 147.1, 147.2(2), 207.5, 207.7, consolidation current to November 12, 2026, sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml; Income Tax Regulations (C.R.C., c. 945), ss. 8300-8301, 8500-8504, 8515-8517, consolidation current to November 12, 2026, sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml
- note: Every rule read in the source; every example recomputed in code.
