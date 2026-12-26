---
target: Concepts/Captive Insurance Company.md
created: 2026-12-23
---

## [F-001] Cost and purpose of a captive stated too strongly
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:28Z/a431
- date: 2026-12-23
- severity: minor
- status: open
- locus: Opening paragraph and the paragraph below the table
- claim: A captive insures the risks of its owners, and a pure captive has the highest cost.
- evidence: SOA, Captive Insurance (Study Note, May 2025), PDF p.10, gives pure captives high start-up costs and capital relative to group captives, and says rental captives have relatively high running costs, so 'highest cost' is not stated. PDF p.6 lists rental captives, which insure unrelated organizations.
- source_rank: 2
- proposed_action: The page now says 'mainly insures' and compares start-up and capital costs with a group captive.
- applied: true
- fingerprint: f30d3bd117a6

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:28Z/a431
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page in this pass. The page now says 'mainly insures' and compares start-up and capital costs with a group captive.

## [F-002] Two reasons to form a captive did not match the study note
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:28Z/a431
- date: 2026-12-23
- severity: minor
- status: open
- locus: Reasons to form a captive, first two bullets
- claim: Cover is priced above what the owner's own losses justify, and the owner gains control over coverage terms and claims handling.
- evidence: SOA, Captive Insurance (Study Note, May 2025), PDF p.7, says commercial cover may be unavailable or unaffordable, and that a captive gives increased control of insurance costs through risk management. It does not mention coverage terms or claims handling.
- source_rank: 2
- proposed_action: Both bullets now say what the study note says.
- applied: true
- fingerprint: e4caec6b0d85

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:28Z/a431
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page in this pass. Both bullets now say what the study note says.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:28Z/a431
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every sentence and table row against its source; worked example recomputed (700,000 less 250,000 is 450,000); links
- sources_checked: SOA, Captive Insurance (Study Note, May 2025), PDF pp.6-13, sha256:bd24dc208d0d0005d9875453ed88aa7359cec785ee7a157b6e9006fe0c3e551c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/study-note/2025-11-gi-201-study-note-captive-ins.pdf; International Actuarial Association, IAA Risk Book, Non-Life Perils and Coverages (May 2023), PDF p.11 footnote 3 (definition), sha256:222ab3dd99fbba4018ea3a10316a487f748b45772ce1a893e9cae77578350734 — https://actuaries.org/app/uploads/2025/08/IAARiskBook_NonLifePerilsAndCoverages_2023-05.pdf; British Columbia, Insurance (Captive Company) Act, RSBC 1996 c.227, ss.1, 5, 6, sha256:0a9c619a918cc2ab2620af6c7d2248fa87f74e2f8c22c8f2de3575c05cc49a58 — https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/96227_01
- note: Read in full. Three statements corrected.
