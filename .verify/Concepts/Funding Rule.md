---
target: Concepts/Funding Rule.md
created: 2026-12-23
---

## [F-001] Amendment schedules are not replaced at the next valuation
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T16:25Z/af96
- date: 2026-12-23
- severity: minor
- status: open
- locus: Special payments
- claim: Each new valuation replaces the going-concern schedules with one new 10-year schedule.
- evidence: Regulation 909 s. 5(1.0.0.1)(b) resets only the 10-year schedule. Payments for an amendment under clause (e) run eight years from the amendment, and s. 7.0.1 ends or shortens them only when there is a going-concern excess.
- source_rank: 2
- proposed_action: Say that the amendment schedule runs on.
- applied: true
- fingerprint: 02856b1e1afa

## [F-002] Limit on the surplus used is a figure in the last report
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T16:25Z/af96
- date: 2026-12-23
- severity: minor
- status: open
- locus: Contribution holidays, item 2
- claim: The limit is the surplus in the last report, less what has been used.
- evidence: Regulation 909 s. 7.0.3(4) takes the smaller of the available surplus the last report gives for that fiscal year and the surplus the cost certificate estimates. It has no deduction for amounts used.
- source_rank: 2
- proposed_action: Use the rule as written.
- applied: true
- fingerprint: 2600d91fb218

## [F-003] Retired members left out of the notice
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T16:25Z/af96
- date: 2026-12-23
- severity: minor
- status: open
- locus: Contribution holidays, item 3
- claim: Notice goes to members, former members and the union.
- evidence: Regulation 909 s. 8(2) also names retired members and any advisory committee, and s. 8(4) sets the first six months of the fiscal year as the normal deadline.
- source_rank: 2
- proposed_action: Add retired members and the time.
- applied: true
- fingerprint: 6b61a5a29586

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

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T16:25Z/af96
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected from the source.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T16:25Z/af96
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: PfAD formula and every value in Table 1, benchmark discount rate, special payment periods and start dates, available surplus, 80% amendment rule, federal minimum, tax maximum; examples recomputed.
- sources_checked: Ontario Regulation 909 (General) under the Pension Benefits Act, ss. 3.0.1, 4, 5, 7.0.1-7.1, 8, 11.1, 11.2 and its Table 1, consolidation from July 1, 2026, sha256:7a6dd4efa9d80dc62434382b2f2f5114fff72fc9d8564e9db1ea949be4ff2652 — https://www.ontario.ca/laws/regulation/900909; Ontario Pension Benefits Act, R.S.O. 1990, c. P.8, ss. 14.0.1, 55, 55.1, 55.2, consolidation from November 30, 2026, sha256:5bb4264054d549d73f8050b322468ddd9ec756541ba4dcdad79bf0da08e2e282 — https://www.ontario.ca/laws/statute/90p08; Pension Benefits Standards Act, 1985, s. 10.1, sha256:9b8d004e0fb8deaf19c6b7e8a5682ff4541ead409dc9ecde82ea1c65a85627c6 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/P-7.01.xml; Pension Benefits Standards Regulations, 1985 (SOR/87-19), ss. 9, 9.3, consolidation current to March 31, 2026, sha256:8870c0b56d35d163a83c6a0257e15c477d5c5d17a1e0aa4928e17254730f73fb — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/SOR-87-19.xml; Income Tax Act (Canada), s. 147.2(2), consolidation current to November 12, 2026, sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml; Income Tax Regulations (C.R.C., c. 945), s. 8516, consolidation current to November 12, 2026, sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml; SOA RET 301 March 2026 model solutions, maximum permissible contributions, sha256:69a1a64f4348ecd5bcdb916e1db07270e6c0bf2f03a570b37eccb268d1b200ac — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-03-ret301-solutions.pdf
- note: Every rule read in the source; every example recomputed in code.

## [F-004] Plan amendment page no longer has a section on filings
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-24T00:11Z/e206
- date: 2026-12-24
- severity: minor
- status: open
- locus: Benefit improvements, last sentence
- claim: The plan amendment page gives the filings.
- evidence: The page now has a section headed Notice and registration. It covers registering an Ontario amendment and the notice to members, and lists no other filings.
- source_rank: 4
- proposed_action: The sentence now says the page covers notice and registration, and links to that section.
- applied: true
- fingerprint: 113caf3272f4

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-24T00:11Z/e206
- date: 2026-12-24
- status_set: verified
- confidence: high
- checks_run: Check of one sentence only, the pointer to the Plan Amendment page. It now names what that page covers and opens its Notice and registration section. The rest of the page is the same as the version verified earlier on 2026-12-23.
- sources_checked: Ontario Regulation 909 (General) under the Pension Benefits Act, ss. 3.0.1, 4, 5, 7.0.1-7.1, 8, 11.1, 11.2 and its Table 1, consolidation from July 1, 2026, sha256:7a6dd4efa9d80dc62434382b2f2f5114fff72fc9d8564e9db1ea949be4ff2652 — https://www.ontario.ca/laws/regulation/900909; Ontario Pension Benefits Act, R.S.O. 1990, c. P.8, ss. 14.0.1, 55, 55.1, 55.2, consolidation from November 30, 2026, sha256:5bb4264054d549d73f8050b322468ddd9ec756541ba4dcdad79bf0da08e2e282 — https://www.ontario.ca/laws/statute/90p08; Pension Benefits Standards Act, 1985, s. 10.1, sha256:9b8d004e0fb8deaf19c6b7e8a5682ff4541ead409dc9ecde82ea1c65a85627c6 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/P-7.01.xml; Pension Benefits Standards Regulations, 1985 (SOR/87-19), ss. 9, 9.3, consolidation current to March 31, 2026, sha256:8870c0b56d35d163a83c6a0257e15c477d5c5d17a1e0aa4928e17254730f73fb — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/SOR-87-19.xml; Income Tax Act (Canada), s. 147.2(2), consolidation current to November 12, 2026, sha256:1944d794b68f1f7371bf04a3222e03556005d25502b3803ad37a7ec7481c0f4c — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml; Income Tax Regulations (C.R.C., c. 945), s. 8516, consolidation current to November 12, 2026, sha256:ff82c110d48b1111c80d1db75b53c192892bcab9ccea4c22af90104f2342645f — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/C.R.C.,_c._945.xml; SOA RET 301 March 2026 model solutions, maximum permissible contributions, sha256:69a1a64f4348ecd5bcdb916e1db07270e6c0bf2f03a570b37eccb268d1b200ac — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-03-ret301-solutions.pdf
- note: Its sources were not opened again.

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-24T00:11Z/e206
- date: 2026-12-24
- resolves: F-004
- status: resolved
- note: Fixed on the page.
