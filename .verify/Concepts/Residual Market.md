---
target: Concepts/Residual Market.md
created: 2026-12-25
---

## [F-001] A workers compensation fact reads as if it covered every line
- entry_type: finding
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:40Z/0e35
- date: 2026-12-25
- severity: nit
- status: open
- locus: The residual market in the United States, the paragraph after the table
- claim: Residual market rates are generally higher than voluntary rates, but the business still tends to lose money.
- evidence: The study note, p.11, says this of workers compensation only. Its 105% to 115% is NCCI's.
- source_rank: 2
- proposed_action: Start the paragraph 'In workers compensation, residual market rates are generally higher...'.
- applied: false
- fingerprint: 01c695ba4c42

## [F-002] The Canadian part names no source
- entry_type: finding
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:40Z/0e35
- date: 2026-12-25
- severity: minor
- status: open
- locus: The opening, the table of two structures, and 'Size of the residual market'
- claim: Every licensed insurer shares the results in proportion to its voluntary market share under either structure; the facility and pool table; depopulation and its tools.
- evidence: The Sources section covers only the United States, and no Canadian reading is named.
- source_rank: 2
- proposed_action: Cite the Facility Association's plan of operation for the sharing and the table, or cut what has no source.
- applied: false
- fingerprint: b34359e956a2

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:40Z/0e35
- date: 2026-12-25
- status_set: in_review
- checks_run: U.S. section read whole against the study note: the auto mechanisms and Maryland's insurer (p.3), FAIR and windstorm plans (p.4), the two declinations, the three forms and the 105% to 115% combined ratio (p.11). The example was recomputed: $5 million and $0.3 million.
- sources_checked: Germani et al., Government Insurers Study Note, CAS, April 2017, pp.2-4 and 10-11, sha256:f3c3d4873705244ccbf7e7e59704f303073f91392d534a4b9e5fb7b9c0904d4f — https://www.casact.org/sites/default/files/2021-03/6C_Government_Insurers_Study_Note.pdf
- note: The U.S. section is supported, apart from one small wording issue. The page isn't verified because the Canadian part names no source.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:53Z/76b8
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The paragraph now starts 'In workers compensation'.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:53Z/76b8
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: The Canadian part now names its sources, and each claim was read against them. One statement about eligibility is too broad and is logged separately.

## [F-003] The eligibility rule isn't the same in Alberta
- entry_type: finding
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:53Z/76b8
- date: 2026-12-25
- severity: minor
- status: open
- locus: The paragraph before 'Leaving the residual market'
- claim: A private passenger vehicle qualifies only where the law lets the insurer decline it.
- evidence: Article X, section 3, gives this rule for every jurisdiction other than Alberta. Section 4 also lets in an Alberta risk that meets criteria in the Association's Manual of Rules and Rates. Section 2 applies the test only where a risk sharing pool could take the risk.
- source_rank: 1
- proposed_action: Write: 'Where a pool operates, outside Alberta, a private passenger vehicle qualifies only where the law lets the insurer decline it. Alberta's rules add criteria of their own.'
- applied: false
- fingerprint: 112923b61baf

## [F-004] A growing share as a sign of low rates now has a source to cite
- entry_type: finding
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:53Z/76b8
- date: 2026-12-25
- severity: nit
- status: open
- locus: Leaving the residual market, last paragraph
- claim: A growing share of vehicles in the residual market can be a sign that insurers find the approved rates too low for some risks.
- evidence: No listed source says this. The examiner's report for CAS Exam 6-US, Spring 2015, question 8(f), accepted that insurers who can't rate high-risk drivers properly tighten their underwriting, which enlarges the residual market. That question is about limits on classification.
- source_rank: 2
- proposed_action: Keep the sentence, add 'or that limits on classification keep insurers from charging for them', and cite the examiner's report.
- applied: false
- fingerprint: cda6249a8339

