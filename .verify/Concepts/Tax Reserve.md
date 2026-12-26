---
target: Concepts/Tax Reserve.md
created: 2026-12-23
---

## [F-001] When Canada's contractual service margin is taxed
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- severity: major
- status: open
- locus: Canada, effect of the formula
- claim: The 90% is taxed when policies are issued and the 10% as the margin is earned.
- evidence: Budget 2022 says the 10% was allowed for future expenses not attributed to the contracts, and that it comes into income when those expenses are incurred. The segregated fund margin is fully deductible.
- source_rank: 2
- proposed_action: The sentence is replaced with the budget's explanation.
- applied: true
- fingerprint: d664c0d825af

## [F-002] Contracts under the 80% rule
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- severity: minor
- status: open
- locus: Other U.S. reserves, table
- claim: Only 80% of unearned premiums on nonlife business counts.
- evidence: 26 USC 807(e)(5) also covers premiums received in advance, and applies to contracts not described in 816(b)(1)(B), which covers life insurance, annuities and noncancellable accident and health.
- source_rank: 2
- proposed_action: The row now names the items and the contracts.
- applied: true
- fingerprint: b3facaa989a9

## [F-003] Adjustment for tax-exempt interest missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- severity: minor
- status: open
- locus: Other U.S. reserves, first paragraph
- claim: The increase in the listed items is deductible.
- evidence: 26 USC 807(a)-(b) first reduces the closing balance by the policyholders' share of tax-exempt interest and of the increase in certain policy cash values.
- source_rank: 2
- proposed_action: A sentence on the reduction is added.
- applied: true
- fingerprint: 014054a7faca

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page: The sentence is replaced with the budget's explanation.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page: The row now names the items and the contracts.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected on the page: A sentence on the reduction is added.

## [F-004] Current text of the Canadian regulation not read
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- severity: minor
- status: open
- locus: Canada, formula
- claim: The maximum reserve is (A + B - 0.9C) - (D - 0.9E) for years beginning after 2022.
- evidence: The formula matches Bill C-32 as passed in December 2022. The current consolidated Income Tax Regulations, section 1404, could not be opened (laws-lois.justice.gc.ca and CanLII returned 403), so a later amendment can't be ruled out.
- source_rank: 2
- proposed_action: Open section 1404(3) on the Justice Laws site and confirm the formula is unchanged.
- applied: false
- fingerprint: 695ecd988b23

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:36Z/96c4
- date: 2026-12-23
- status_set: in_review
- checks_run: each U.S. rule against the Code; Canadian formula against the enacting bill; examples recomputed (109,281; 7,281; 486; 71; 415; 460)
- sources_checked: 26 USC 807, (a)-(f) — https://www.law.cornell.edu/uscode/text/26/807 (sha256 892db7d04130f99d989cc4585743e28a8ff29b4ee3f6299ee1e28f38382a5831); 26 USC 846, (a)-(d) — https://www.law.cornell.edu/uscode/text/26/846 (sha256 ca05b4423257f80c8f87e7549d336c12cccdf3d6d2554a8e9a5c769a0385cd2a); 26 USC 816, (b)(1)(B) — https://www.law.cornell.edu/uscode/text/26/816 (sha256 b42eabff72f4591655f941b7783e49c636c226d7389e43f7f4b66d585cdd3331); Bill C-32 (44th Parl., 1st Sess.), royal assent, section 80, Income Tax Regulations 1404(3) — https://www.parl.ca/DocumentViewer/en/44-1/bill/C-32/royal-assent (sha256 d690e14607d1639536f9eac63eda3d1c8424fb30a36753861044922309ab75d6); Budget 2022, Tax Measures: Supplementary Information, IFRS 17 section — https://budget.canada.ca/2022/report-rapport/tm-mf-en.html (sha256 528a477c86def6f6ccec062db8fe7be0066915d69f167f0ead3eee690c49e961)
- note: The Canadian formula was read in the enacting bill only. The Justice Laws site refused access, so today's text of section 1404 is unread.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-24T00:11Z/e206
- date: 2026-12-24
- resolves: F-004
- status: resolved
- note: Section 1404(3) was read in Justice Canada's own XML consolidation, current to November 12, 2026. The formula is A + B - (0.9 x C) - (D - (0.9 x E)), as on the page. The only amendment listed since 2009 is 2022, c. 19, s. 80, which applies to taxation years that begin after 2022.

