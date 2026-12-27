---
target: questions/exam-f2ret/f2ret-an-029.md
created: 2026-12-25
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T20:37Z/3e95
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved without the key; the answer agrees. Every figure was recalculated and agrees. The rule was read in the source.
- sources_checked: Ontario Regulation 909 under the Pension Benefits Act, section 76(5) and (10), sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/regulation/900909; IAS 1, paragraphs 27 and 28, as adopted in Commission Regulation (EU) 2023/1803, sha256:277e50295f33dee5ca91bf71bb735764145f3d8c613f270ad02ac80d4c10d57c — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1803

## [F-001] No outside source is cited
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:37Z/3e95
- date: 2026-12-25
- severity: minor
- status: open
- locus: Source line
- claim: The source line names only two Actuarial Notes pages.
- evidence: Section 76 of Ontario's Regulation 909 requires the accrual basis for a pension plan's financial statements. It supports the treatment in this question.
- source_rank: 1
- proposed_action: Add Regulation 909, section 76, to the source line.
- applied: false
- fingerprint: 828d79b6f44a

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk3
- run_id: 2026-12-25T21:40Z/chk3
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Regulation 909, section 76, is in the source line. Subsection 76(5) requires the accrual basis.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk3
- run_id: 2026-12-25T21:40Z/chk3
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The source line is the only change. Figures recalculated: 65.6, 2.2 and 0.4.
- sources_checked: Ontario Regulation 909 under the Pension Benefits Act, section 76, sha256:823c0c4c44d8b10b45c193e924bfad19417c12554c05c37dc77fd3b280c84391 — https://www.ontario.ca/laws/docs/900909_e.doc