## [C-002] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:53Z/76b8
- date: 2026-12-25
- status_set: in_review
- checks_run: Whole page read. Jurisdictions agree in Dutil (2008) and on the Association's current About Us page. The sharing rules were read in Article V: private passenger results by voluntary car years, and Ontario's pool half by those car years and half by cars transferred. The first example was recomputed: 1.104, 1.403 and 27%.
- sources_checked: Dutil, Facility Association, CAS, May 2008, pp.1-5, sha256:9e95fc241c006eabdaf6991179e47cd6ad4b5e475903eedf2092a3a3004f3c65 — https://www.casact.org/sites/default/files/2021-03/6C_Dutil.pdf; Facility Association, About Us, Who we are; What we do, sha256:40bb65071e5ce2e19f7fbaddb1729e808b49e88c1e7c0516ae485559381e063c — https://www.facilityassociation.com/about-us; Facility Association, FAQ, Consumer; Brokers & Agents, sha256:05a7f424241f81a143610c5baedae2ae2dc0a7f441e99cea035ca31405d2b6fe — https://www.facilityassociation.com/faq; Facility Association, Plan of Operation, effective January 1, 2023, Article V, sections 1, 3 and 4; Article X, sections 1-4, sha256:53f625c1e81e8a42510a181dcbb5218e5058672a8718186cf96c3959a19402df — https://facilityassociation.com/docs/0000%20PoP%20-%20Complete%20Document%20%28IFRS17%29%20effective%20January%201%202023.pdf; CAS, Exam 6-US Spring 2015 with Examiner's Report, Question 8(f), PDF pp.11 and 62, sha256:74212eca0e5647be99654576b10820080342caa5eff8212d761029d01c34d597 — https://www.casact.org/sites/default/files/2021-03/sp15-6us_0.pdf; Germani et al., Government Insurers Study Note, CAS, April 2017, pp.2-4 and 10-11, sha256:f3c3d4873705244ccbf7e7e59704f303073f91392d534a4b9e5fb7b9c0904d4f — https://www.casact.org/sites/default/files/2021-03/6C_Government_Insurers_Study_Note.pdf
- note: One statement about who qualifies is wrong for Alberta, so the page stays in review until it is changed. The rest is supported.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:55Z/187c
- date: 2026-12-25
- resolves: F-003
- status: resolved
- note: The sentence now limits the rule to places where a pool operates outside Alberta, and says Alberta adds its own criteria.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:55Z/187c
- date: 2026-12-25
- resolves: F-004
- status: resolved
- note: The sentence now includes limits on classification, and the examiner's report is cited as describing U.S. insurers.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:55Z/187c
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck of the changed text. The eligibility sentence was read against Article X, sections 2 to 4, of the Plan of Operation, and the growing-share sentence against the examiner's report for question 8(f). The rest of the page is unchanged since the whole-page check in run 2026-12-25T22:53Z/76b8.
- sources_checked: Dutil, Facility Association, CAS, May 2008, pp.1-5, sha256:9e95fc241c006eabdaf6991179e47cd6ad4b5e475903eedf2092a3a3004f3c65 — https://www.casact.org/sites/default/files/2021-03/6C_Dutil.pdf; Facility Association, About Us, Who we are; What we do, sha256:40bb65071e5ce2e19f7fbaddb1729e808b49e88c1e7c0516ae485559381e063c — https://www.facilityassociation.com/about-us; Facility Association, FAQ, Consumer; Brokers & Agents, sha256:05a7f424241f81a143610c5baedae2ae2dc0a7f441e99cea035ca31405d2b6fe — https://www.facilityassociation.com/faq; Facility Association, Plan of Operation, effective January 1, 2023, Article V, sections 1, 3 and 4; Article X, sections 1-4, sha256:53f625c1e81e8a42510a181dcbb5218e5058672a8718186cf96c3959a19402df — https://facilityassociation.com/docs/0000%20PoP%20-%20Complete%20Document%20%28IFRS17%29%20effective%20January%201%202023.pdf; CAS, Exam 6-US Spring 2015 with Examiner's Report, Question 8(f), PDF pp.11 and 62, sha256:74212eca0e5647be99654576b10820080342caa5eff8212d761029d01c34d597 — https://www.casact.org/sites/default/files/2021-03/sp15-6us_0.pdf; Germani et al., Government Insurers Study Note, CAS, April 2017, pp.2-4 and 10-11, sha256:f3c3d4873705244ccbf7e7e59704f303073f91392d534a4b9e5fb7b9c0904d4f — https://www.casact.org/sites/default/files/2021-03/6C_Government_Insurers_Study_Note.pdf
- note: Supported, with nothing open.
