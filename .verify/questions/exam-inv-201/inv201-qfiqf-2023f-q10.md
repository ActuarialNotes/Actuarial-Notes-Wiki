---
target: questions/exam-inv-201/inv201-qfiqf-2023f-q10.md
created: 2026-12-23
---

## [F-001] Examiners' overall comment was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:47Z/cfad
- date: 2026-12-23
- severity: minor
- status: open
- locus: examiner report
- claim: The examiners' comment on the question as a whole wasn't on the page.
- evidence: The SOA's curated solutions print it above the answer to part (a).
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: 25f5fa6b6e14

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:47Z/cfad
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [F-002] Examiners' comment on part (a) stopped mid sentence
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:47Z/cfad
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (a), examiner report
- claim: The end of the comment on part (a) was missing or was left in the answer's picture.
- evidence: The SOA's curated solutions print it in full.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: 1b798c8bdf29

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:47Z/cfad
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the SOA's document.

## [F-003] Examiners' comment on part (b) stopped mid sentence
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:47Z/cfad
- date: 2026-12-23
- severity: minor
- status: open
- locus: part (b), examiner report
- claim: The end of the comment on part (b) was missing or was left in the answer's picture.
- evidence: The SOA's curated solutions print it in full.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: 9a81dac673d8

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:47Z/cfad
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected from the SOA's document.

## [F-004] Text belonging to one part sat in another
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:47Z/cfad
- date: 2026-12-23
- severity: minor
- status: open
- locus: question parts
- claim: The assumption on the Vasicek hedge used in part (d) was in part (c).
- evidence: Order of the SOA's page.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: 6df5947f4008

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:47Z/cfad
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: Corrected from the SOA's document.

## [F-005] Given delta has an extra factor G
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:47Z/cfad
- date: 2026-12-23
- severity: major
- status: open
- locus: parts (a) and (b)
- claim: The delta given in the question is ∫ G e^(−m(s−t)) [N(d1) − 1] …, and the answer carries it into B_t, leaving a term in (1 − G). The put in part (a) also uses S_t where the fund value belongs.
- evidence: With F_t = S_t e^(−mt), the put is G e^(−r(s−t)) N(−d2) − F_t e^(−m(s−t)) N(−d1), with F_t/G inside d1. Its delta is −e^(−ms) N(−d1), with no G. The stock terms then cancel, so B_t = ∫ [(T−s)/(T−t)] G e^(−r(s−t)) N(−d2) sp_x μ ds.
- source_rank: 1
- proposed_action: Add a note giving the corrected delta and B_t.
- applied: false
- fingerprint: aac3a3934699

## [F-006] Two misprints in the definitions
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:47Z/cfad
- date: 2026-12-23
- severity: minor
- status: open
- locus: stem
- claim: The force of mortality is given without a minus sign, and Ω and Υ discount by e^(−r(T−t)).
- evidence: μ = −(d tp_x/dt)/tp_x. A benefit paid at death at time s is discounted by e^(−r(s−t)), which the answer uses from the put price on.
- source_rank: 1
- proposed_action: Add a note.
- applied: false
- fingerprint: 5e1fb12ecef1

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:47Z/cfad
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, pictures, points and answer compared with the SOA's PDFs; the put values, delta, rho and money market position rederived and the delta checked numerically. The two readings the SOA cites were not opened; concept tags, learning objective and place on the current syllabus
- sources_checked: SOA INV 201 curated past questions, Fall 2023, Question 10, PDF pp. 75-77, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Fall 2023, Question 10, PDF pp. 157-161, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Checked in full.

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:52Z/1adf
- date: 2026-12-23
- resolves: F-005
- status: resolved
- note: An editor's note on the page now gives the correction. The SOA's words are unchanged.

## [F-006/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:52Z/1adf
- date: 2026-12-23
- resolves: F-006
- status: resolved
- note: An editor's note on the page now gives the correction. The SOA's words are unchanged.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:52Z/1adf
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: editor's notes only: the put, its delta and the money market position reworked by hand against the SOA's formula; the delta was checked numerically in the earlier pass
- sources_checked: SOA INV 201 curated past questions, Fall 2023, Question 10, PDF pp. 75-77, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Fall 2023, Question 10, PDF pp. 157-161, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Covers the editor's notes and where they sit. The comparison with the SOA's documents was done in the earlier pass the same day and was not repeated.
