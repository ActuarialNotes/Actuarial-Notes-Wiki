---
target: questions/exam-gh-201c/gh201c-ghvrc-2024s-q8.md
created: 2026-12-23
---

## [F-001] Four rows had run together
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- severity: minor
- status: open
- locus: Stem, table of information
- claim: The lives, termination rate, benefit and expenses were in one cell.
- evidence: The SOA's table gives each its own row.
- source_rank: 1
- proposed_action: Split the rows.
- applied: true
- fingerprint: 187f7a63378d

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Split the rows.

## [F-002] An instruction sat in the wrong part
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- severity: minor
- status: open
- locus: Parts b and c, questions
- claim: "State any assumptions and show your work." opened part c.
- evidence: The SOA's question prints it at the end of part b, which has the calculation.
- source_rank: 1
- proposed_action: Moved it to part b.
- applied: true
- fingerprint: af3d33009885

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Moved it to part b.

## [F-003] A sentence about a spreadsheet was left in the question
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part d, question
- claim: The question says the spreadsheet has more data for it.
- evidence: No data are needed for this part.
- source_rank: 1
- proposed_action: Took the sentence out.
- applied: true
- fingerprint: bca783c715ac

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Took the sentence out.

## [F-004] The SOA's answer was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- severity: major
- status: open
- locus: Part b, answer
- claim: Part b had only a link to the workbook in place of an answer.
- evidence: The SOA's workbook holds the worked answer.
- source_rank: 1
- proposed_action: Copied the SOA's results from its workbook.
- applied: true
- fingerprint: 9e5bca3845d4

## [F-004/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- resolves: F-004
- status: resolved
- note: Copied the SOA's results from its workbook.

## [F-005] The Core Ratio does change
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- severity: major
- status: open
- locus: Part d, answer
- claim: The answer says the risk adjustment has no impact on the LICAT ratio.
- evidence: This holds for the Total Ratio, which adds back the whole surplus allowance. The Core Ratio adds back only 70% of it (the SOA's own answer to GH VRC Fall 2023 Q7(a), and the LICAT guideline, section 1.1), while the risk adjustment lowers Tier 1 capital in full. A larger risk adjustment lowers the Core Ratio.
- source_rank: 1
- proposed_action: Add a marked note on the Core Ratio.
- applied: false
- fingerprint: bcdded32745a

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:48Z/63ce
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; all 240 months of benefits and expenses, before and after the shocks, recomputed; shocks compared with the LICAT 2025 guideline; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH VRC, Spring 2024, Q8, pp. 78-79, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH VRC, Spring 2024, Q8, pp. 146-150, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tabs GH VRC Spring 24 #8, GH VRC Spring 24 #8 SOLUTION, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx; OSFI, Life Insurance Capital Adequacy Test 2025, sections 1.1, 6.4 and 6.6, sha256:4953dacbdecc6e2b248447bfe65ebfef59788988c6cb02f905f12eabebd459f5 — https://www.osfi-bsif.gc.ca/sites/default/files/documents/2025-licat-guideline-ligne-directrice-tsav-en.pdf
- note: The question and answer match the SOA's. 1 point in the SOA's own text is noted as open.

## [F-005/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- resolves: F-005
- status: resolved
- note: A note on the page gives the right figure or fact.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:59Z/c0ff
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: the note's wording, place and figures checked against the SOA's answer, the source and a fresh calculation
- sources_checked: SOA Exam GH 201-C curated past questions, GH VRC, Spring 2024, Q8, pp. 78-79, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH VRC, Spring 2024, Q8, pp. 146-150, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tabs GH VRC Spring 24 #8, GH VRC Spring 24 #8 SOLUTION, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx; OSFI, Life Insurance Capital Adequacy Test 2025, sections 1.1, 6.4 and 6.6, sha256:4953dacbdecc6e2b248447bfe65ebfef59788988c6cb02f905f12eabebd459f5 — https://www.osfi-bsif.gc.ca/sites/default/files/documents/2025-licat-guideline-ligne-directrice-tsav-en.pdf
- note: The note says what the source says, in the right place.