## [F-005] Segregated funds also left out of the reinsurance margin
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-24T00:11Z/e206
- date: 2026-12-24
- severity: minor
- status: open
- locus: Canada, definition of E
- claim: E is the CSM in the reinsurance contracts held.
- evidence: Income Tax Regulations s. 1404(3), description of E: the margin is counted only for reinsurance of life insurance policies in Canada that are not segregated fund policies.
- source_rank: 2
- proposed_action: The definition of E now says segregated fund policies are left out.
- applied: true
- fingerprint: 660449ca3359

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T00:11Z/e206
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: All U.S. rules read again in 26 USC 807(a)-(f), 816(b)(1)(B) and 846; every term of the Canadian formula read in the current section 1404(3); start date read in Bill C-32, s. 80(4); reasons for the 90% and 10% read in Budget 2022; the three earlier corrections are on the page and match the sources; examples recomputed (109,281; 7,281; 486; 71; 415; 460).
- sources_checked: 26 USC 807, (a)-(f) — https://www.law.cornell.edu/uscode/text/26/807 (sha256 892db7d04130f99d989cc4585743e28a8ff29b4ee3f6299ee1e28f38382a5831); 26 USC 846, (a)-(d) — https://www.law.cornell.edu/uscode/text/26/846 (sha256 ca05b4423257f80c8f87e7549d336c12cccdf3d6d2554a8e9a5c769a0385cd2a); 26 USC 816, (b)(1)(B) — https://www.law.cornell.edu/uscode/text/26/816 (sha256 b42eabff72f4591655f941b7783e49c636c226d7389e43f7f4b66d585cdd3331); Bill C-32 (44th Parl., 1st Sess.), royal assent, section 80, Income Tax Regulations 1404(3) — https://www.parl.ca/DocumentViewer/en/44-1/bill/C-32/royal-assent (sha256 d690e14607d1639536f9eac63eda3d1c8424fb30a36753861044922309ab75d6); Budget 2022, Tax Measures: Supplementary Information, IFRS 17 section — https://budget.canada.ca/2022/report-rapport/tm-mf-en.html (sha256 528a477c86def6f6ccec062db8fe7be0066915d69f167f0ead3eee690c49e961); Income Tax Regulations (C.R.C., c. 945), ss. 1404(3), 1406 and 1407, Justice Canada consolidation current to November 12, 2026, sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml
- note: The Justice Laws website refused access, so the regulation was read in the XML files Justice Canada publishes.

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-24T00:11Z/e206
- date: 2026-12-24
- resolves: F-005
- status: resolved
- note: Fixed on the page.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: f2gb-2026-12-24
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: The rest of the page was already checked and hasn't changed; the new section was read against the source and its example recomputed. Regulation 1400(3) gives A + B + 0.95C, less 0.9 of the margin on non-cancellable or guaranteed renewable policies. 13.4 and 0.8 recomputed. The 0.95 leaves out claims under structured settlements, a detail the page doesn't need.
- sources_checked: Income Tax Regulations, sections 1400 to 1404, sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml; 26 USC 807, (a)-(f) — https://www.law.cornell.edu/uscode/text/26/807 (sha256 892db7d04130f99d989cc4585743e28a8ff29b4ee3f6299ee1e28f38382a5831); 26 USC 846, (a)-(d) — https://www.law.cornell.edu/uscode/text/26/846 (sha256 ca05b4423257f80c8f87e7549d336c12cccdf3d6d2554a8e9a5c769a0385cd2a); 26 USC 816, (b)(1)(B) — https://www.law.cornell.edu/uscode/text/26/816 (sha256 b42eabff72f4591655f941b7783e49c636c226d7389e43f7f4b66d585cdd3331); Bill C-32 (44th Parl., 1st Sess.), royal assent, section 80, Income Tax Regulations 1404(3) — https://www.parl.ca/DocumentViewer/en/44-1/bill/C-32/royal-assent (sha256 d690e14607d1639536f9eac63eda3d1c8424fb30a36753861044922309ab75d6); Budget 2022, Tax Measures: Supplementary Information, IFRS 17 section — https://budget.canada.ca/2022/report-rapport/tm-mf-en.html (sha256 528a477c86def6f6ccec062db8fe7be0066915d69f167f0ead3eee690c49e961); Income Tax Regulations (C.R.C., c. 945), ss. 1404(3), 1406 and 1407, Justice Canada consolidation current to November 12, 2026, sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml
