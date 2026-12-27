---
target: questions/exam-inv-201/inv201-qfiqf-2023s-q11.md
created: 2026-12-23
---

## [F-001] Examiners' overall comment was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:45Z/256b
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
- run_id: 2026-12-23T22:45Z/256b
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected from the SOA's document.

## [F-002] Text belonging to one part sat in another
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:45Z/256b
- date: 2026-12-23
- severity: minor
- status: open
- locus: question parts
- claim: The current fee and net delta and vega, used in parts (b) and (c), were in part (a), and the new fee formula of part (d) was in part (c).
- evidence: Order of the SOA's page.
- source_rank: 1
- proposed_action: Restored from the SOA's document.
- applied: true
- fingerprint: c2caf4f84355

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:45Z/256b
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected from the SOA's document.

## [F-003] A word missing and a letter changed
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:45Z/256b
- date: 2026-12-23
- severity: nit
- status: open
- locus: parts (b) and (c), answers
- claim: Part (b) derives L_t where the question asks for Y_t; part (c) says "Previous rider fee was 0".
- evidence: The two formulas agree. The previous fee was not 0; its vega was, since the fee value does not depend on volatility.
- source_rank: 1
- proposed_action: Read L_t as Y_t, and "fee" as "fee vega".
- applied: false
- fingerprint: fea449ac40bf

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:45Z/256b
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, pictures, points and answer compared with the SOA's PDFs; both fee values and the signs of the deltas and vegas rederived. The two papers the SOA cites were not opened; concept tags, learning objective and place on the current syllabus
- sources_checked: SOA INV 201 curated past questions, Spring 2023, Question 11, PDF pp. 69-72, sha256:97227e3b608cb4a5f7af5d0312b2c79b46acf9dc289b9d5827fd371ef8ad4f1a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-inv-201-questions.pdf; SOA INV 201 curated past solutions, Spring 2023, Question 11, PDF pp. 146-149, sha256:5bdc8b93dea6a802bea631600426ca20ddb5aba46c9530fd38c3fe2475cce9e7 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-02-inv-201-solutions.pdf
- note: Checked in full.
