---
target: questions/exam-gh-201c/gh201c-ghvrc-2023s-q7.md
created: 2026-12-23
---

## [F-001] The question's data were missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- severity: major
- status: open
- locus: Part d, question
- claim: Part d relies on the liability cash flows, which the page did not show.
- evidence: The SOA's workbook gives the liability cash flows in tab GH VRC Spring 23 #7 Data; the page only linked to the workbook.
- source_rank: 1
- proposed_action: Copied the liability cash flows from the SOA's workbook.
- applied: true
- fingerprint: 1842e24162e2

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Copied the liability cash flows from the SOA's workbook.

## [F-002] The formula for mortality risk was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- severity: major
- status: open
- locus: Part d, answer
- claim: The total of 14 745 had no formula, and a cropped scrap of another picture opened the answer.
- evidence: The SOA's PDF prints it under the total. Volatility and catastrophe risk are combined under a square root, and level and trend risk are added.
- source_rank: 1
- proposed_action: Copied the formula from the SOA's PDF and took the scrap out.
- applied: true
- fingerprint: c6e1c5f5c40a

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Copied the formula from the SOA's PDF and took the scrap out.

## [F-003] A label was missing
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part b, answer
- claim: The first list had no (i) FCT above it.
- evidence: The SOA's PDF labels it.
- source_rank: 1
- proposed_action: Added the label.
- applied: true
- fingerprint: fc1d1d6ab7dd

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- resolves: F-003
- status: resolved
- note: Added the label.

## [F-004] A heading in the data is loose
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- severity: nit
- status: open
- locus: Part d, workbook
- claim: The workbook calls the third shock a first-year shock of -15%.
- evidence: The answer uses it as a 15% fall in all years, which is what the LICAT guideline sets for level risk.
- source_rank: 1
- proposed_action: Mention this in a note.
- applied: false
- fingerprint: c7944075e6f6

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T15:44Z/69cf
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: question, tables, numbers, points, answer and commentary compared with the SOA's PDFs and workbook; both present values, volatility risk of 727, level risk of 6,765, catastrophe risk of 7,947 and the total of 14,745 recomputed; the shocks compared with the LICAT 2025 guideline, section 6.2; concept tags, learning objective and current syllabus coverage
- sources_checked: SOA Exam GH 201-C curated past questions, GH VRC, Spring 2023, Q7, pp. 68-69, sha256:617267835231680e059d70d4c538ce7186bcd806cea54f6429ae08bef429fb0a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201c-questions.pdf; SOA Exam GH 201-C curated past solutions, GH VRC, Spring 2023, Q7, pp. 123-128, sha256:6f3c1c5b64fde016c4faa1ae33a9e9c0d955683ee7c5b168226b47ed7c14cd70 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-solutions.pdf; SOA Exam GH 201-C curated workbook, tabs GH VRC Spring 23 #7, GH VRC Spring 23 #7 Data, sha256:50e5127ddf8430ef4794b5cbc10939be3db7de1731fb7f9e56ea5f08c45314d1 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201c-excel.xlsx; OSFI, Life Insurance Capital Adequacy Test 2025, section 6.2, sha256:4953dacbdecc6e2b248447bfe65ebfef59788988c6cb02f905f12eabebd459f5 — https://www.osfi-bsif.gc.ca/sites/default/files/documents/2025-licat-guideline-ligne-directrice-tsav-en.pdf
- note: The question and answer match the SOA's. 1 point in the SOA's own text is noted as open.
