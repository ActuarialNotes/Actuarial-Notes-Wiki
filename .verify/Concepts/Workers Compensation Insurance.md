---
target: Concepts/Workers Compensation Insurance.md
created: 2026-10-31
---

## [F-001] 'A law change alters the cost of every claim' contradicts Werner's benefit example
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T17:32Z/b3a4
- date: 2026-10-31
- severity: major
- status: open
- locus: bullet 'Statutory benefits in ratemaking (Exam 5)'
- claim: Statutes set the benefit structure ... so a law change alters the cost of every claim.
- evidence: Werner Ch.6 p.102 (PDF p.114), Table 6.6: lowering the maximum from 100% to 83.3% of SAWW changes benefits only for the 125-150% and >150% bands (11,006 -> 9,996; 11,000 -> 9,163); the 31 minimum-bound workers and the 46 between the limits are unchanged ('The number of workers affected by the minimum benefit, 31, is not impacted by the change'). The clause also contradicts the linked Policy Provision Changes page.
- source_rank: 2
- proposed_action: Delete the clause 'so a law change alters the cost of every claim'.
- applied: true
- fingerprint: c02645f85e66

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-31T17:32Z/b3a4
- date: 2026-10-31
- resolves: F-001
- status: resolved
- note: Clause deleted in this run (transcription: removing what the source contradicts). The rest of the bullet matches W&M pp.101-103.

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T17:32Z/b3a4
- date: 2026-10-31
- status_set: in_review
- checks_run: Only the Exam 5 bullet was checked, against W&M Ch.6 pp.100-103 (PDF pp.112-115) and Table 6.6; link to Policy Provision Changes resolves. The rest of the page is Exam 6C (Canadian boards, Meredith principles, funding, the bargain example) with no prior log and not on Exam 5's readings.
- note: Exam 5 bullet checked and corrected (F-001, major, applied). Not verified: the Canadian 6C content needs Exam 6C's readings, which this pass did not consult, so the page stays in review.

## [F-002] Federal programs don't always replace the state's
- entry_type: finding
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:40Z/0e35
- date: 2026-12-25
- severity: minor
- status: open
- locus: Workers compensation in the United States, first paragraph
- claim: Federal programs cover some groups instead, such as federal employees, longshore and harbor workers, and coal miners with black lung disease.
- evidence: The study note, p.8, says black lung victims remain eligible for ordinary workers compensation, with the federal benefit reduced by the state's, and that about 40 states allow state and longshore benefits together.
- source_rank: 2
- proposed_action: Write: 'Federal programs also cover some groups, such as federal employees, longshore and harbor workers, and coal miners with black lung disease. The last two may also be eligible for state benefits.'
- applied: false
- fingerprint: ad4b3a1a05a1

## [F-003] A partner state isn't only one with no fund
- entry_type: finding
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:40Z/0e35
- date: 2026-12-25
- severity: nit
- status: open
- locus: The table of the state's roles, 'Partner'
- claim: Private insurers only, paying the benefits the law sets
- evidence: The study note, p.9, says the partnership exists wherever private insurers may sell the cover, which includes states with a competitive fund.
- source_rank: 2
- proposed_action: Write 'Private insurers, paying the benefits the law sets', without 'only'.
- applied: false
- fingerprint: 4c94caf40c62

## [F-004] The Canadian part names no source
- entry_type: finding
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:40Z/0e35
- date: 2026-12-25
- severity: minor
- status: open
- locus: The opening to 'Interaction with private insurance', except the Werner & Modlin paragraph
- claim: The Meredith principles, the historic bargain, the boards' monopoly, rate groups and experience rating, funding, and subrogation.
- evidence: The Sources section covers only the United States. The study note, p.7, supports the bargain in general terms, but not the three defences or the Canadian facts.
- source_rank: 2
- proposed_action: Cite the reading for each section, such as a provincial statute or board, or cut what has none.
- applied: false
- fingerprint: 0f819d5c4d87

## [C-002] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:40Z/0e35
- date: 2026-12-25
- status_set: in_review
- checks_run: U.S. section read whole against the study note, pp.7 to 13: the federal programs, the three roles, the 2016 counts and states, self-insurance, the residual market, Medicare and set-asides. The example follows from pp.10 and 11.
- sources_checked: Germani et al., Government Insurers Study Note, CAS, April 2017, pp.7-13, sha256:f3c3d4873705244ccbf7e7e59704f303073f91392d534a4b9e5fb7b9c0904d4f — https://www.casact.org/sites/default/files/2021-03/6C_Government_Insurers_Study_Note.pdf
- note: The U.S. section is supported, apart from two wording issues. The page isn't verified because the Canadian part names no source.
