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

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:53Z/76b8
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: The section now says federal programs 'also' cover these groups, and that the last two may be eligible for state benefits.

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:53Z/76b8
- date: 2026-12-25
- resolves: F-003
- status: resolved
- note: 'Only' was removed from the Partner row.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:53Z/76b8
- date: 2026-12-25
- resolves: F-004
- status: resolved
- note: The Canadian part now names its sources, and each claim was read against them. The claims with no source were cut.

## [F-005] For some employers it is the employer, not the board, that takes over the claim
- entry_type: finding
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:53Z/76b8
- date: 2026-12-25
- severity: nit
- status: open
- locus: Injuries caused by someone else
- claim: If the worker takes the benefits, the board takes over the claim against that person by subrogation, and pays the worker any amount left after its costs.
- evidence: Section 30(10) says this for Schedule 1 employers. Under s.30(11), a Schedule 2 employer, which pays its own workers' claims, takes over the claim. Under s.30(12), the surplus is what remains after the costs of the action and of the benefits.
- source_rank: 1
- proposed_action: Write: 'the board, or an employer that pays its own claims, takes over the claim ... and pays the worker any amount left after the costs of the action and the benefits.'
- applied: false
- fingerprint: 6938c1ac0424

## [F-006] Werner & Modlin isn't in the Sources list
- entry_type: finding
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:53Z/76b8
- date: 2026-12-25
- severity: nit
- status: open
- locus: Statutory benefits in ratemaking; Sources
- claim: The section follows Werner & Modlin, and speaks of the state average weekly wage.
- evidence: The Sources section doesn't list the text. Its benefit limits are U.S. ones, but the section sits among the Canadian parts.
- source_rank: 2
- proposed_action: Add Werner & Modlin's Basic Ratemaking to Sources, and start the section 'In the United States, statutes set...'.
- applied: false
- fingerprint: 4207fe426a8e

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:53Z/76b8
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Whole page read. The Ontario facts were read in the Act's own text, the board facts on AWCBC's pages and the benefit paragraph in Werner & Modlin. The loss-of-earnings example follows s.43(2): 85% of $400 is $340 a week, and s.43(1) ends it at 65 for a worker hurt before 63. The bargain example was recomputed: $243,000 and $182,250.
- sources_checked: Ontario, Workplace Safety and Insurance Act, 1997, sections 26-30, 43, 49, 51, 81, 83 and 96, sha256:46db98f82ba75a06eaf77b55776463fe4742b894b6a41bd10c1d120ee93144d1 — https://www.ontario.ca/laws/docs/97w16_e.doc; AWCBC, Workers' Compensation Essentials, principles, boards, premiums and benefits, sha256:c611c1e11fa626991b6b338188982405e75b2e70993a8c8cb570ae10bff47b46 — https://awcbc.org/about-us/our-members/workers-compensation-essentials; AWCBC, History, Meredith principles, sha256:296b069440453ba289c3de3960aaf91bebcabb42f4bfadf471aadb3c5ace1618 — https://awcbc.org/about-us/history; Werner & Modlin, Basic Ratemaking, PDF pp.113-114, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Germani et al., Government Insurers Study Note, CAS, April 2017, pp.7-13, sha256:f3c3d4873705244ccbf7e7e59704f303073f91392d534a4b9e5fb7b9c0904d4f — https://www.casact.org/sites/default/files/2021-03/6C_Government_Insurers_Study_Note.pdf
- note: Supported, with two small wording points.

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:55Z/187c
- date: 2026-12-25
- resolves: F-005
- status: resolved
- note: The page now names the employer that pays its own claims, and takes the surplus after the action and the benefits.

## [F-006/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:55Z/187c
- date: 2026-12-25
- resolves: F-006
- status: resolved
- note: The section now says it describes the United States, and Werner & Modlin is in Sources.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-us2
- run_id: 2026-12-25T22:55Z/187c
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Recheck of the changed text. The subrogation sentences were read against s.30(10) to (12) of Ontario's Act, and the benefit section against Werner & Modlin, chapter 6. The rest of the page is unchanged since the whole-page check in run 2026-12-25T22:53Z/76b8.
- sources_checked: Ontario, Workplace Safety and Insurance Act, 1997, sections 26-30, 43, 49, 51, 81, 83 and 96, sha256:46db98f82ba75a06eaf77b55776463fe4742b894b6a41bd10c1d120ee93144d1 — https://www.ontario.ca/laws/docs/97w16_e.doc; AWCBC, Workers' Compensation Essentials, principles, boards, premiums and benefits, sha256:c611c1e11fa626991b6b338188982405e75b2e70993a8c8cb570ae10bff47b46 — https://awcbc.org/about-us/our-members/workers-compensation-essentials; AWCBC, History, Meredith principles, sha256:296b069440453ba289c3de3960aaf91bebcabb42f4bfadf471aadb3c5ace1618 — https://awcbc.org/about-us/history; Werner & Modlin, Basic Ratemaking, PDF pp.113-114, sha256:6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf; Germani et al., Government Insurers Study Note, CAS, April 2017, pp.7-13, sha256:f3c3d4873705244ccbf7e7e59704f303073f91392d534a4b9e5fb7b9c0904d4f — https://www.casact.org/sites/default/files/2021-03/6C_Government_Insurers_Study_Note.pdf
- note: Supported, with nothing open.
