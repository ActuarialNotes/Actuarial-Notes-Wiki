---
target: questions/exam-ret-201/ret201-retfrc-2021s-q2.md
created: 2026-12-23
---

## [F-001] Two ages use the wrong survival rate in the present value of salaries
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:41Z/9f93
- date: 2026-12-23
- severity: major
- status: open
- locus: Part a and part b, present value of future salaries (PVFS)
- claim: The solution's present value of future salaries is 989,964 for Member A and 510,331 for Member B, giving a normal cost of 23.7%, or $48,831.
- evidence: At ages 61 and 64 the SOA multiplies salary by the survival rate of the year before (100% and 75%) although its own tpx column shows 75% and 37.5% from those ages. With the tpx column, Member A is 966,309, Member B is 475,350 and the total with Member C is 1,520,136, not 1,578,771. The normal cost is then 24.6% of pay, about $50,715. Part b carries the same slip: 989,354 and 978,003 for Member A after the termination and salary steps, and 509,952 for Member B.
- source_rank: 1
- proposed_action: Add a note that the present value of salaries at ages 61 and 64 uses the earlier year's survival rate, and that the normal cost is about 24.6% or $50,715 with the tpx column shown.
- applied: false
- fingerprint: a6591efafacf

## [F-002] 989,984 and 292,254 are misprints
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:41Z/9f93
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part a and part b
- claim: The solution prints 989,984 once for 989,964, and 292,254 once for 292,245.
- evidence: Both values appear correctly elsewhere in the same solution.
- source_rank: 1
- proposed_action: None needed; it is the SOA's misprint.
- applied: false
- fingerprint: 648e457a6928

## [F-003] Tables ran together and the grading steps sat in the answer
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:41Z/9f93
- date: 2026-12-23
- severity: minor
- status: open
- locus: Stem assumptions; parts a and b
- claim: Several tables had merged rows and split minus signs, and the steps the commentary lists stood at the head of each explanation.
- evidence: The SOA's PDFs show separate rows, and list the steps under Commentary on Question.
- source_rank: 1
- proposed_action: Set the rows apart and move the steps to the examiner report.
- applied: true
- fingerprint: 9fd614bcee33

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:41Z/9f93
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Corrected from the source.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:41Z/9f93
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the RET 201 syllabus. Recomputed in code, year by year.
- sources_checked: Exam RET 201 curated past exam questions, pp. 6-7, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf; Exam RET 201 curated past exam solutions, pp. 10-15, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf
- note: Matches the source.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T16:06Z/689c
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The SOA's answer is kept as printed and an editor's note under it gives the correction. The note was checked against the SOA's solution and recomputed.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T16:06Z/faa3
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Stem, tables, figures, parts, point values and model answers compared with the SOA's exam and solutions PDFs; objective and concept links read against the RET 201 syllabus. Recomputed in code, year by year.
- sources_checked: Exam RET 201 curated past exam questions, pp. 6-7, sha256:a2c68b75d7785854b2169e6910a364fad4fb2a155087e89f60bf6a492b77ebf8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-ret-201-questions.pdf; Exam RET 201 curated past exam solutions, pp. 10-15, sha256:09544e5a92b574dd9e42834a6eb1a2efff883a9aa14a655b2621453b4436bb46 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ret-201-solutions.pdf
- note: The answer matches the source, and the editor's note is right.
