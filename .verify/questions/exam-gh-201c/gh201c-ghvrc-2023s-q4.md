---
target: questions/exam-gh-201c/gh201c-ghvrc-2023s-q4.md
created: 2026-12-23
---

## [F-001] Points were missing from some parts
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- severity: major
- status: open
- locus: Part headings and total points
- claim: Some parts showed no points, and the question counted for 4.
- evidence: The SOA's question prints the points of each part beside a learning objective label. They add up to 11.
- source_rank: 1
- proposed_action: Moved the points into the part headings, took out the labels and set the total to 11.
- applied: true
- fingerprint: 449f16a1eb36

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Moved the points into the part headings, took out the labels and set the total to 11.

## [F-002] An instruction sat in the wrong part
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- severity: minor
- status: open
- locus: Parts d and e, questions
- claim: "State any assumptions and show your work." opened part e.
- evidence: The SOA's question prints it at the end of part d, which has the calculation.
- source_rank: 1
- proposed_action: Moved it to part d.
- applied: true
- fingerprint: eb1e48efc8ed

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Moved it to part d.

## [F-003] A sentence about a spreadsheet was left in the question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part g, question
- claim: The question says the spreadsheet has more data for it.
- evidence: The SOA's workbook tab repeats the question.
- source_rank: 1
- proposed_action: Took the sentence out.
- applied: true
- fingerprint: 94904fd50e4a

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Took the sentence out.

## [F-004] Two formulas were missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- severity: major
- status: open
- locus: Part c, answer
- claim: Both coverage unit lines ended with a colon and no formula.
- evidence: The SOA's PDF prints a formula under each as a picture.
- source_rank: 1
- proposed_action: Copied both formulas from the PDF.
- applied: true
- fingerprint: 01f69c0bf3a8

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: Copied both formulas from the PDF.

## [F-005] The SOA has struck out part of this question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- severity: minor
- status: open
- locus: Parts b, f and g
- claim: The page shows parts b, f and g with no sign that the SOA has dropped them.
- evidence: The SOA's curated set prints them crossed out. The set keeps only what fits the current course, so these parts are no longer examinable.
- source_rank: 1
- proposed_action: Add a marked line saying the SOA has struck these parts out.
- applied: false
- fingerprint: 82e6a74c4603

## [F-006] Survival is counted twice
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- severity: major
- status: open
- locus: Part d(i), LIC schedule
- claim: Current service in the LIC schedule is the present value of future benefits times the probability of survival, so 40.2% of the CSM is released in 2023.
- evidence: The present values in the row above, such as $109,991, are already weighted by survival and discounted to the valuation date. Without the second weighting they add to 403,982, and the 2023 share is 109,991 / 403,982 = 27.2%, or $7,011 instead of $10,359.72. LIC still releases the CSM faster than LRC.
- source_rank: 1
- proposed_action: Add a marked note with the 27.2% and $7,011.
- applied: false
- fingerprint: f1eb7a5291e5

## [F-007] A comparison names the wrong approach
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part c, points unique to LIC
- claim: The answer says the LIC approach amortizes faster than the LIC approach.
- evidence: It means faster than the LRC approach, as the LRC list says.
- source_rank: 1
- proposed_action: Mention this in a note.
- applied: false
- fingerprint: 0a80f0f81755

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; the claim reserve of $108,078, both CSM schedules for all ten years and the A/E ratios recomputed; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH VRC, Spring 2023, Q4, pp. 34-36, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH VRC, Spring 2023, Q4, pp. 54-59, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tab GH VRC Spring 23 #4, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The question and answer match the SOA's. 3 points in the SOA's own text are noted as open.

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- resolves: F-005
- status: resolved
- note: Removed parts b, f and g, which the SOA has crossed out, and corrected the points. Policyholder A's data moved to part d, which uses it.

## [F-006/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- resolves: F-006
- status: resolved
- note: The note gives 27.2% and $7,011.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: the parts kept compared with the SOA's curated question pages, the points added up, and the concept tags checked against the parts that remain
- sources_checked: SOA Exam GH 201-C curated past questions, GH VRC, Spring 2023, Q4, pp. 34-36, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH VRC, Spring 2023, Q4, pp. 54-59, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tab GH VRC Spring 23 #4, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx
- note: The page now holds only the parts the SOA still sets. Policyholder A's data is with part d, and the note on part d is right. 1 minor point in the SOA's text stays open.
